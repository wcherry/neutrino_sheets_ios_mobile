import XCTest
@testable import NeutrinoSheets

/// Issue #338 — pasting a cut moves references, as the web's `moveCells.ts` does.
///
/// `cases` mirrors `MOVE_REFERENCE_CASES` in the web's `cutMovesReferences.test.ts`; change both
/// together, since a workbook edited on one is reopened on the other.
final class CellMoveTests: XCTestCase {

    private static func range(_ text: String) -> CellRange { StructuralShift.parseRange(text)! }

    private let a1A2Right2 = CellMove.Spec(sourceSheet: "Sheet1", destinationSheet: "Sheet1",
                                          block: range("A1:A2"), rows: 0, columns: 2)
    private let a2ToB2 = CellMove.Spec(sourceSheet: "Sheet1", destinationSheet: "Sheet1",
                                      block: range("A2"), rows: 0, columns: 1)
    private let a2ToNetWorthB2 = CellMove.Spec(sourceSheet: "Sheet1", destinationSheet: "Net Worth",
                                              block: range("A2"), rows: 0, columns: 1)

    private var cases: [(CellMove.Spec, String, String, String, String)] {
        [
            (a1A2Right2, "Sheet1", "Sheet1", "=SUM(A1:A2)", "=SUM(C1:C2)"),
            (a1A2Right2, "Sheet1", "Sheet1", "=SUM(A1:A3)", "=SUM(A1:A3)"),
            (a1A2Right2, "Sheet1", "Sheet1", #"=$A$1+"A1""#, #"=$C$1+"A1""#),
            (a1A2Right2, "Sheet1", "Sheet1", "=Other!A1", "=Other!A1"),
            (a1A2Right2, "Sheet2", "Sheet2", "=Sheet1!A2*2", "=Sheet1!C2*2"),
            (a1A2Right2, "Sheet2", "Sheet2", "=A2", "=A2"),
            (a1A2Right2, "Sheet2", "Sheet2", "=sheet1!A2", "=sheet1!C2"),
            (a2ToB2, "Sheet1", "Sheet1", "=SUM(A1:A4)", "=SUM(A1:A4)"),
            (a2ToB2, "Sheet1", "Sheet1", "=A2+A3", "=B2+A3"),
            (a2ToNetWorthB2, "Sheet1", "Sheet1", "=A2+A3", "='Net Worth'!B2+A3"),
            (a2ToNetWorthB2, "Other", "Other", "=Sheet1!A2", "='Net Worth'!B2"),
            (a2ToNetWorthB2, "Sheet1", "Sheet1", "='Net Worth'!B2", "='Net Worth'!B2"),
            (a2ToNetWorthB2, "Net Worth", "Net Worth", "=A2", "=A2"),
            (a2ToNetWorthB2, "Net Worth", "Net Worth", "=Sheet1!A2", "='Net Worth'!B2"),
            (a2ToNetWorthB2, "Sheet1", "Net Worth", "=A1+A2", "=Sheet1!A1+B2"),
        ]
    }

    func testSharedReferenceCases() {
        for (index, (move, host, newHost, formula, expected)) in cases.enumerated() {
            XCTAssertEqual(CellMove.moveReferences(formula, move, host: host, newHost: newHost), expected,
                           "case \(index): \(formula) on \(host)→\(newHost)")
        }
    }

    func testSheetPrefixQuotesOnlyWhenNeeded() {
        XCTAssertEqual(CellMove.sheetPrefix("Sheet1"), "Sheet1")
        XCTAssertEqual(CellMove.sheetPrefix("Net Worth"), "'Net Worth'")
    }

    private func cells(_ entries: [String: String]) -> SheetData {
        var sheet = SheetData()
        for (id, raw) in entries { sheet.cells[id] = SavedCell(id: id, raw: raw, value: raw) }
        return sheet
    }

    func testIssue338Example() {
        let sheet = cells(["A1": "1", "A2": "2", "A3": "3", "A4": "4", "A5": "=SUM(A1:A4)", "C1": "=A2*10"])
        let changes = CellMove.changes(sheets: [sheet], names: ["Sheet1"], sourceIndex: 0,
                                       block: Self.range("A2"), destinationIndex: 0,
                                       destination: CellAddress("B2")!)[0] ?? [:]
        XCTAssertEqual(changes["A2"], .some(nil))
        XCTAssertEqual(changes["B2"]??.raw, "2")
        XCTAssertEqual(changes["C1"]??.raw, "=B2*10")
        XCTAssertNil(changes["A5"], "a range the cut cell sat inside is left alone")
    }

    func testOverlappingMoveKeepsEveryValue() {
        let sheet = cells(["A1": "a", "A2": "b"])
        let changes = CellMove.changes(sheets: [sheet], names: ["Sheet1"], sourceIndex: 0,
                                       block: Self.range("A1:A2"), destinationIndex: 0,
                                       destination: CellAddress("A2")!)[0] ?? [:]
        XCTAssertEqual(changes["A1"], .some(nil))
        XCTAssertEqual(changes["A2"]??.raw, "a")
        XCTAssertEqual(changes["A3"]??.raw, "b")
    }

    func testMovedFormulasKeepTheirCachedValue() {
        let sheet = cells(["A1": "5", "B1": "=A1*2"])
        var withValue = sheet
        withValue.cells["B1"]?.value = "10"
        let changes = CellMove.changes(sheets: [withValue], names: ["Sheet1"], sourceIndex: 0,
                                       block: Self.range("A1:B1"), destinationIndex: 0,
                                       destination: CellAddress("A3")!)[0] ?? [:]
        XCTAssertEqual(changes["B3"]??.raw, "=A3*2")
        XCTAssertEqual(changes["B3"]??.value, "10")
    }

    func testNoMoveIsNoChange() {
        let sheet = cells(["A1": "1"])
        XCTAssertTrue(CellMove.changes(sheets: [sheet], names: ["Sheet1"], sourceIndex: 0,
                                       block: Self.range("A1"), destinationIndex: 0,
                                       destination: CellAddress("A1")!).isEmpty)
    }
}
