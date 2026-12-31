import UIKit

// MARK: - GridElement

/// One cell or one header, as VoiceOver, Voice Control and Switch Control see it.
///
/// The grid is drawn, not made of views, so there is nothing on screen for them to find. These stand in
/// for what is drawn. Everything about one is asked of the grid at the moment it is wanted, so an element
/// is never out of date however the sheet has scrolled or changed since it was made.
final class GridElement: UIAccessibilityElement {

    enum Place: Hashable {
        case cell(CellAddress)
        case column(Int)
        case row(Int)
    }

    let place: Place
    private weak var grid: GridHostView?

    init(_ place: Place, in grid: GridHostView) {
        self.place = place
        self.grid = grid
        super.init(accessibilityContainer: grid)
    }

    override var accessibilityFrame: CGRect {
        get { grid.map { UIAccessibility.convertToScreenCoordinates($0.accessibilityRect(of: place), in: $0) } ?? .zero }
        set {}
    }

    override var accessibilityLabel: String? {
        get {
            switch place {
            case .cell(let address): return address.id
            case .column(let index): return "Column \(CellAddress.columnLetters(index))"
            case .row(let index):    return "Row \(index)"
            }
        }
        set {}
    }

    override var accessibilityValue: String? {
        get { grid?.accessibilityValue(of: place) }
        set {}
    }

    override var accessibilityHint: String? {
        get { grid?.accessibilityHint(of: place) }
        set {}
    }

    override var accessibilityTraits: UIAccessibilityTraits {
        get { grid?.accessibilityTraits(of: place) ?? [] }
        set {}
    }

    override var accessibilityCustomActions: [UIAccessibilityCustomAction]? {
        get { grid?.accessibilityActions(of: place) }
        set {}
    }

    override func accessibilityActivate() -> Bool { grid?.accessibilityActivate(place) ?? false }

    override func accessibilityElementDidBecomeFocused() {
        if case .cell(let address) = place { grid?.accessibilityFocusMoved(to: address) }
    }
}

// MARK: - Finding the next cell

/// Where the rotors go: down one column, or to the next cell with something in it. On its own because
/// it is plain arithmetic over a sheet.
enum GridRotor {

    /// The next cell in the same column that is shown, or nil at the edge of the grid.
    static func inColumn(from address: CellAddress, forward: Bool, extent: Int,
                         isShown: (CellAddress) -> Bool) -> CellAddress? {
        var row = address.row + (forward ? 1 : -1)
        while (1...max(1, extent)).contains(row) {
            let next = CellAddress(column: address.column, row: row)
            if isShown(next) { return next }
            row += forward ? 1 : -1
        }
        return nil
    }

    /// The next filled cell, reading left to right and then down.
    static func filled(from address: CellAddress, forward: Bool, in cells: [CellAddress]) -> CellAddress? {
        let isBefore = { (a: CellAddress, b: CellAddress) in (a.row, a.column) < (b.row, b.column) }
        return forward
            ? cells.filter { isBefore(address, $0) }.min(by: isBefore)
            : cells.filter { isBefore($0, address) }.max(by: isBefore)
    }
}
