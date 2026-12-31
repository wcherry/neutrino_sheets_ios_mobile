import XCTest
@testable import NeutrinoSheets

/// Runs the workbooks in `Fixtures/sheet-formulas`, whose results the web's own code wrote, through
/// the copy of the engine in this app. `specs/sheet-formulas/README.md` in `wcherry/neutrino`
/// describes the files.
final class FormulaEngineTests: XCTestCase {

    private struct Workbook: Decodable {
        struct Tab: Decodable {
            let name: String
            let cells: [String: [String]]
        }
        struct Edit: Decodable {
            let change: [String: [String: Entry]]
            let expect: [String: [String: String]]
            let uncalculated: [String: [String]]?
        }
        /// What was typed, with or without a saved result.
        struct Entry: Decodable {
            let raw: String
            let value: String
            init(from decoder: Decoder) throws {
                let container = try decoder.singleValueContainer()
                if let raw = try? container.decode(String.self) {
                    (self.raw, value) = (raw, "")
                } else {
                    let pair = try container.decode([String].self)
                    (raw, value) = (pair[0], pair[1])
                }
            }
        }
        let sheets: [Tab]
        let expect: [String: [String: String]]
        let uncalculated: [String: [String]]?
        let edits: [Edit]?
    }

    func testEveryWorkbookComesOutAsItDoesOnTheWeb() async throws {
        let bundle = Bundle(for: Self.self)
        let files = ["functions", "dates", "order", "across-sheets", "unsupported"]
        var checked = 0
        for name in files {
            let url = try XCTUnwrap(bundle.url(forResource: name, withExtension: "json"), name)
            let workbook = try JSONDecoder().decode(Workbook.self, from: Data(contentsOf: url))
            let engine = FormulaEngine()
            var cells = workbook.sheets.map { tab in
                tab.cells.mapValues { SavedCell(id: "", raw: $0[0], value: $0[1]) }
            }

            func check(_ results: FormulaEngine.Results?, _ expect: [String: [String: String]],
                       _ uncalculated: [String: [String]]?, _ step: String) throws {
                let results = try XCTUnwrap(results, step)
                for (index, tab) in workbook.sheets.enumerated() {
                    for (id, value) in results.values[index] { cells[index][id]?.value = value }
                    for (id, wanted) in expect[tab.name] ?? [:] {
                        let got = cells[index][id]?.value ?? ""
                        XCTAssertTrue(Self.same(got, wanted), "\(step) \(tab.name)!\(id): \(got), not \(wanted)")
                        checked += 1
                    }
                    XCTAssertEqual(results.uncalculated[index], Set(uncalculated?[tab.name] ?? []), step)
                }
            }

            try check(await engine.open(zip(workbook.sheets, cells).map { .init(name: $0.name, cells: $1) }),
                      workbook.expect, workbook.uncalculated, name)
            for (number, edit) in (workbook.edits ?? []).enumerated() {
                let changes = workbook.sheets.enumerated().map { index, tab in
                    (edit.change[tab.name] ?? [:]).mapValues { entry -> SavedCell? in
                        entry.raw.isEmpty ? nil : SavedCell(id: "", raw: entry.raw, value: entry.value)
                    }
                }
                for (index, change) in changes.enumerated() {
                    for (id, cell) in change { cells[index][id] = cell }
                }
                try check(await engine.edit(changes), edit.expect, edit.uncalculated, "\(name), edit \(number + 1)")
            }
        }
        XCTAssertGreaterThan(checked, 200)
    }

    /// The last digit of a long division or a power is the processor's to choose.
    private static func same(_ got: String, _ wanted: String) -> Bool {
        if got == wanted { return true }
        guard let got = Double(got), let wanted = Double(wanted) else { return false }
        return abs(got - wanted) <= abs(wanted) * 1e-12
    }
}
