// Request page, as the old site/request.js: the form opens a pre-filled GitHub issue (template
// request.yml), and the board lists the open requests from the GitHub API, most 👍 first.
// Nothing is posted from here.
import { ArrowUpRightIcon, ThumbsUpIcon } from "lucide-react"
import { useEffect, useRef, useState, type FormEvent } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Skeleton } from "@/components/ui/skeleton"
import { Textarea } from "@/components/ui/textarea"
import { GitHubIcon } from "@/components/site/header"
import { SiteLink } from "@/components/site/site-link"
import { REPO, search, type Item } from "@/lib/data"
import { tFor, useLang, type Lang, type Duo } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export type Kind = "brand" | "own" | "icon"
// The dropdown options of request.yml, word for word: GitHub pre-selects the one that matches.
// i18n
const KINDS: [Kind, string, Record<Duo, string>, Record<Duo, string>][] = [
  ["brand", "A brand or bank logo · Logo thương hiệu / ngân hàng", { en: "A brand or bank logo", vi: "Logo thương hiệu, ngân hàng" }, { en: "It exists, and you can point to the official file.", vi: "Đã có sẵn, và bạn chỉ được ra file chính thức." }],
  ["own", "My own startup's logo · Logo startup của tôi", { en: "My startup's logo", vi: "Logo startup của tôi" }, { en: "You own the brand and want it in the library.", vi: "Bạn sở hữu thương hiệu và muốn nó có trong thư viện." }],
  ["icon", "A new icon or drawing · Icon hoặc hình vẽ mới", { en: "A new icon or drawing", vi: "Icon hay hình vẽ mới" }, { en: "A place, a dish or an object, drawn for vnlogos under MIT.", vi: "Một địa danh, món ăn hay đồ vật, vẽ riêng cho vnlogos theo MIT." }],
]
const KIND_OPT = Object.fromEntries(KINDS.map(([k, opt]) => [k, opt])) as Record<Kind, string>

// i18n
const UI = {
  en: {
    kindShort: { brand: "Logo", own: "Startup", icon: "Icon" },
    ph: { brand: "Phúc Long, MoMo, Vietjet…", own: "Your startup's name", icon: "Cầu Rồng Đà Nẵng, bánh xèo, VietQR…" },
    srcLabel: { brand: "Link to the official logo", own: "Your website or press kit", icon: "A reference photo or link" },
    srcPh: { brand: "https://… the brand's site, app icon or press kit", own: "https://yourstartup.vn/press", icon: "https://… optional" },
    have: "Already in vnlogos:", needName: "Give it a name first.", needSrc: "Add a link to the official file or website.",
    comments1: "1 comment", comments: "{n} comments", empty: "No open requests yet. Yours can be the first.",
    error: "Couldn't load the list from GitHub right now.", errorLink: "See the requests on GitHub",
    opened: "Your request is open in a new tab. Press Create on GitHub to post it.",
  },
  vi: {
    kindShort: { brand: "Logo", own: "Startup", icon: "Icon" },
    ph: { brand: "Phúc Long, MoMo, Vietjet…", own: "Tên startup của bạn", icon: "Cầu Rồng Đà Nẵng, bánh xèo, VietQR…" },
    srcLabel: { brand: "Link tới logo chính thức", own: "Website hoặc bộ tài liệu báo chí", icon: "Ảnh hoặc link tham khảo" },
    srcPh: { brand: "https://… website, icon app hoặc press kit của thương hiệu", own: "https://startupcuaban.vn/press", icon: "https://… không bắt buộc" },
    have: "Đã có trong vnlogos:", needName: "Hãy ghi tên trước đã.", needSrc: "Thêm link tới file hoặc website chính thức.",
    comments1: "1 bình luận", comments: "{n} bình luận", empty: "Chưa có yêu cầu nào đang mở. Yêu cầu của bạn có thể là cái đầu tiên.",
    error: "Lúc này chưa tải được danh sách từ GitHub.", errorLink: "Xem các yêu cầu trên GitHub",
    opened: "Yêu cầu đã mở ở tab mới. Bấm Create trên GitHub để đăng.",
  },
} satisfies Record<Duo, unknown>

const repo = REPO.split("github.com/")[1]
export const listUrl = `${REPO}/issues?q=${encodeURIComponent("is:issue is:open label:request")}`

