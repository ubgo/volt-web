import {
	BadgeCheck,
	BookOpen,
	KeyRound,
	LogOut,
	type LucideIcon,
	Settings,
} from "lucide-react"

/** The app as its sidebar and every page title name it. Edit it to make the app yours. */
export const APP: {
	name: string
	/** The small line under the name; leave it out for none. */
	tagline?: string
	/** The mark in the sidebar, a file under public/. */
	logo: string
} = {
	name: "Volt",
	tagline: "React starter",
	logo: "/icon.svg",
}

/** One entry of the menu under the signed-in user. */
export type AppUserAction = {
	label: string
	icon?: LucideIcon
	onSelect?: () => void
	/** Starts a group of its own, under a line. */
	apart?: boolean
}

/** Who is signed in, as the bottom of the sidebar shows them. */
export type AppUser = {
	name: string
	/** A second line, an email or a role. */
	detail?: string
	/** What the user may do from there; without any there is no menu. */
	actions?: readonly AppUserAction[]
}

const DEMO_USER: AppUser = {
	name: "Demo User",
	detail: "demo@example.com",
	actions: [
		{ label: "Account", icon: BadgeCheck },
		{ label: "Settings", icon: Settings },
		{ label: "API keys", icon: KeyRound },
		{ label: "Documentation", icon: BookOpen },
		{ label: "Sign out", icon: LogOut, apart: true },
	],
}

/** The signed-in user, null for none. Volt ships no auth, so this is a static demo identity: read your own session here. */
export function useAppUser(): AppUser | null {
	return DEMO_USER
}
