// @vitest-environment jsdom
// Pins the operator a new filter starts on: `operators` on a field is what its
// `toWhere` understands, so the picker must never apply one outside it.

import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest"
import type { FilterFieldDef } from "../types"
import { FilterPicker } from "./FilterPicker"

type Where = { name?: string }

const nameField = (
	operators?: FilterFieldDef<Where>["operators"],
): FilterFieldDef<Where> => ({
	id: "name",
	type: "text",
	label: "Name",
	operators,
	toWhere: (c) => ({ name: c.value ?? undefined }),
})

/** Types a value into the open editor, applies it, and returns the condition's operator. */
function applied(onAdd: ReturnType<typeof vi.fn>) {
	fireEvent.change(screen.getByRole("textbox"), { target: { value: "acme" } })
	fireEvent.click(screen.getByRole("button", { name: "Apply" }))
	return onAdd.mock.lastCall?.[0].operator
}

// jsdom has no layout, so it does not implement scrolling.
beforeAll(() => {
	Element.prototype.scrollIntoView = () => {}
})
afterEach(cleanup)

describe("FilterPicker", () => {
	it("starts a picked field on an operator the field allows", async () => {
		const onAdd = vi.fn()
		render(<FilterPicker fields={[nameField(["eq"])]} onAdd={onAdd} open />)
		fireEvent.click(await screen.findByRole("button", { name: "Name" }))
		expect(applied(onAdd)).toBe("eq")
	})

	it("does the same when a column menu opens it on the field", async () => {
		const onAdd = vi.fn()
		render(
			<FilterPicker
				fields={[nameField(["startsWith", "eq"])]}
				onAdd={onAdd}
				open
				initialField="name"
			/>,
		)
		await screen.findByRole("button", { name: "Apply" })
		expect(applied(onAdd)).toBe("startsWith")
	})

	it("keeps the type's smart default where the field allows it", async () => {
		const onAdd = vi.fn()
		render(
			<FilterPicker
				fields={[nameField(["eq", "contains"])]}
				onAdd={onAdd}
				open
				initialField="name"
			/>,
		)
		await screen.findByRole("button", { name: "Apply" })
		expect(applied(onAdd)).toBe("contains")
	})
})