// ---------- Form ----------
export function RequestForm() {
  const lang = useLang()
  const t = tFor(lang)
  const ui = t(UI.en, UI.vi)
  const [kind, setKind] = useState<Kind>("brand")
  const [name, setName] = useState("")
  const [source, setSource] = useState("")
  const [use, setUse] = useState("")
  const [err, setErr] = useState<{ msg: string; field: "name" | "source" } | null>(null)
  const [ok, setOk] = useState("")
  const nameRef = useRef<HTMLInputElement>(null)
  const sourceRef = useRef<HTMLInputElement>(null)
  const needSource = kind !== "icon"

  // ?name= and ?kind= fill the form, so "Request it" links elsewhere carry the search.
  useEffect(() => {
    const p = new URLSearchParams(location.search)
    const k = p.get("kind")
    if (k && k in ui.ph) setKind(k as Kind)
    const n = p.get("name")
    if (n) setName(n.slice(0, 80))
  }, [])

  // Is it already in the library? Up to four matches, as links.
  const q = name.trim()
  const hits: Item[] = q.length >= 2 && kind !== "own" ? search(q).slice(0, 4) : []

  function submit(e: FormEvent) {
    e.preventDefault()
    const n = name.trim(), s = source.trim()
    if (!n) { setErr({ msg: ui.needName, field: "name" }); nameRef.current?.focus(); return }
    if (needSource && !s) { setErr({ msg: ui.needSrc, field: "source" }); sourceRef.current?.focus(); return }
    setErr(null)
    const qs = new URLSearchParams({ template: "request.yml", title: `[Request] ${n}`, kind: KIND_OPT[kind], name: n })
    if (s) qs.set("source", s)
    if (use.trim()) qs.set("use", use.trim())
    const href = `https://github.com/${repo}/issues/new?${qs}`
    const w = window.open(href, "_blank")
    if (w) { w.opener = null; setOk(ui.opened) }
    else location.href = href
  }

  const invalid = (f: "name" | "source") => (err?.field === f ? { "aria-invalid": true, "aria-describedby": "rq-err" } : {})

  return (
    <form id="rq-form" noValidate onSubmit={submit} className="grid gap-5">
      <fieldset className="grid gap-2.5">
        <legend id="rq-kind-legend" className="mb-2.5 text-sm font-semibold">{t("What do you need?", "Bạn cần gì?")}</legend>
        <RadioGroup name="kind" value={kind} onValueChange={(v) => setKind(v as Kind)} aria-labelledby="rq-kind-legend" className="grid gap-2 sm:grid-cols-3">
          {KINDS.map(([k, , label, hint]) => (
            <Label key={k} htmlFor={`rq-kind-${k}`}
              className="relative flex cursor-pointer items-start gap-3 rounded-xl border bg-card p-3.5 font-normal transition-colors hover:border-muted-foreground has-[[data-state=checked]]:border-gold has-[[data-state=checked]]:bg-gold/8 has-[[data-state=checked]]:ring-1 has-[[data-state=checked]]:ring-gold has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-gold/30">
              <RadioGroupItem id={`rq-kind-${k}`} value={k} className="mt-0.5 data-[state=checked]:border-gold data-[state=checked]:bg-gold" />
              <span className="grid gap-1">
                <b className="text-sm font-semibold">{t(label.en, label.vi)}</b>
                <small className="text-[12.5px] leading-snug text-muted-foreground">{t(hint.en, hint.vi)}</small>
              </span>
            </Label>
          ))}
        </RadioGroup>
      </fieldset>

      <div className="grid gap-2">
        <Label htmlFor="rq-name">{t("Name", "Tên")}</Label>
        <Input ref={nameRef} id="rq-name" name="name" required autoComplete="off" spellCheck={false} placeholder={ui.ph[kind]} className="h-10"
          value={name} onChange={(e) => { setName(e.target.value); setErr(null) }} {...invalid("name")} />
        {hits.length > 0 && (
          <p id="rq-have" className="flex flex-wrap items-center gap-1.5 text-[13px] text-muted-foreground">
            {ui.have}
            {hits.map((it) => (
              <Badge key={it.key} variant="outline" asChild className="h-6 hover:border-gold hover:text-foreground">
                <SiteLink to={it.url}>{it.name}</SiteLink>
              </Badge>
            ))}
          </p>
        )}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="rq-source" data-rq-src>{ui.srcLabel[kind]}</Label>
        <Input ref={sourceRef} id="rq-source" name="source" type="url" inputMode="url" autoComplete="off" spellCheck={false} placeholder={ui.srcPh[kind]} className="h-10"
          required={needSource} value={source} onChange={(e) => { setSource(e.target.value); setErr(null) }} {...invalid("source")} />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="rq-use">{t("What is it for?", "Dùng vào việc gì?")} <i className="font-normal text-muted-foreground not-italic text-[12.5px]">{t("optional", "không bắt buộc")}</i></Label>
        <Textarea id="rq-use" name="use" rows={3} value={use} onChange={(e) => setUse(e.target.value)}
          placeholder={t("The app or screen, and the size or style you need", "App hay màn hình nào, kích thước hoặc kiểu bạn cần")} />
      </div>

      <p id="rq-err" role="alert" className={cn("text-sm font-medium text-destructive", !err && "hidden")}>{err?.msg}</p>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <Button type="submit" size="lg" className="h-10"><GitHubIcon className="size-4" />{t("Continue on GitHub", "Tiếp tục trên GitHub")}</Button>
        <span className="max-w-sm text-[13px] text-muted-foreground">{t("Opens a pre-filled issue in a new tab. Nothing is posted until you press Create there.", "Mở một issue đã điền sẵn trong tab mới. Chưa có gì được đăng cho tới khi bạn bấm Create ở đó.")}</span>
      </div>
      <p id="rq-ok" role="status" className={cn(ok && "rounded-lg border border-gold/40 bg-gold/8 px-3.5 py-2.5 text-sm")}>{ok}</p>
    </form>
  )
}

