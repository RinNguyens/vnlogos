// Everything the site has, as one list to search: banks, brands, dishes, line icons, tech logos and
// flags. Big: load it with import() (lib/missed-search.ts) or from a page that is a chunk of its own.
import { items, type Item } from "@/lib/data"
import { flagItems } from "@/lib/flags"
import { lineItems } from "@/lib/lines"
import { techItems } from "@/lib/tech"

/** Names in Vietnamese; the text that is searched (`hay`) holds every language's. */
export const library: Item[] = [...items, ...lineItems, ...techItems.map((it) => ({ ...it, url: `tech/${it.id}/` })), ...flagItems("vi")]
