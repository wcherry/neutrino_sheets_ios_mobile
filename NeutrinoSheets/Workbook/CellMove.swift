import Foundation

// MARK: - CellMove

/// Issue #338 — pasting a cut is a **move**, not a copy followed by a clear. Ported from the web's
/// `moveCells.ts`; the two must agree, because a workbook edited here is reopened there.
///
/// - The moved formulas keep pointing at the cells they pointed at. A copy would shift their
///   relative references by the distance travelled.
/// - Every formula in the workbook that pointed into the block follows it: on the tab it was cut
///   from, on other tabs (`Sheet1!A2`), and inside the block itself.
/// - A range follows only when it lies wholly inside the block. A cell cut out of the middle of
///   `SUM(A1:A4)` leaves the range as it was, as in Excel and Google Sheets.
/// - When the block lands on another tab, references to it gain that tab's name, and the moved
///   formulas name the tab they came from, so each still reads what it read before.
enum CellMove {

    /// One move: `block` on `sourceSheet` lands (`rows`, `columns`) away, on `destinationSheet`.
    struct Spec: Equatable {
        var sourceSheet: String
        var destinationSheet: String
        var block: CellRange
        var rows: Int
        var columns: Int
    }

    /// A sheet name as a formula prefix (without the `!`), quoted unless it is a plain identifier.
    static func sheetPrefix(_ name: String) -> String {
        name.range(of: "^[A-Za-z_][A-Za-z0-9_]*$", options: .regularExpression) != nil ? name : "'\(name)'"
    }

    /// Rewrites one formula for a move. `host` is the tab the formula is on before the move and
    /// `newHost` the tab it is on after; they differ only for a moved formula pasted onto another tab.
    static func moveReferences(_ formula: String, _ move: Spec, host: String, newHost: String? = nil) -> String {
        guard formula.hasPrefix("=") else { return formula }
        let newHost = newHost ?? host
        let relocated = !same(host, newHost)
        let travels = move.rows != 0 || move.columns != 0 || !same(move.sourceSheet, move.destinationSheet)
        guard travels || relocated else { return formula }

        let ns = formula as NSString
        var result = ""
        var cursor = 0
        for match in StructuralShift.formulaReference.matches(in: formula, range: NSRange(location: 0, length: ns.length)) {
            result += ns.substring(with: NSRange(location: cursor, length: match.range.location - cursor))
            cursor = match.range.location + match.range.length
            let whole = ns.substring(with: match.range)
            func group(_ i: Int) -> String? {
                let r = match.range(at: i)
                return r.location == NSNotFound ? nil : ns.substring(with: r)
            }
            guard let col1 = group(3), let c1 = CellAddress.columnIndex(fromLetters: col1.uppercased()),
                  let r1 = group(5).flatMap(Int.init) else {
                result += whole // a string literal
                continue
            }
            let prefix = group(1)
            let refSheet = prefix.map(unquote) ?? host
            let col2 = group(7)
            let c2 = col2.flatMap { CellAddress.columnIndex(fromLetters: $0.uppercased()) } ?? c1
            let r2 = group(9).flatMap(Int.init) ?? r1
            let moves = travels && same(refSheet, move.sourceSheet)
                && move.block.contains(CellAddress(column: c1, row: r1))
                && move.block.contains(CellAddress(column: c2, row: r2))

            guard moves else {
                // A formula that changed tabs keeps reading the tab it was written on.
                result += (prefix != nil || !relocated) ? whole : "\(sheetPrefix(host))!\(whole)"
                continue
            }

            let target = move.destinationSheet
            let sheet: String
            if prefix == nil, same(target, newHost) {
                sheet = ""
            } else if let prefix, same(target, refSheet) {
                sheet = "\(prefix)!"
            } else {
                sheet = "\(sheetPrefix(target))!"
            }
            let d = { (i: Int) in group(i) ?? "" }
            var text = sheet + d(2) + CellAddress.columnLetters(c1 + move.columns) + d(4) + String(r1 + move.rows)
            if col2 != nil {
                text += ":" + d(6) + CellAddress.columnLetters(c2 + move.columns) + d(8) + String(r2 + move.rows)
            }
            result += text
        }
        result += ns.substring(from: cursor)
        return result
    }

    /// The cell changes, by tab index, that move `block` from tab `sourceIndex` so its top-left
    /// lands on `destination` in tab `destinationIndex`. Cells the block lands on are replaced, and
    /// blank positions in the block clear what was under them. Tabs nothing changes on are absent.
    ///
    /// Cached values are kept: nothing a move rewrites changes which cells a formula reads, so its
    /// result is the same (the web recomputes them anyway when the workbook is opened there).
    static func changes(sheets: [SheetData], names: [String], sourceIndex: Int, block: CellRange,
                        destinationIndex: Int, destination: CellAddress) -> [Int: CellChanges] {
        guard sheets.indices.contains(sourceIndex), sheets.indices.contains(destinationIndex),
              names.indices.contains(sourceIndex), names.indices.contains(destinationIndex) else { return [:] }
        let move = Spec(sourceSheet: names[sourceIndex], destinationSheet: names[destinationIndex], block: block,
                        rows: destination.row - block.start.row,
                        columns: destination.column - block.start.column)
        guard sourceIndex != destinationIndex || move.rows != 0 || move.columns != 0 else { return [:] }

        func movedID(_ id: String) -> String {
            guard let address = CellAddress(id), block.contains(address) else { return id }
            return address.offset(columns: move.columns, rows: move.rows).id
        }

        var result: [Int: CellChanges] = [:]
        func set(_ index: Int, _ id: String, _ cell: SavedCell?) {
            result[index, default: [:]].updateValue(cell, forKey: id)
        }

        // Clear the block where it was, then write every destination position: a blank in the
        // block clears what was under it. Written in that order, a destination overlapping the
        // source keeps what lands on it.
        for address in block.addresses { set(sourceIndex, address.id, nil) }
        var landed = Set<String>()
        for address in block.addresses {
            let to = address.offset(columns: move.columns, rows: move.rows).id
            landed.insert(to)
            guard var cell = sheets[sourceIndex].cells[address.id] else {
                set(destinationIndex, to, nil)
                continue
            }
            cell.id = to
            if let raw = cell.raw, FormulaReferences.isFormula(raw) {
                cell.raw = moveReferences(raw, move, host: move.sourceSheet, newHost: move.destinationSheet)
            }
            cell.mergeAnchor = cell.mergeAnchor.map(movedID)
            set(destinationIndex, to, cell)
        }

        // Every other formula in the workbook whose references point into the block.
        for (index, sheet) in sheets.enumerated() where names.indices.contains(index) {
            for (id, cell) in sheet.cells {
                if index == destinationIndex, landed.contains(id) { continue }
                if index == sourceIndex, let address = CellAddress(id), block.contains(address) { continue }
                guard let raw = cell.raw, FormulaReferences.isFormula(raw) else { continue }
                let moved = moveReferences(raw, move, host: names[index])
                guard moved != raw else { continue }
                var updated = cell
                updated.raw = moved
                set(index, id, updated)
            }
        }
        return result
    }

    // MARK: - Private

    private static func same(_ a: String, _ b: String) -> Bool { a.lowercased() == b.lowercased() }

    private static func unquote(_ prefix: String) -> String {
        var name = prefix
        if name.hasPrefix("'") { name.removeFirst() }
        if name.hasSuffix("'") { name.removeLast() }
        return name
    }
}