// ---------- Board ----------
type Issue = {
  title: string; body: string; html_url: string; state: string; state_reason: string | null
  labels: { name: string }[]; reactions: { "+1": number }; comments: number
  created_at: string; closed_at: string | null; pull_request: boolean
}

// A request is an issue labelled request or add-logo, or titled [Request] / [Add] (labels are
// only applied when they exist in the repo).
const isRequest = (i: Issue) => !i.pull_request && (i.labels.some((l) => ["request", "add-logo"].includes(l.name)) || /^\[(request|add)\]/i.test(i.title))
const kindOf = (i: Issue): Kind => (/startup/i.test(i.body || "") ? "own" : /icon or drawing|hình vẽ mới/i.test(i.body || "") ? "icon" : "brand")
const titleOf = (i: Issue) => i.title.replace(/^\[(request|add)\]\s*/i, "") || i.title
// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- the GitHub API omits reactions on some issues
const votes = (i: Issue) => i.reactions?.["+1"] || 0

function agoFor(lang: Lang) {
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto" })
  return (d: string) => {
    const s = (new Date(d).getTime() - Date.now()) / 1000
    for (const [u, n] of [["year", 31536e3], ["month", 2592e3], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]] as const)
      if (Math.abs(s) >= n) return rtf.format(Math.round(s / n), u)
    return rtf.format(0, "minute")
  }
}

// Cached for 10 minutes: the API allows 60 unauthenticated calls an hour.
const KEY = "vn-requests", TTL = 6e5
type State = { at: "loading" } | { at: "error" } | { at: "done"; issues: Issue[] }

function useIssues(): State {
  const [found, setState] = useState<State>({ at: "loading" })
  useEffect(() => {
    let cached: { at: number; issues: Issue[] } | null = null
    try { cached = JSON.parse(sessionStorage.getItem(KEY) || "null") } catch { /* none */ }
    if (cached && Date.now() - cached.at < TTL) { setState({ at: "done", issues: cached.issues }); return }
    let live = true
    fetch(`https://api.github.com/repos/${repo}/issues?state=all&per_page=100&sort=updated`, { headers: { accept: "application/vnd.github+json" } })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((all: any[]) => {
        const issues: Issue[] = all.map(({ title, body, html_url, state, state_reason, labels, reactions, comments, created_at, closed_at, pull_request }) =>
          ({ title, body: (body || "").slice(0, 400), html_url, state, state_reason, labels: labels.map((l: { name: string }) => ({ name: l.name })), reactions: { "+1": reactions?.["+1"] || 0 }, comments, created_at, closed_at, pull_request: !!pull_request }))
        try { sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), issues })) } catch { /* none */ }
        if (live) setState({ at: "done", issues })
      })
      .catch(() => { if (live) setState(cached ? { at: "done", issues: cached.issues } : { at: "error" }) })
    return () => { live = false }
  }, [])
  return found
}

