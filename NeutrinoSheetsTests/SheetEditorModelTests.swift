import XCTest
import Sodium
@testable import NeutrinoSheets

/// The editor's save behaviour: the serialised chain, the conflict path, and what an edit does to
/// the workbook.
@MainActor
final class SheetEditorModelTests: XCTestCase {

    private var service: SheetContentService!
    private var model: SheetEditorModel!
    private var pasteboard: MemoryPasteboard!

    override func setUp() {
        super.setUp()
        MockURLProtocol.reset()
        TestServer.use()
        TestKeys.install()
        TestTokens.install()
        service = SheetContentService(session: MockURLProtocol.makeSession())
        pasteboard = MemoryPasteboard()
        model = SheetEditorModel(item: Fixture.sheet(id: "s1", contentVersion: 4),
                                 contentService: service, driveService: nil,
                                 pasteboard: pasteboard)
    }

    override func tearDown() {
        MockURLProtocol.reset()
        TestKeys.remove()
        TestTokens.remove()
        TestServer.reset()
        super.tearDown()
    }

    // MARK: - Helpers

    private func stubLoad(workbook: String, role: String = "owner") throws {
        let dek = Sodium().secretStream.xchacha20poly1305.key()
        let sealed = try service.sealDEK(dek)
        let ciphertext = try service.encrypt(data: Fixture.package(workbookJSON: workbook), dek: dek,
                                             xcss: Sodium().secretStream.xchacha20poly1305)
        MockURLProtocol.handler = { request in
            let path = request.url?.path ?? ""
            let ok = { (data: Data) in
                (HTTPURLResponse(url: request.url!, statusCode: 200,
                                 httpVersion: nil, headerFields: nil)!, data)
            }
            if path.hasSuffix("/info") {
                return ok(Data("""
                {"id":"s1","name":"Budget","sizeBytes":10,"folderId":null,
                 "mimeType":"\(SheetItem.sheetMIME)","updatedAt":"2026-08-10T12:00:00",
                 "yourRole":"\(role)","contentVersion":4}
                """.utf8))
            }
            if path.hasSuffix("/key") {
                return ok(Data("""
                {"encrypted_file_key":"\(sealed.sealed)","key_version":\(sealed.keyVersion)}
                """.utf8))
            }
            if request.httpMethod == "PUT" {
                return ok(Data("""
                {"id":"s1","name":"Budget","folderId":null,"sizeBytes":42,
                 "mimeType":"\(SheetItem.sheetMIME)","updatedAt":"2026-08-10T12:05:00",
                 "contentVersion":5}
                """.utf8))
            }
            return ok(ciphertext)
        }
    }

    // MARK: - Loading

