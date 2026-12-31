// Typed helper for per-route document metadata. Returns the exact shape
// TanStack Router's `head` option expects, so `head: () => seo({ title })` is
// fully type-checked. The deepest matched route's title wins, so per-route
// titles override the root default.

import { APP } from "@/components/app-identity"

export function seo({
	title,
	description,
}: {
	title?: string
	description?: string
}): {
	meta: Array<{ title?: string; name?: string; content?: string }>
} {
	return {
		meta: [
			{ title: title ? `${title} · ${APP.name}` : APP.name },
			...(description ? [{ name: "description", content: description }] : []),
		],
	}
}
