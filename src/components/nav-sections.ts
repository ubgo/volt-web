import {
	ArrowLeftRight,
	Boxes,
	Code2,
	Database,
	FileText,
	FormInput,
	Globe,
	LayoutDashboard,
	LayoutGrid,
	type LucideIcon,
	Network,
	PackagePlus,
	Palette,
	Server,
	ShieldAlert,
	Sparkles,
	Table2,
	UserCircle,
	Zap,
} from "lucide-react"
import type { ComponentType, ReactNode } from "react"

/** One sidebar link. `to` is a route path; the shell highlights the active one. */
export type NavItem = {
	to: string
	label: string
	icon?: LucideIcon
	/** Match only the exact path, for a root like "/demo" that is a prefix of every other link. */
	exact?: boolean
	/** Decides whether the link is there for this person: it renders its children, or nothing. A section left without a link goes too. */
	gate?: ComponentType<{ children: ReactNode }>
}

/** A labeled group of links in the sidebar. */
export type NavSection = {
	label: string
	items: readonly NavItem[]
}

/**
 * The app's menu, what `AdminShell` shows unless a page passes its own
 * `sections`. Edit this list to change the sidebar; today it holds the demo.
 */
export const NAV_SECTIONS: readonly NavSection[] = [
	{
		label: "Overview",
		items: [
			{ to: "/demo", label: "Dashboard", icon: LayoutDashboard, exact: true },
			{ to: "/demo/components", label: "Components", icon: LayoutGrid },
			{ to: "/demo/branding", label: "Branding & favicon", icon: Palette },
		],
	},
	{
		label: "Data",
		items: [
			{ to: "/demo/server-table", label: "Server data table", icon: Table2 },
			{ to: "/demo/table", label: "Table (TanStack)", icon: Table2 },
			{ to: "/demo/tanstack-query", label: "TanStack Query", icon: Database },
			{ to: "/demo/store", label: "Store", icon: Boxes },
		],
	},
	{
		label: "Forms",
		items: [
			{
				to: "/demo/form/kitchen-sink",
				label: "Field showcase",
				icon: LayoutGrid,
			},
			{ to: "/demo/form/account", label: "Account form", icon: UserCircle },
			{ to: "/demo/form/product", label: "Product form", icon: PackagePlus },
			{ to: "/demo/form/simple", label: "Simple form", icon: FormInput },
			{ to: "/demo/form/address", label: "Address form", icon: FileText },
		],
	},
	{
		label: "RPC & server",
		items: [
			{
				to: "/demo/start/server-funcs",
				label: "Server functions",
				icon: Server,
			},
			{ to: "/demo/start/api-request", label: "API request", icon: Network },
			{ to: "/demo/trpc-todo", label: "tRPC todos", icon: Code2 },
			{ to: "/demo/orpc-todo", label: "oRPC todos", icon: ArrowLeftRight },
			{ to: "/demo/gqlkit", label: "GraphQL (gqlkit)", icon: Database },
			{ to: "/demo/mcp-todos", label: "MCP todos", icon: Sparkles },
		],
	},
	{
		label: "Rendering",
		items: [
			{ to: "/demo/start/ssr/", label: "SSR overview", icon: Globe },
			{ to: "/demo/start/ssr/full-ssr", label: "Full SSR", icon: Zap },
			{ to: "/demo/start/ssr/spa-mode", label: "SPA mode", icon: Zap },
			{ to: "/demo/start/ssr/data-only", label: "Data only", icon: Zap },
		],
	},
	{
		label: "System",
		items: [
			{ to: "/demo/sentry/testing", label: "Sentry test", icon: ShieldAlert },
		],
	},
]
