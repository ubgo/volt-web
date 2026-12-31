/** The day a date filter's value holds, as a date here: a calendar day
 *  (`YYYY-MM-DD`) is that day in any time zone, a moment the day it falls on. */
export function dayAsDate(value: string): Date {
	const day = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
	return day
		? new Date(Number(day[1]), Number(day[2]) - 1, Number(day[3]))
		: new Date(value)
}

/** The day of a date here, as `YYYY-MM-DD`. */
export function dateAsDay(date: Date): string {
	const two = (n: number) => String(n).padStart(2, "0")
	return `${String(date.getFullYear()).padStart(4, "0")}-${two(date.getMonth() + 1)}-${two(date.getDate())}`
}
