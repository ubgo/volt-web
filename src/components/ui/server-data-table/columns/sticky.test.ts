import { describe, expect, it } from "vitest"
import type { DataTableColumn } from "../types"
import { fromEnd, stickyLast } from "./sticky"

const column = (
	id: string,
	size: number,
	sticky?: boolean,
): DataTableColumn<string> => ({
	id,
	header: id,
	cell: () => id,
	size,
	meta: { sticky },
})

describe("columns that stay in view", () => {
	const columns = stickyLast([
		column("decide", 176, true),
		column("name", 160),
		column("actions", 44, true),
		column("code", 90),
	])

	it("come after the others, in their own order", () => {
		expect(columns.map((c) => c.id)).toEqual([
			"name",
			"code",
			"decide",
			"actions",
		])
	})

	it("stand beside each other at the end of the row", () => {
		expect([...fromEnd(columns, (c) => c.size ?? 0)]).toEqual([
			["actions", 0],
			["decide", 44],
		])
	})
})
