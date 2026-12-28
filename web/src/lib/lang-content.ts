// What a page in a dictionary language needs before it renders: the dictionary, and for Docs and the
// six text pages their translated text. Awaited by the layout route's beforeLoad (the prerender and
// client-side navigation) and by src/client.tsx before hydration. Docs and the text pages are
// imported only when the page is one of them, so no other page downloads them.
import { loadDict, stripLang, type Lang } from "@/lib/i18n"

const TEXT = /^\/(about|contact|legal|license|privacy|contributing)\/$/

export async function loadLangContent(lang: Lang, pathname: string) {
  if (lang === "en" || lang === "vi") return
  const path = stripLang(pathname)
  await Promise.all([
    loadDict(lang),
    path === "/docs/" && import("@/content/docs").then((m) => m.loadDocs(lang)),
    TEXT.test(path) && import("@/content/text-pages").then((m) => m.loadText(lang)),
  ])
}
