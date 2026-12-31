import XCTest
@testable import NeutrinoSheets

/// What VoiceOver finds in the grid, which is drawn and so has nothing in it to find by itself.
@MainActor
final class GridAccessibilityTests: XCTestCase {

    private var grid: GridHostView!

    private func show(_ cells: [String: String], selection: String? = "A1", frozen: FrozenPanes = FrozenPanes(),
                      hiddenRows: Set<Int> = [], editable: Bool = true) {
        grid = GridHostView(frame: CGRect(x: 0, y: 0, width: 390, height: 400))
        grid.isEditable = editable
        grid.canPaste = true
        grid.layoutIfNeeded()
        var sheet = SheetData(name: "One")
        for (id, raw) in cells { sheet.cells[id] = SavedCell(id: id, raw: raw, value: raw.hasPrefix("=") ? "42" : raw) }
        grid.apply(sheet: sheet, metrics: GridMetrics(), selection: selection.flatMap { CellAddress($0) }.map(SheetSelection.init),
                   showGridLines: true, frozen: frozen, hiddenRows: hiddenRows)
    }

    private var elements: [GridElement] { grid.accessibilityElements as? [GridElement] ?? [] }

    private func element(_ label: String) throws -> GridElement {
        try XCTUnwrap(elements.first { $0.accessibilityLabel == label }, "nothing called \(label)")
    }

    private func perform(_ name: String, on label: String) throws {
        let action = try XCTUnwrap(element(label).accessibilityCustomActions?.first { $0.name == name }, "no \(name) on \(label)")
        XCTAssertTrue(try XCTUnwrap(action.actionHandler)(action))
    }

    func testEveryCellSaysWhereItIsAndWhatItHolds() throws {
        show(["A1": "Rent", "B1": "=6*7"])
        XCTAssertEqual(try element("A1").accessibilityValue, "Rent")
        XCTAssertEqual(try element("B1").accessibilityValue, "42, formula")
        XCTAssertEqual(try element("C1").accessibilityValue, "Empty")
        XCTAssertTrue(try element("A1").accessibilityTraits.contains(.selected))
        XCTAssertFalse(try element("B1").accessibilityTraits.contains(.selected))
        XCTAssertTrue(try element("Column A").accessibilityTraits.contains(.header))
    }

    func testAnElementCoversItsCellAndStaysTheSameOne() throws {
        show(["B2": "x"])
        let b2 = try element("B2")
        XCTAssertEqual(grid.accessibilityRect(of: b2.place), CGRect(x: 150, y: 54, width: 100, height: 28))
        XCTAssertIdentical(try element("B2"), b2)
    }

    func testActivatingSelectsAndThenEdits() throws {
        show([:])
        var edited: [String] = [], selected: [String] = []
        grid.onActivate = { edited.append($0.id) }
        grid.onSelect = { selected.append($0?.address ?? "") }
        XCTAssertTrue(try element("B2").accessibilityActivate())
        XCTAssertEqual(selected, ["B2"])
        XCTAssertTrue(edited.isEmpty)
        XCTAssertTrue(try element("B2").accessibilityActivate())
        XCTAssertEqual(edited, ["B2"])
    }

    func testDraggingAndHoldingAreActionsToo() throws {
        show(["A1": "1"])
        var selected = "", commands: [GridCommand] = [], structure: [StructureCommand] = [], filled = ""
        grid.onSelect = { selected = $0?.address ?? "" }
        grid.onCommand = { commands.append($0) }
        grid.onStructure = { structure.append($0) }
        grid.onFill = { filled = $0.address }
        try perform("Fill A1 to here", on: "A3")
        XCTAssertEqual(filled, "A1:A3")
        try perform("Select A1:B3", on: "B3")
        XCTAssertEqual(selected, "A1:B3")
        try perform("Copy", on: "B2")
        XCTAssertEqual(selected, "A1:B3", "copying a cell in the selection copies all of it")
        try perform("Paste", on: "C2")
        XCTAssertEqual(selected, "C2")
        XCTAssertEqual(commands, [.copy, .paste])
        try perform("Delete Row", on: "Row 4")
        XCTAssertEqual(structure, [.deleteRows])
        XCTAssertTrue(selected.hasPrefix("A4"))
    }

    func testAReadOnlySheetOffersNoEdits() throws {
        show(["A1": "1"], editable: false)
        XCTAssertEqual(try element("A1").accessibilityCustomActions?.map(\.name), ["Copy"])
        XCTAssertNil(try element("A1").accessibilityHint)
    }

    func testMovingPastTheEdgeScrolls() throws {
        show([:])
        let last = try XCTUnwrap(elements.last)
        guard case .cell(let address) = last.place else { return XCTFail("the last element is a cell") }
        last.accessibilityElementDidBecomeFocused()
        let below = address.offset(rows: 1).id
        XCTAssertNoThrow(try element(below))
        XCTAssertTrue(grid.bounds.contains(grid.accessibilityRect(of: last.place)))
    }

    func testFrozenAndHiddenRowsAreInTheirPlaces() throws {
        show([:], frozen: FrozenPanes(rows: 1, columns: 0), hiddenRows: [3])
        XCTAssertTrue(grid.accessibilityScroll(.down))
        let rows = elements.compactMap { if case .row(let row) = $0.place { return row } else { return nil } }
        XCTAssertEqual(rows.first, 1, "the frozen row is still there")
        XCTAssertGreaterThan(rows[1], 4)
        XCTAssertEqual(rows, rows.sorted())
        XCTAssertTrue(grid.accessibilityScroll(.up))
        XCTAssertNil(elements.first { $0.accessibilityLabel == "Row 3" })
    }

    func testRotorsGoDownAColumnAndToFilledCells() throws {
        let all = ["B2", "D2", "A9"].compactMap { CellAddress($0) }
        let b2 = all[0]
        XCTAssertEqual(GridRotor.filled(from: b2, forward: true, in: all)?.id, "D2")
        XCTAssertEqual(GridRotor.filled(from: all[1], forward: true, in: all)?.id, "A9")
        XCTAssertNil(GridRotor.filled(from: b2, forward: false, in: all))
        XCTAssertEqual(GridRotor.inColumn(from: b2, forward: true, extent: 10) { $0.row != 3 }?.id, "B4")
        XCTAssertNil(GridRotor.inColumn(from: b2, forward: false, extent: 10) { $0.row > 1 })
    }
}
