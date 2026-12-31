import { describe, expect, it } from "vitest"
import { dateAsDay, dayAsDate } from "./day"

// Run it in more than one zone: TZ=America/New_York, TZ=Asia/Kolkata.
describe("a day in a filter", () => {
	it("is the same day here, whatever the zone", () => {
		for (const day of ["2026-12-15", "2026-01-01", "2024-02-29"]) {
			const date = dayAsDate(day)
			expect([date.getFullYear(), date.getMonth() + 1, date.getDate()]).toEqual(
				day.split("-").map(Number),
			)
			expect(dateAsDay(date)).toBe(day)
		}
	})
	it("reads a moment as the day it falls on here", () => {
		const moment = new Date(2026, 11, 15, 9, 30).toISOString()
		expect(dateAsDay(dayAsDate(moment))).toBe("2026-12-15")
	})
})
