import type * as React from "react"
import { cn } from "@/lib/utils"

export function Table({ className, ...props }: React.ComponentProps<"table">) {
	return (
		<div className="w-full overflow-x-auto">
			<table
				className={cn("w-full caption-bottom text-sm", className)}
				{...props}
			/>
		</div>
	)
}
export function THead(props: React.ComponentProps<"thead">) {
	return (
		<thead
			className="bg-muted/40 [&_tr]:border-b [&_tr]:border-border"
			{...props}
		/>
	)
}
export function TBody(props: React.ComponentProps<"tbody">) {
	return <tbody className="[&_tr:last-child]:border-0" {...props} />
}

// A cell that stays in view at the end of its row while the rest of a table
// wider than its frame scrolls under it, so its ground lets nothing through.
// The line before it is drawn inside: a cell of a table with collapsed borders
// casts no shadow, and its border would scroll away.
const STICKY =
	"sticky right-0 z-[1] before:absolute before:inset-y-0 before:left-0 before:w-px before:bg-border"

export function TR({ className, ...props }: React.ComponentProps<"tr">) {
	return (
		<tr
			className={cn(
				"group/row border-b border-border transition-colors hover:bg-muted/60",
				className,
			)}
			{...props}
		/>
	)
}
/** `sticky` keeps the heading above the cells that stay in view. */
export function TH({
	className,
	sticky,
	...props
}: React.ComponentProps<"th"> & { sticky?: boolean }) {
	return (
		<th
			className={cn(
				"h-11 px-4 text-left align-middle text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
				sticky && STICKY,
				sticky &&
					"bg-[color-mix(in_oklab,var(--color-muted)_40%,var(--color-background))]",
				className,
			)}
			{...props}
		/>
	)
}
/** `sticky` is for the last cell of a row, as one of buttons: it stays in view while the table scrolls sideways. */
export function TD({
	className,
	sticky,
	...props
}: React.ComponentProps<"td"> & { sticky?: boolean }) {
	return (
		<td
			className={cn(
				"px-4 py-3 align-middle",
				sticky && STICKY,
				// As the row looks when pointed at.
				sticky &&
					"bg-background transition-colors group-hover/row:bg-[color-mix(in_oklab,var(--color-muted)_60%,var(--color-background))]",
				className,
			)}
			{...props}
		/>
	)
}

// shadcn-style aliases — the copied ServerDataTable imports these names.
export const TableHeader = THead
export const TableBody = TBody
export const TableRow = TR
export const TableHead = TH
export const TableCell = TD