    func testLoadPopulatesTheWorkbookAndSelectsA1() async throws {
        try stubLoad(workbook: #"{"sheets":[{"name":"Q3","cells":{"A1":{"id":"A1","value":"7"}}}]}"#)

        await model.load()

        XCTAssertEqual(model.sheetNames, ["Q3"])
        XCTAssertEqual(model.selection?.active, CellAddress(column: 1, row: 1))
        XCTAssertEqual(model.selectedCell?.value, "7")
        XCTAssertTrue(model.isEditable)
        XCTAssertNil(model.loadError)
    }

    func testASharedViewerCannotEdit() async throws {
        try stubLoad(workbook: #"{"sheets":[{"cells":{}}]}"#, role: "viewer")

        await model.load()

        XCTAssertFalse(model.isEditable)
        // And an edit attempt is a no-op rather than a local change that can never be saved.
        model.commitEdit("hello", at: CellAddress(column: 1, row: 1))
        XCTAssertNil(model.selectedCell)
        XCTAssertFalse(model.hasUnsavedChanges)
    }

    // MARK: - Editing

    func testCommittingAValueMarksTheWorkbookDirty() async throws {
        try stubLoad(workbook: #"{"sheets":[{"cells":{}}]}"#)
        await model.load()

        model.commitEdit("42", at: CellAddress(column: 2, row: 3))

        XCTAssertTrue(model.hasUnsavedChanges)
        let cell = model.activeSheet?.cells["B3"]
        XCTAssertEqual(cell?.raw, "42")
        // `value` is written too, because it is what the grid and the web app's viewer read.
        XCTAssertEqual(cell?.value, "42")
    }

    func testClearingACellRemovesItRatherThanStoringItBlank() async throws {
        try stubLoad(workbook: #"{"sheets":[{"cells":{"A1":{"id":"A1","raw":"x","value":"x"}}}]}"#)
        await model.load()

        model.commitEdit("", at: CellAddress(column: 1, row: 1))

        // An empty cell is an absent key in the web app's output, not a key holding "".
        XCTAssertNil(model.activeSheet?.cells["A1"])
    }

    func testClearingAStyledCellKeepsItsFormatting() async throws {
        try stubLoad(workbook: """
        {"sheets":[{"cells":{"A1":{"id":"A1","raw":"x","value":"x",
                                   "cellStyle":{"fontWeight":"bold"}}}}]}
        """)
        await model.load()

        model.commitEdit("", at: CellAddress(column: 1, row: 1))

        // Dropping the cell entirely would silently discard the user's formatting.
        XCTAssertEqual(model.activeSheet?.cells["A1"]?.cellStyle?.fontWeight, "bold")
        XCTAssertNil(model.activeSheet?.cells["A1"]?.raw)
    }

    func testFormulasAreRecognised() {
        XCTAssertTrue(FormulaReferences.isFormula("=SUM(A1:A9)"))
        XCTAssertTrue(FormulaReferences.isFormula("  =A1+1"))
        XCTAssertFalse(FormulaReferences.isFormula("42"))
        XCTAssertFalse(FormulaReferences.isFormula("a = b"))
    }

    // MARK: - Selection

    func testARangeSelectionReportsItsAddressAndSummary() async throws {
        try stubLoad(workbook: """
        {"sheets":[{"cells":{"A1":{"id":"A1","value":"1"},"A2":{"id":"A2","value":"2"},
                             "A3":{"id":"A3","value":"3"}}}]}
        """)
        await model.load()

        model.selection = SheetSelection(anchor: CellAddress("A1")!, active: CellAddress("A3")!)

        XCTAssertEqual(model.selection?.address, "A1:A3")
        XCTAssertEqual(model.summary?.sum, 6)
        XCTAssertEqual(model.summary?.count, 3)
        // The active corner is what the formula bar edits, whichever way the drag ran.
        XCTAssertEqual(model.selectedCell?.value, "3")
    }

    /// Repeating what a single cell already says is noise, so there is nothing to show.
    func testASingleCellHasNoSummary() async throws {
        try stubLoad(workbook: #"{"sheets":[{"cells":{"A1":{"id":"A1","value":"1"}}}]}"#)
        await model.load()

        XCTAssertNil(model.summary)
    }

    // MARK: - Clearing

    func testClearingARangeEmptiesEveryCellButKeepsFormatting() async throws {
        try stubLoad(workbook: """
        {"sheets":[{"cells":{"A1":{"id":"A1","raw":"1","value":"1",
                                   "cellStyle":{"fontWeight":"bold"}},
                             "A2":{"id":"A2","raw":"2","value":"2"}}}]}
        """)
        await model.load()
        model.selection = SheetSelection(anchor: CellAddress("A1")!, active: CellAddress("A2")!)

        model.clearSelection()

        XCTAssertNil(model.activeSheet?.cells["A2"])
        // Clearing values and clearing formatting are two different intentions; this is the first.
        XCTAssertEqual(model.activeSheet?.cells["A1"]?.cellStyle?.fontWeight, "bold")
        XCTAssertNil(model.activeSheet?.cells["A1"]?.value)
    }

    // MARK: - Fill

    func testFillingExtendsASeriesAndSelectsWhatItWrote() async throws {
        try stubLoad(workbook: """
        {"sheets":[{"cells":{"A1":{"id":"A1","raw":"1","value":"1"},
                             "A2":{"id":"A2","raw":"2","value":"2"}}}]}
        """)
        await model.load()
        model.selection = SheetSelection(anchor: CellAddress("A1")!, active: CellAddress("A2")!)

        model.fill(to: CellRange(CellAddress("A1")!, CellAddress("A4")!))

        XCTAssertEqual(model.activeSheet?.cells["A3"]?.value, "3")
        XCTAssertEqual(model.activeSheet?.cells["A4"]?.value, "4")
        XCTAssertEqual(model.selection?.address, "A1:A4")
        XCTAssertTrue(model.hasUnsavedChanges)
    }

    // MARK: - Clipboard

    func testCopyingWritesBothRepresentationsAndPastingRestoresThem() async throws {
        try stubLoad(workbook: """
        {"sheets":[{"cells":{"A1":{"id":"A1","raw":"1","value":"1",
                                   "cellStyle":{"fontWeight":"bold"}}}}]}
        """)
        await model.load()

        model.selection = SheetSelection(CellAddress("A1")!)
        model.copySelection()

        XCTAssertNotNil(pasteboard.readPayload())
        XCTAssertEqual(pasteboard.readText(), "1")
        // Copy leaves the source alone, whatever else happens next.
        XCTAssertEqual(model.activeSheet?.cells["A1"]?.value, "1")

        model.selection = SheetSelection(CellAddress("C3")!)
        model.paste()

        XCTAssertEqual(model.activeSheet?.cells["C3"]?.value, "1")
        XCTAssertEqual(model.activeSheet?.cells["C3"]?.cellStyle?.fontWeight, "bold")
    }

    /// A cut that is never pasted must leave the workbook exactly as it was — on a phone, a cut can
    /// be followed by a phone call rather than a paste.
    func testCuttingRemovesNothingUntilThePasteLands() async throws {
        try stubLoad(workbook: #"{"sheets":[{"cells":{"A1":{"id":"A1","raw":"1","value":"1"}}}]}"#)
        await model.load()

        model.selection = SheetSelection(CellAddress("A1")!)
        model.copySelection(cut: true)

        XCTAssertEqual(model.activeSheet?.cells["A1"]?.value, "1")

        model.selection = SheetSelection(CellAddress("B2")!)
        model.paste()

        XCTAssertNil(model.activeSheet?.cells["A1"])
        XCTAssertEqual(model.activeSheet?.cells["B2"]?.value, "1")
    }

    /// One gesture, one undo: the clear and the write are a single edit, so undoing a cut-paste
    /// cannot leave the source empty and the destination full.
    func testUndoingACutPasteRestoresBothEnds() async throws {
        try stubLoad(workbook: #"{"sheets":[{"cells":{"A1":{"id":"A1","raw":"1","value":"1"}}}]}"#)
        await model.load()

        model.selection = SheetSelection(CellAddress("A1")!)
        model.copySelection(cut: true)
        model.selection = SheetSelection(CellAddress("B2")!)
        model.paste()

        model.undo()

        XCTAssertEqual(model.activeSheet?.cells["A1"]?.value, "1")
        XCTAssertNil(model.activeSheet?.cells["B2"])
    }

    /// Issue #338: formulas that pointed at a cut cell follow it, on this tab and on others, and
    /// one undo puts every tab back.
    func testCutPasteMovesReferencesOnEveryTab() async throws {
        try stubLoad(workbook: #"""
        {"sheets":[
          {"name":"Sheet1","cells":{"A1":{"id":"A1","raw":"1","value":"1"},"A2":{"id":"A2","raw":"2","value":"2"},
            "A3":{"id":"A3","raw":"=SUM(A1:A2)","value":"3"},"C1":{"id":"C1","raw":"=A2*10","value":"20"}}},
          {"name":"Beta","cells":{"A1":{"id":"A1","raw":"=Sheet1!A2+1","value":"3"}}}
        ]}
        """#)
        await model.load()

        model.selection = SheetSelection(CellAddress("A2")!)
        model.copySelection(cut: true)
        model.selection = SheetSelection(CellAddress("B5")!)
        model.paste()

        let sheet1 = model.file?.sheets[0].cells
        let beta = model.file?.sheets[1].cells
        XCTAssertNil(sheet1?["A2"])
        XCTAssertEqual(sheet1?["B5"]?.raw, "2")
        XCTAssertEqual(sheet1?["C1"]?.raw, "=B5*10")
        XCTAssertEqual(sheet1?["C1"]?.value, "20")
        XCTAssertEqual(sheet1?["A3"]?.raw, "=SUM(A1:A2)", "a range that only overlapped the cut stays")
        XCTAssertEqual(beta?["A1"]?.raw, "=Sheet1!B5+1")

        model.undo()

        XCTAssertEqual(model.file?.sheets[0].cells["A2"]?.raw, "2")
        XCTAssertNil(model.file?.sheets[0].cells["B5"])
        XCTAssertEqual(model.file?.sheets[0].cells["C1"]?.raw, "=A2*10")
        XCTAssertEqual(model.file?.sheets[1].cells["A1"]?.raw, "=Sheet1!A2+1")
    }

    /// A cut pasted onto another tab leaves the tab it was cut from, and both ends keep reading the
    /// same cells.
    func testCutPastedOntoAnotherTabNamesTheTabs() async throws {
        try stubLoad(workbook: #"""
        {"sheets":[
          {"name":"Sheet1","cells":{"A1":{"id":"A1","raw":"3","value":"3"},"A2":{"id":"A2","raw":"=A1*2","value":"6"},
            "B1":{"id":"B1","raw":"=A2+1","value":"7"}}},
          {"name":"Net Worth","cells":{}}
        ]}
        """#)
        await model.load()

        model.selection = SheetSelection(CellAddress("A2")!)
        model.copySelection(cut: true)
        model.selectSheet(at: 1)
        model.selection = SheetSelection(CellAddress("C3")!)
        model.paste()

        XCTAssertNil(model.file?.sheets[0].cells["A2"])
        XCTAssertEqual(model.file?.sheets[0].cells["B1"]?.raw, "='Net Worth'!C3+1")
        XCTAssertEqual(model.file?.sheets[1].cells["C3"]?.raw, "=Sheet1!A1*2")
    }

    func testTextCopiedInAnotherAppPastesAsCells() async throws {
        try stubLoad(workbook: #"{"sheets":[{"cells":{}}]}"#)
        await model.load()

        pasteboard.write(payload: nil, text: "1\t2\n3\t4")
        model.selection = SheetSelection(CellAddress("B2")!)
        model.paste()

        XCTAssertEqual(model.activeSheet?.cells["B2"]?.value, "1")
        XCTAssertEqual(model.activeSheet?.cells["C2"]?.value, "2")
        XCTAssertEqual(model.activeSheet?.cells["B3"]?.value, "3")
        XCTAssertEqual(model.activeSheet?.cells["C3"]?.value, "4")
    }

    func testAViewerCanCopyButNotCutOrPaste() async throws {
        try stubLoad(workbook: #"{"sheets":[{"cells":{"A1":{"id":"A1","value":"1"}}}]}"#,
                     role: "viewer")
        await model.load()
        model.selection = SheetSelection(CellAddress("A1")!)

        model.copySelection()
        XCTAssertEqual(pasteboard.writeCount, 1)

        // Reading a shared sheet is allowed; changing it is not, and `canPaste` is what the menu
        // greys out rather than letting a tap fail silently.
        model.copySelection(cut: true)
        XCTAssertEqual(pasteboard.writeCount, 1)
        XCTAssertFalse(model.canPaste)
        model.paste()
        XCTAssertFalse(model.hasUnsavedChanges)
    }

    // MARK: - Undo / redo

    func testUndoAndRedoWalkTheEditsBothWays() async throws {
        try stubLoad(workbook: #"{"sheets":[{"cells":{}}]}"#)
        await model.load()

        model.commitEdit("first", at: CellAddress("A1")!)
        model.commitEdit("second", at: CellAddress("A2")!)

        XCTAssertTrue(model.canUndo)
        model.undo()
        XCTAssertNil(model.activeSheet?.cells["A2"])
        XCTAssertEqual(model.activeSheet?.cells["A1"]?.value, "first")

        model.undo()
        XCTAssertNil(model.activeSheet?.cells["A1"])
        XCTAssertFalse(model.canUndo)

        model.redo()
        model.redo()
        XCTAssertEqual(model.activeSheet?.cells["A2"]?.value, "second")
        XCTAssertFalse(model.canRedo)
    }

    /// Once the future has been changed it is not reachable again — the rule every editor follows.
    func testANewEditDiscardsTheRedoStack() async throws {
        try stubLoad(workbook: #"{"sheets":[{"cells":{}}]}"#)
        await model.load()

        model.commitEdit("1", at: CellAddress("A1")!)
        model.undo()
        XCTAssertTrue(model.canRedo)

        model.commitEdit("2", at: CellAddress("B1")!)

        XCTAssertFalse(model.canRedo)
    }

    /// Undo is only meaningful against the cells it was recorded from. After a conflict reload
    /// those cells are the server's, and replaying this device's discarded edits over them is
    /// exactly the overwrite the conflict dialog exists to prevent.
    func testReloadingAfterAConflictThrowsTheHistoryAway() async throws {
        try stubLoad(workbook: #"{"sheets":[{"cells":{}}]}"#)
        await model.load()
        model.commitEdit("1", at: CellAddress("A1")!)
        XCTAssertTrue(model.canUndo)

        await model.reloadAfterConflict()

        XCTAssertFalse(model.canUndo)
        XCTAssertFalse(model.canRedo)
    }

    func testRetypingTheSameValueIsNotAnEdit() async throws {
        try stubLoad(workbook: #"{"sheets":[{"cells":{"A1":{"id":"A1","raw":"1","value":"1"}}}]}"#)
        await model.load()

        model.commitEdit("1", at: CellAddress("A1")!)

        // Nothing changed, so there is nothing to undo and nothing to upload.
        XCTAssertFalse(model.canUndo)
        XCTAssertFalse(model.hasUnsavedChanges)
    }

    // MARK: - The save chain

    /// Two autosave PUTs in flight at once truncated the second request's body in the web app.
    /// The chain is what stops that, and this is the test that says so.
    func testSavesNeverOverlap() async throws {
        try stubLoad(workbook: #"{"sheets":[{"cells":{}}]}"#)
        await model.load()

        let tracker = ConcurrencyTracker()
        let previous = MockURLProtocol.handler
        MockURLProtocol.handler = { request in
            guard request.httpMethod == "PUT" else { return try previous!(request) }
            tracker.enter()
            // Long enough that an unserialised second request would overlap this one.
            Thread.sleep(forTimeInterval: 0.05)
            tracker.leave()
            return try previous!(request)
        }

        model.commitEdit("1", at: CellAddress(column: 1, row: 1))
        model.queueSave()
        // Let the first save actually start, so the next one is queued against a request that is
        // already on the wire — the situation that truncated bodies in the browser.
        for _ in 0..<50 { await Task.yield() }

        model.commitEdit("2", at: CellAddress(column: 1, row: 2))
        model.queueSave()
        model.commitEdit("3", at: CellAddress(column: 1, row: 3))
        model.queueSave()

        await model.flush()

        XCTAssertGreaterThanOrEqual(tracker.total, 2)
        XCTAssertEqual(tracker.maxConcurrent, 1, "two autosave PUTs were in flight at once")
    }

    func testASuccessfulSaveClearsTheDirtyFlagAndAdvancesTheVersion() async throws {
        try stubLoad(workbook: #"{"sheets":[{"cells":{}}]}"#)
        await model.load()

        model.commitEdit("1", at: CellAddress(column: 1, row: 1))
        await model.flush()

        XCTAssertFalse(model.hasUnsavedChanges)
        XCTAssertNil(model.saveError)
        // The first save is guarded against the version the file was opened at.
        let first = MockURLProtocol.requests.last { $0.httpMethod == "PUT" && $0.url?.path.hasSuffix("/autosave") == true }
        XCTAssertEqual(first?.url?.query, "expectedContentVersion=4")

        // The second must use the version the first one produced (5), or it would be rejected as
        // stale against an edit this device itself made.
        model.commitEdit("2", at: CellAddress(column: 1, row: 2))
        await model.flush()
        let next = MockURLProtocol.requests.last { $0.httpMethod == "PUT" && $0.url?.path.hasSuffix("/autosave") == true }
        XCTAssertEqual(next?.url?.query, "expectedContentVersion=5")
    }

    func testAFailedSaveLeavesTheWorkbookDirty() async throws {
        try stubLoad(workbook: #"{"sheets":[{"cells":{}}]}"#)
        await model.load()

        let previous = MockURLProtocol.handler
        MockURLProtocol.handler = { request in
            guard request.httpMethod == "PUT" else { return try previous!(request) }
            return (HTTPURLResponse(url: request.url!, statusCode: 500,
                                    httpVersion: nil, headerFields: nil)!, Data())
        }

        model.commitEdit("1", at: CellAddress(column: 1, row: 1))
        await model.flush()

        // Otherwise the edit is silently dropped: the flag is the only record that it is unsaved.
        XCTAssertTrue(model.hasUnsavedChanges)
        XCTAssertNotNil(model.saveError)
    }

    // MARK: - Conflict

    func testA409StopsSavingAndAsksTheUser() async throws {
        try stubLoad(workbook: #"{"sheets":[{"cells":{}}]}"#)
        await model.load()

        let previous = MockURLProtocol.handler
        MockURLProtocol.handler = { request in
            guard request.httpMethod == "PUT" else { return try previous!(request) }
            return (HTTPURLResponse(url: request.url!, statusCode: 409,
                                    httpVersion: nil, headerFields: nil)!,
                    Data(#"{"error":{"code":"CONTENT_VERSION_CONFLICT","message":"found 9"}}"#.utf8))
        }

        model.commitEdit("1", at: CellAddress(column: 1, row: 1))
        await model.flush()

        XCTAssertNotNil(model.conflict)
        XCTAssertEqual(model.conflict?.serverVersion, 9)
        XCTAssertTrue(model.hasUnsavedChanges)

        // And nothing more is written until the user decides — saving over an unresolved conflict
        // is exactly what must not happen.
        let before = MockURLProtocol.requests.filter { $0.httpMethod == "PUT" && $0.url?.path.hasSuffix("/autosave") == true }.count
        model.saveIfNeeded()
        await model.flush()
        XCTAssertEqual(MockURLProtocol.requests.filter { $0.httpMethod == "PUT" && $0.url?.path.hasSuffix("/autosave") == true }.count, before)
    }

    func testKeepingTheLocalCopySavesAgainstTheServersVersion() async throws {
        try stubLoad(workbook: #"{"sheets":[{"cells":{}}]}"#)
        await model.load()

        let previous = MockURLProtocol.handler
        var failNext = true
        MockURLProtocol.handler = { request in
            // Not any PUT: an earlier test's preview can still be on its way.
            guard request.httpMethod == "PUT", request.url?.path.hasSuffix("/autosave") == true
            else { return try previous!(request) }
            if failNext {
                failNext = false
                return (HTTPURLResponse(url: request.url!, statusCode: 409,
                                        httpVersion: nil, headerFields: nil)!,
                        Data(#"{"error":{"code":"CONTENT_VERSION_CONFLICT","message":"found 9"}}"#.utf8))
            }
            return try previous!(request)
        }

        model.commitEdit("1", at: CellAddress(column: 1, row: 1))
        await model.flush()
        XCTAssertNotNil(model.conflict)

        model.keepLocalCopyAfterConflict()
        await model.flush()

        XCTAssertNil(model.conflict)
        // The retry is guarded against version 9 — the one the server said it holds — so it
        // overwrites *that* revision and nothing newer.
        let last = MockURLProtocol.requests.last { $0.httpMethod == "PUT" && $0.url?.path.hasSuffix("/autosave") == true }
        XCTAssertEqual(last?.url?.query, "expectedContentVersion=9")
    }

    // MARK: - Formulas

    private let sums = """
    {"sheets":[{"name":"Q3","cells":{
       "A1":{"id":"A1","raw":"2","value":"2"},"A2":{"id":"A2","raw":"3","value":"3"},
       "B1":{"id":"B1","raw":"=SUM(A1:A2)","value":"5"},"B2":{"id":"B2","raw":"=B1*2","value":"10"}}},
     {"name":"Year","cells":{"A1":{"id":"A1","raw":"='Q3'!B1+1","value":"6"}}}]}
    """

    private func value(_ id: String, tab: Int = 0) -> String? { model.file?.sheets[tab].cells[id]?.value }

    /// Waits for `condition`, which a calculation in the background brings about.
    private func wait(_ what: String, until condition: () -> Bool) async throws {
        for _ in 0..<500 where !condition() { try await Task.sleep(nanoseconds: 10_000_000) }
        XCTAssertTrue(condition(), what)
    }

    func testChangingANumberRecalculatesWhatDependsOnItOnEveryTab() async throws {
        try stubLoad(workbook: sums)
        await model.load()

        model.commitEdit("10", at: CellAddress("A1")!)

        try await wait("the totals follow") { value("B2") == "26" }
        XCTAssertEqual(value("B1"), "13")
        XCTAssertEqual(value("A1", tab: 1), "14")

        model.undo()
        try await wait("and follow the undo") { value("B2") == "10" }
        XCTAssertEqual(value("A1", tab: 1), "6")
        // The totals were no steps of their own.
        XCTAssertFalse(model.canUndo)
    }

    func testATypedFormulaIsCalculated() async throws {
        try stubLoad(workbook: sums)
        await model.load()

        model.commitEdit(" =average(A1:A2)", at: CellAddress("C1")!)

        try await wait("the formula has a result") { value("C1") == "2.5" }
        XCTAssertEqual(model.activeSheet?.cells["C1"]?.raw, "=average(A1:A2)")
    }

    func testQuickEditsEndWithTheResultOfTheLast() async throws {
        try stubLoad(workbook: sums)
        await model.load()

        for number in 1...20 { model.commitEdit(String(number), at: CellAddress("A1")!) }
        model.selection = SheetSelection(CellAddress("A1")!)
        model.insertRows(before: true)
        model.commitEdit("100", at: CellAddress("A2")!)

        try await wait("the last number counts") { value("B3") == "206" }
        XCTAssertEqual(value("A1", tab: 1), "104")
    }

    func testASaveHasTheResultsOfTheEditBeforeIt() async throws {
        try stubLoad(workbook: sums)
        await model.load()

        model.commitEdit("10", at: CellAddress("A1")!)
        await model.flush()

        XCTAssertEqual(value("B2"), "26")
        XCTAssertFalse(model.hasUnsavedChanges, "the results were left out of the save")
        XCTAssertEqual(MockURLProtocol.requests.filter { $0.httpMethod == "PUT"
            && $0.url?.path.hasSuffix("/autosave") == true }.count, 1)
    }

    func testOpeningCorrectsAWrongTotalWithoutSaving() async throws {
        try stubLoad(workbook: sums.replacingOccurrences(of: #""value":"10""#, with: #""value":"0""#))
        await model.load()

        try await wait("the total is corrected") { value("B2") == "10" }
        XCTAssertFalse(model.hasUnsavedChanges)
        XCTAssertFalse(model.canUndo)
    }

    func testAFormulaTheEngineCannotWorkOutKeepsItsResultAndIsMarked() async throws {
        try stubLoad(workbook: """
        {"sheets":[{"cells":{"A1":{"id":"A1","raw":"3","value":"3"},
           "B1":{"id":"B1","raw":"=2^A1","value":"8"},"B2":{"id":"B2","raw":"=B1+1","value":"9"},
           "B3":{"id":"B3","raw":"=A1+1","value":"4"}}}]}
        """)
        await model.load()

        try await wait("they are marked") { model.uncalculated == [["B1", "B2"]] }
        XCTAssertEqual(value("B1"), "8")

        model.commitEdit("", at: CellAddress("B1")!)
        try await wait("the mark goes") { model.uncalculated == [[]] }
        model.undo()
        try await wait("and comes back") { model.uncalculated == [["B1", "B2"]] }
        XCTAssertEqual(value("B1"), "8", "the undo brings the result back")
        XCTAssertEqual(value("B2"), "9")
    }
}

// MARK: - ConcurrencyTracker

/// Counts how many requests are inside the handler at once.
private final class ConcurrencyTracker {
    private let lock = NSLock()
    private var current = 0
    private(set) var maxConcurrent = 0
    private(set) var total = 0

    func enter() {
        lock.lock()
        defer { lock.unlock() }
        current += 1
        total += 1
        maxConcurrent = max(maxConcurrent, current)
    }

    func leave() {
        lock.lock()
        defer { lock.unlock() }
        current -= 1
    }
}
