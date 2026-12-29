// The guides without their text: what the route and the list page need (content/guides.ts has the rest).
import list from "@/content/guides/list.json"
import type { Duo } from "@/lib/i18n"

export type GuideEntry = { id: string; date: string; title: Record<Duo, string>; description: Record<Duo, string>; art: string[] }

export const GUIDES: GuideEntry[] = list
export const guideById = new Map(GUIDES.map((g) => [g.id, g]))
