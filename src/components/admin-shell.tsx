import { Link } from "@tanstack/react-router"
import { ChevronsUpDown, ImageOff } from "lucide-react"
import { Fragment, type ReactNode } from "react"
import { APP, useAppUser } from "@/components/app-identity"
import { NAV_SECTIONS, type NavSection } from "@/components/nav-sections"
import { ThemeToggle } from "@/components/theme-toggle"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

const NAV_LINK_CLASS =
	"group flex items-center gap-2.5 rounded-md px-2 py-1.5 text-[13px] font-medium text-foreground/80 hover:bg-muted hover:text-foreground transition-colors"
const NAV_LINK_ACTIVE = "bg-muted text-foreground font-semibold"

/**
 * The dashboard frame: sidebar (a scrollable top bar on mobile) around the
 * page. `sections` are the links it shows; left out, they are the app's own
 * from `nav-sections.ts`, so a page does not have to know the menu. The app's
 * name and the signed-in user come from `app-identity.ts`.
 */
export function AdminShell({
	children,
	sections = NAV_SECTIONS,
}: {
	children: ReactNode
	sections?: readonly NavSection[]
}) {
	return (
		<div className="min-h-screen bg-muted/40 text-foreground">
			<div className="flex">
				{/* Sidebar */}
				<aside className="hidden md:flex w-[248px] shrink-0 flex-col border-r border-border bg-background h-screen sticky top-0 self-start">
					<div className="h-[60px] flex items-center gap-2.5 px-4 border-b border-border shrink-0">
						<img
							src={APP.logo}
							alt={APP.name}
							className="size-8 rounded-lg shadow-sm"
						/>
						<div className="leading-tight">
							<div className="text-sm font-semibold tracking-tight">
								{APP.name}
							</div>
							{APP.tagline ? (
								<div className="text-[11px] text-muted-foreground">
									{APP.tagline}
								</div>
							) : null}
						</div>
						<div className="ml-auto">
							<ThemeToggle />
						</div>
					</div>
					<nav className="flex-1 overflow-y-auto p-2">
						{sections.map((section, i) => (
							<div key={section.label} className="[&:not(:has(a))]:hidden">
								<div
									className={cn(
										"px-2 pb-1 text-[12px] font-semibold text-foreground/70",
										i === 0 ? "pt-1" : "pt-4",
									)}
								>
									{section.label}
								</div>
								<div className="space-y-px">
									{section.items.map((n) => {
										const Gate = n.gate ?? Fragment
										return (
											<Gate key={n.to}>
												<Link
													to={n.to}
													className={NAV_LINK_CLASS}
													activeProps={{ className: NAV_LINK_ACTIVE }}
													activeOptions={{ exact: n.exact ?? false }}
												>
													{n.icon ? (
														<n.icon className="size-[16px] shrink-0" />
													) : null}
													{n.label}
												</Link>
											</Gate>
										)
									})}
								</div>
							</div>
						))}
					</nav>
					<UserMenu />
				</aside>

				{/* Main */}
				<main className="flex-1 min-w-0">
					{/* Mobile top nav */}
					<div className="md:hidden flex items-center gap-4 overflow-x-auto border-b bg-background px-4 h-12">
						{sections
							.flatMap((s) => s.items)
							.map((n) => {
								const Gate = n.gate ?? Fragment
								return (
									<Gate key={n.to}>
										<Link
											to={n.to}
											className="text-sm whitespace-nowrap text-muted-foreground"
											activeProps={{ className: "text-foreground font-medium" }}
											activeOptions={{ exact: n.exact ?? false }}
										>
											{n.label}
										</Link>
									</Gate>
								)
							})}
					</div>
					{children}
				</main>
			</div>
		</div>
	)
}

