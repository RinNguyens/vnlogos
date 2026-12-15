// A link inside the site, in the page's language: <SiteLink to="logo/vcb/"> goes to /logo/vcb/ or
// /vi/logo/vcb/. Client-side navigation through the router; "?query" and "#hash" work too
// ("request/?kind=icon", "#logos?cat=Banks").
import { Link } from "@tanstack/react-router"
import type { ComponentProps } from "react"
import { href, useLang, type Lang } from "@/lib/i18n"

type Props = Omit<ComponentProps<"a">, "href"> & { to: string; lang?: Lang }

// The router marks a link current (aria-current="page") only on its very page and hash. By default it
// would also mark it on every page under it: every link to "/vi/…#x" on every Vietnamese page.
const EXACT = { exact: true, includeHash: true }

export function SiteLink({ to, lang, ...props }: Props) {
  const current = useLang()
  const hashAt = to.indexOf("#")
  const hash = hashAt >= 0 ? to.slice(hashAt + 1) : ""
  const beforeHash = hashAt >= 0 ? to.slice(0, hashAt) : to
  const [path, query = ""] = beforeHash.split("?")
  const search = query ? Object.fromEntries(new URLSearchParams(query)) : undefined
  return <Link to={href(lang ?? current, path) as never} search={search as never} hash={hash || undefined} activeOptions={EXACT} {...(props as object)} />
}
