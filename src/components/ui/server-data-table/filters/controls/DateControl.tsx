import { Calendar } from "@/components/ui/calendar"
import { dateAsDay, dayAsDate } from "../day"
import type { ControlProps } from "./types"

/** Single-date filter — picks a calendar day. The value is that day
 *  (`YYYY-MM-DD`) with `day`, else the moment it begins here, as ISO 8601. */
export function DateControl({
	value,
	onChange,
	onCommit,
	day,
}: ControlProps<string | undefined> & { day?: boolean }) {
	const selected = value ? dayAsDate(value) : undefined

	return (
		<Calendar
			mode="single"
			defaultMonth={selected}
			selected={selected}
			onSelect={(date) => {
				if (!date) {
					onChange(undefined)
					return
				}
				const next = day ? dateAsDay(date) : date.toISOString()
				onChange(next)
				onCommit?.(next)
			}}
			autoFocus
		/>
	)
}