// PageHeader — the Shopify-grade page title row. Used on every top-level
// page so the visual rhythm is identical across the SPA: icon · title ·
// optional subtitle on the left, secondary actions + primary CTA on the
// right, a bottom border separating it from the page body. Where the two do not
// fit beside each other, as on a phone, the actions stand under the title and
// wrap, and a long title is read whole.
export function PageHeader({
	icon,
	title,
	subtitle,
	primaryAction,
	secondaryActions,
	right,
}: {
	icon?: ReactNode
	title: string
	subtitle?: string
	primaryAction?: ReactNode
	secondaryActions?: ReactNode
	right?: ReactNode
}) {
	return (
		<div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border pb-3 mb-4">
			<div className="flex items-center gap-2 min-w-0 flex-1 basis-60">
				{icon ? (
					<span className="text-foreground/80 [&_svg]:size-[18px]">{icon}</span>
				) : null}
				<div className="min-w-0">
					<h1 className="text-[18px] font-semibold tracking-tight leading-tight wrap-anywhere sm:truncate">
						{title}
					</h1>
					{subtitle ? (
						<p className="text-[12px] text-muted-foreground mt-0.5">
							{subtitle}
						</p>
					) : null}
				</div>
			</div>
			{primaryAction || secondaryActions || right ? (
				<div className="flex flex-wrap items-center gap-2 min-w-0">
					{secondaryActions}
					{primaryAction}
					{right}
				</div>
			) : null}
		</div>
	)
}

// Surface — rounded card used to wrap tables/sections.
export function Surface({
	className,
	children,
}: {
	className?: string
	children: ReactNode
}) {
	return (
		<div
			className={cn(
				"rounded-xl border border-border bg-background shadow-sm overflow-hidden",
				className,
			)}
		>
			{children}
		</div>
	)
}

// StatusBadge lives in `@/components/form/form-kit` (the single, tone-based
// status pill used across every table/list). Import it from there.

// UserMenu — the signed-in user at the bottom of the sidebar, from
// `app-identity.ts`: a dropdown when they have actions there, else a plain row.
function UserMenu() {
	const user = useAppUser()
	if (!user) return null
	const who = (
		<>
			<div className="size-8 rounded-full bg-muted grid place-items-center text-xs font-semibold shrink-0">
				{initials(user.name)}
			</div>
			<div className="min-w-0 flex-1">
				<div className="text-sm font-medium truncate">{user.name}</div>
				{user.detail ? (
					<div className="text-[11px] text-muted-foreground truncate">
						{user.detail}
					</div>
				) : null}
			</div>
		</>
	)
	if (!user.actions?.length)
		return (
			<div className="mt-auto border-t border-border p-2">
				<div className="flex items-center gap-3 px-2 py-2">{who}</div>
			</div>
		)
	return (
		<div className="mt-auto border-t border-border p-2">
			<DropdownMenu>
				<DropdownMenuTrigger className="w-full flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-muted/70 transition-colors text-left">
					{who}
					<ChevronsUpDown className="size-3.5 text-muted-foreground shrink-0" />
				</DropdownMenuTrigger>
				<DropdownMenuContent align="start" side="top" className="min-w-[14rem]">
					<DropdownMenuLabel className="font-normal">
						<div className="text-sm font-medium">{user.name}</div>
						{user.detail ? (
							<div className="text-xs text-muted-foreground">{user.detail}</div>
						) : null}
					</DropdownMenuLabel>
					<DropdownMenuSeparator />
					{user.actions.map((a) => (
						<Fragment key={a.label}>
							{a.apart ? <DropdownMenuSeparator /> : null}
							<DropdownMenuItem onClick={a.onSelect}>
								{a.icon ? <a.icon className="size-4 mr-2" /> : null}
								{a.label}
							</DropdownMenuItem>
						</Fragment>
					))}
				</DropdownMenuContent>
			</DropdownMenu>
		</div>
	)
}

/** The first letters of a name's first two words. */
function initials(name: string): string {
	return name
		.split(/\s+/)
		.slice(0, 2)
		.map((w) => w.charAt(0).toUpperCase())
		.join("")
}

// Thumb — square thumbnail with referrerPolicy (CDN hotlink) + fallback.
export function Thumb({
	url,
	size = 40,
}: {
	url?: string | null
	size?: number
}) {
	if (!url)
		return (
			<div
				className="rounded-lg bg-muted border border-border grid place-items-center text-muted-foreground/50"
				style={{ width: size, height: size }}
			>
				<ImageOff className="size-4" />
			</div>
		)
	return (
		<img
			src={url}
			alt=""
			loading="lazy"
			referrerPolicy="no-referrer"
			className="rounded-lg object-cover border border-border bg-white"
			style={{ width: size, height: size }}
		/>
	)
}
