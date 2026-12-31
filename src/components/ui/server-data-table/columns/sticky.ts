import type { DataTableColumn } from "../types"

/** Columns that stay in view (meta.sticky) after the others, each group in its own order. */
export function stickyLast<TNode>(
	columns: readonly DataTableColumn<TNode>[],
): DataTableColumn<TNode>[] {
	return [
		...columns.filter((c) => !c.meta?.sticky),
		...columns.filter((c) => c.meta?.sticky),
	]
}

/** How far from the end of the row each column that stays in view stands, in px: the width of those after it. */
export function fromEnd<TNode>(
	columns: readonly DataTableColumn<TNode>[],
	widthOf: (column: DataTableColumn<TNode>) => number,
): Map<string, number> {
	const out = new Map<string, number>()
	let taken = 0
	for (const c of [...columns].reverse()) {
		if (!c.meta?.sticky) break
		out.set(c.id, taken)
		taken += widthOf(c)
	}
	return out
}