export function RequestBoard() {
  const lang = useLang()
  const t = tFor(lang)
  const ui = t(UI.en, UI.vi)
  const state = useIssues()
  const ago = agoFor(lang)

  const reqs = state.at === "done" ? state.issues.filter(isRequest) : []
  const open = reqs.filter((i) => i.state === "open")
    .sort((a, b) => votes(b) - votes(a) || new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
  const done = reqs.filter((i) => i.state === "closed" && i.state_reason === "completed")
    .sort((a, b) => new Date(b.closed_at!).getTime() - new Date(a.closed_at!).getTime()).slice(0, 5)

  return (
    <aside aria-labelledby="h-open" className="lg:sticky lg:top-20">
      <Card className="gap-0 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="h-open" className="text-lg font-semibold tracking-tight">{t("Open requests", "Yêu cầu đang mở")}</h2>
          <a href={listUrl} className="inline-flex items-center gap-1 text-[13px] text-muted-foreground transition-colors hover:text-foreground">
            {t("All on GitHub", "Xem trên GitHub")} <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
          </a>
        </div>
        <p className="mt-1.5 mb-4 flex items-center gap-2 text-[13px] text-muted-foreground">
          <ThumbsUpIcon className="size-3.5 shrink-0 text-gold" aria-hidden="true" />
          {t("Most 👍 first. Need one of these too? Add a 👍 to it on GitHub.", "Nhiều 👍 nhất ở trên. Bạn cũng cần? Thả 👍 cho nó trên GitHub.")}
        </p>

        <ol id="rq-list" aria-busy={state.at === "loading" || undefined} className="grid gap-2">
          {state.at === "loading" && Array.from({ length: 4 }, (_, i) => (
            <li key={i} className="flex items-center gap-3 rounded-lg border p-2.5">
              <Skeleton className="size-11 rounded-md" />
              <div className="grid flex-1 gap-1.5"><Skeleton className="h-3.5 w-2/3" /><Skeleton className="h-3 w-1/3" /></div>
            </li>
          ))}
          {state.at === "error" && (
            <li className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
              {ui.error} <a className="text-foreground underline underline-offset-3" href={`${REPO}/issues?q=is%3Aissue+is%3Aopen+label%3Arequest`}>{ui.errorLink}</a>
            </li>
          )}
          {state.at === "done" && !open.length && <li className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">{ui.empty}</li>}
          {open.slice(0, 12).map((i) => {
            const v = votes(i), c = i.comments
            const meta = [ui.kindShort[kindOf(i)], ago(i.created_at), c ? (c === 1 ? ui.comments1 : ui.comments.replace("{n}", String(c))) : ""].filter(Boolean).join(" · ")
            return (
              <li key={i.html_url}>
                <a href={i.html_url} className="group flex items-center gap-3 rounded-lg border p-2.5 transition-colors hover:border-muted-foreground hover:bg-muted/50">
                  <span className={cn("grid size-11 shrink-0 place-items-center content-center rounded-md border text-muted-foreground", v && "rq-votes-on")}>
                    <b className="font-mono text-sm leading-none font-semibold">{v}</b><small className="text-[11px] leading-none">👍</small>
                  </span>
                  <span className="grid min-w-0 gap-0.5">
                    <b className="truncate text-sm font-medium group-hover:text-foreground">{titleOf(i)}</b>
                    <small className="truncate text-xs text-muted-foreground">{meta}</small>
                  </span>
                </a>
              </li>
            )
          })}
        </ol>

        {done.length > 0 && (
          <div id="rq-shipped" className="mt-5 border-t pt-4">
            <h3 className="mb-2 text-sm font-semibold">{t("Recently made", "Mới làm xong")}</h3>
            <ul className="grid gap-1.5">
              {done.map((i) => (
                <li key={i.html_url} className="flex items-baseline justify-between gap-3 text-sm">
                  <a href={i.html_url} className="truncate hover:underline">{titleOf(i)}</a>
                  <small className="shrink-0 text-xs text-muted-foreground">{ago(i.closed_at!)}</small>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Card>
    </aside>
  )
}
