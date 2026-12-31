import Foundation
import JavaScriptCore
import os.log

// MARK: - FormulaEngine

/// Calculates a workbook's formulas, with the web's own engine.
///
/// `formula-engine.js` is the web editor's code, bundled in `wcherry/neutrino`
/// (`specs/sheet-formulas`, whose README describes the calls) and copied here by
/// `scripts/sync-formula-engine.sh`. A Swift version of its 80 or so functions would come to disagree
/// with it, and the difference would be a wrong number in a file both of them save.
///
/// It holds one workbook, taken in by ``open(_:)`` and kept up with by ``edit(_:)``.
actor FormulaEngine {

    struct Results: Equatable {
        /// Per tab, by A1 address: the values that were worked out. One that matches what the engine
        /// was given may be left out.
        var values: [[String: String]]
        /// Per tab: formulas the engine can't work out, and those that read them. They keep the
        /// result they were saved with, which may be out of date.
        var uncalculated: [Set<String>]
    }

    /// A tab as the engine is given it.
    struct Tab {
        let name: String
        let cells: [String: SavedCell]
    }

    private var functions: JSValue?
    private var hasLoaded = false
    private let logger = Logger(subsystem: Bundle.main.bundleIdentifier ?? "NeutrinoSheets", category: "FormulaEngine")

    /// Takes in a workbook and calculates all of it. Nil if the engine failed.
    func open(_ tabs: [Tab]) -> Results? {
        call("open", ["sheets": tabs.map { tab -> [String: Any] in
            ["name": tab.name, "cells": tab.cells.mapValues { cell in
                [cell.raw ?? cell.value ?? "", cell.value ?? ""]
            }]
        }])
    }

    /// Changes cells of the workbook taken in, and calculates what depends on them.
    ///
    /// - Parameter changes: per tab, what cells now hold. Nil empties one.
    func edit(_ changes: [CellChanges]) -> Results? {
        call("edit", changes.map { $0.mapValues { [$0?.raw ?? $0?.value ?? "", $0?.value ?? ""] } })
    }

    private func call(_ function: String, _ argument: Any) -> Results? {
        struct Answer: Decodable {
            let values: [[String: String]]
            let uncalculated: [Set<String>]
        }
        guard let functions = loaded(), let json = try? JSONSerialization.data(withJSONObject: argument) else { return nil }
        let returned = functions.invokeMethod(function, withArguments: [String(decoding: json, as: UTF8.self)])
        if let exception = functions.context.exception {
            functions.context.exception = nil
            logger.error("\(function, privacy: .public) failed: \(exception.toString() ?? "", privacy: .private)")
            return nil
        }
        guard let text = returned?.toString(),
              let answer = try? JSONDecoder().decode(Answer.self, from: Data(text.utf8)) else { return nil }
        return Results(values: answer.values, uncalculated: answer.uncalculated)
    }

    private func loaded() -> JSValue? {
        guard !hasLoaded else { return functions }
        hasLoaded = true
        guard let url = Bundle.main.url(forResource: "formula-engine", withExtension: "js"),
              let script = try? String(contentsOf: url, encoding: .utf8),
              let context = JSContext() else {
            logger.error("the formula engine is missing")
            return nil
        }
        context.evaluateScript(script)
        functions = context.objectForKeyedSubscript("NeutrinoFormulas")
        return functions
    }
}
