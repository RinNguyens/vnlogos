// The sponsor's manage page, on /sponsor/done/ once the card is filled in: where the card stands,
// its views and clicks, renewing it, the Di sản packs that come with it, a badge for their own site,
// and taking it down. Everything hangs on the order's code and token. Server: worker/sponsor.js.
import { BarChart3Icon, CheckIcon, CopyIcon, DownloadIcon, LoaderIcon, PencilIcon, PowerIcon, RefreshCwIcon, ShieldCheckIcon } from "lucide-react"
import { useEffect, useState } from "react"
import { SponsorTile } from "@/components/site/sponsor-card"
import { KeepLink } from "@/components/site/sponsor-keep-link"
import { SiteLink } from "@/components/site/site-link"
import { EDITIONS, batchName, coverSrc } from "@/content/heritage"
import { SPONSOR, promoDate } from "@/content/sponsor"
import { copyText } from "@/lib/actions"
import { useLang, useT } from "@/lib/i18n"
import { ApiError, orderStatus, packUrl, pickPack, renewCard, takeDown, type Renewal, type Stats, type Status } from "@/lib/sponsor-api"
import { cn } from "@/lib/utils"

type Key = { code: string; token: string }
const vnd = (n: number) => `${n.toLocaleString("vi-VN")} ₫`
const num = (n: number) => n.toLocaleString("vi-VN")
const todayVn = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Ho_Chi_Minh" })
const daysBetween = (a: string, b: string) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 864e5)

export function SponsorDashboard({ st, k, onEdit, reload }: { st: Status; k: Key; onEdit: () => void; reload: () => void }) {
  const t = useT()
  const vi = useLang() === "vi"
  const card = st.sponsor!
  const day = todayVn()
  const ended = card.status === "live" && card.to < day
  const left = card.status === "live" && !ended ? daysBetween(day, card.to) + 1 : 0

  const state =
    card.status === "off" ? t("Taken down", "Đã gỡ")
    : card.status === "waiting" ? t("Logo being redrawn", "Đang vẽ lại logo")
    : ended ? t("Ended", "Đã hết hạn")
    : t("Live", "Đang chạy")
  const line =
    card.status === "off" ? t("This card is no longer on the site.", "Thẻ này không còn hiện trên site.")
    : card.status === "waiting" ? t(`Once the redrawn logo is in the library, pick it in "Edit the card": your ${st.days} days start then.`, `Khi logo vẽ lại có trong thư viện, chọn nó ở "Sửa thẻ": ${st.days} ngày của bạn bắt đầu từ lúc đó.`)
    : ended ? t(`It ran from ${promoDate(card.from, false)} to ${promoDate(card.to, false)}. Renew it to bring it back, while a slot is free.`, `Thẻ đã chạy từ ${promoDate(card.from, true)} đến ${promoDate(card.to, true)}. Gia hạn để thẻ quay lại, khi còn chỗ trống.`)
    : t(`${left} ${left === 1 ? "day" : "days"} left: from ${promoDate(card.from, false)} to ${promoDate(card.to, false)}.`, `Còn ${left} ngày: từ ${promoDate(card.from, true)} đến hết ${promoDate(card.to, true)}.`)

  return (
    <div className="mt-8 grid gap-10">
      <section className="grid items-start gap-6 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-8">
        <div className="w-[160px]"><SponsorTile s={card} preview /></div>
        <div className="max-w-[40em]">
          <p className="flex flex-wrap items-center gap-2.5">
            <span className={cn("inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 font-mono text-[11px] font-semibold tracking-wider uppercase ring-1 ring-inset",
              card.status === "live" && !ended ? "bg-gold/10 text-gold ring-gold/40" : "bg-muted text-muted-foreground ring-border")}>
              {card.status === "live" && !ended && <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />}
              {state}
            </span>
            <b className="text-lg font-semibold">{card.name}</b>
          </p>
          <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{line}</p>
          {card.upload && card.status === "live" && (
            <p className="mt-1.5 text-[13px] text-muted-foreground">{t("Your new logo is with vnlogos for the redraw; the card keeps the old one until then.", "Logo mới của bạn đang được vẽ lại; thẻ giữ logo cũ cho tới lúc đó.")}</p>
          )}
          {!!st.renewed && <p className="mt-1.5 font-mono text-[11.5px] text-muted-foreground">{t(`Renewed ${st.renewed}×`, `Đã gia hạn ${st.renewed} lần`)}</p>}
          {card.status !== "off" && (
            <button type="button" onClick={onEdit} className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-[13px] font-medium transition-colors hover:border-gold">
              <PencilIcon className="size-3.5" aria-hidden="true" />{t("Edit the card", "Sửa thẻ")}
            </button>
          )}
        </div>
      </section>

      {st.stats && card.status !== "waiting" && <StatsPanel stats={st.stats} />}
      {card.status === "live" && <RenewPanel k={k} st={st} ended={ended} reload={reload} />}
      {st.packs && <PacksPanel k={k} st={st} off={card.status === "off"} reload={reload} />}
      {card.status !== "off" && <BadgePanel />}
      <KeepLink code={k.code} token={k.token} className="max-w-[40em]" />
      {card.status !== "off" && <OffPanel k={k} reload={reload} />}
      <p className="text-[13px] text-muted-foreground">
        {vi ? "Cần giúp gì? " : "Need a hand? "}
        <SiteLink to="sponsor/" className="underline underline-offset-2">{t("Sponsor page", "Trang tài trợ")}</SiteLink>
      </p>
    </div>
  )
}

function Panel({ title, icon: Icon, children, aside }: { title: string; icon: React.ComponentType<{ className?: string }>; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section className="rounded-2xl border bg-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-[15px] font-semibold"><Icon className="size-4 text-gold" />{title}</h2>
        {aside}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  )
}

// ---------- Views and clicks ----------

function StatsPanel({ stats }: { stats: Stats }) {
  const t = useT()
  const vi = useLang() === "vi"
  const month = stats.days.reduce((a, d) => ({ views: a.views + d.views, clicks: a.clicks + d.clicks }), { views: 0, clicks: 0 })
  const rate = month.views ? (month.clicks / month.views) * 100 : 0
  const top = Math.max(1, ...stats.days.map((d) => d.views))
  const tiles: [string, string][] = [
    [t("Views, 30 days", "Lượt xem, 30 ngày"), num(month.views)],
    [t("Clicks, 30 days", "Lượt bấm, 30 ngày"), num(month.clicks)],
    [t("Click rate", "Tỉ lệ bấm"), `${rate.toLocaleString(vi ? "vi-VN" : "en-GB", { maximumFractionDigits: 1 })}%`],
    [t("All time: views / clicks", "Từ đầu: xem / bấm"), `${num(stats.views)} / ${num(stats.clicks)}`],
  ]
  return (
    <Panel title={t("Views and clicks", "Lượt xem và lượt bấm")} icon={BarChart3Icon}
      aside={<span className="font-mono text-[11px] text-muted-foreground">{t("Counted without cookies · updated live", "Đếm không cookie · cập nhật liên tục")}</span>}>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {tiles.map(([k, v]) => (
          <div key={k} className="rounded-xl border bg-background p-3">
            <dt className="text-[12px] text-muted-foreground">{k}</dt>
            <dd className="mt-1 text-[22px] leading-none font-semibold tracking-tight tabular-nums">{v}</dd>
          </div>
        ))}
      </dl>
      <figure className="mt-5">
        <div role="img" aria-label={t(`Views per day over the last 30 days, ${num(month.views)} in all`, `Lượt xem mỗi ngày trong 30 ngày qua, tổng ${num(month.views)}`)}
          className="flex h-28 items-end gap-[3px] border-b">
          {stats.days.map((d) => (
            <span key={d.d} title={t(`${promoDate(d.d, false)}: ${d.views} views, ${d.clicks} clicks`, `${promoDate(d.d, true)}: ${d.views} lượt xem, ${d.clicks} lượt bấm`)}
              className="relative flex-1 rounded-t-[3px] bg-gold/30 transition-colors hover:bg-gold/60" style={{ height: `${Math.max(d.views ? 4 : 1, (d.views / top) * 100)}%` }}>
              {d.clicks > 0 && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 rounded-t-[3px] bg-gold" style={{ height: `${Math.min(100, (d.clicks / Math.max(1, d.views)) * 100)}%`, minHeight: 3 }} />}
            </span>
          ))}
        </div>
        <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
          <span>{promoDate(stats.days[0].d, vi)}</span>
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1.5"><span aria-hidden="true" className="size-2 rounded-sm bg-gold/30" />{t("views", "lượt xem")}</span>
            <span className="flex items-center gap-1.5"><span aria-hidden="true" className="size-2 rounded-sm bg-gold" />{t("share clicked", "phần được bấm")}</span>
          </span>
          <span>{t("today", "hôm nay")}</span>
        </figcaption>
      </figure>
      <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">
        {t("A view is your card at least half on screen, once per page; a click is someone opening your link. Your link carries utm_source=vnlogos, so your own analytics see these visits too.",
          "Một lượt xem là khi thẻ hiện ít nhất một nửa trên màn hình, một lần mỗi trang; một lượt bấm là khi có người mở link của bạn. Link có kèm utm_source=vnlogos, nên công cụ thống kê của bạn cũng thấy các lượt này.")}
      </p>
    </Panel>
  )
}

// ---------- Renewing ----------

function RenewPanel({ k, st, ended, reload }: { k: Key; st: Status; ended: boolean; reload: () => void }) {
  const t = useT()
  const vi = useLang() === "vi"
  const [order, setOrder] = useState<Renewal | null>(st.renewal ?? null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const { card } = SPONSOR

  // While the QR is up, ask every 4 seconds whether the money came in; once it has, read the card again.
  useEffect(() => {
    if (!order) return
    const id = setInterval(async () => {
      const s = await orderStatus(order.code, k.token).catch(() => null)
      if (s?.status === "paid") { clearInterval(id); setOrder(null); reload() }
    }, 4000)
    return () => clearInterval(id)
  }, [order, k.token, reload])

  async function start() {
    setBusy(true)
    setError("")
    try {
      setOrder(await renewCard(k.code, k.token))
    } catch (e) {
      const c = e instanceof ApiError ? e.code : "server"
      const msg: Record<string, string> = {
        full: t("All slots are taken right now. Try again when one frees up.", "Hiện đã hết chỗ. Thử lại khi có chỗ trống."),
        ahead: t("Your card is already paid for a year ahead.", "Thẻ đã được trả trước một năm."),
        waiting: t("Renew once your card is up.", "Gia hạn được khi thẻ đã lên."),
      }
      setError(msg[c] ?? t("Something went wrong. Try again in a minute.", "Có lỗi. Thử lại sau một phút."))
    } finally {
      setBusy(false)
    }
  }

  const next = ended ? todayVn() : st.sponsor!.to
  return (
    <Panel title={t("Renew", "Gia hạn")} icon={RefreshCwIcon}>
      {order ? (
        <div className="grid items-start gap-5 sm:grid-cols-[200px_minmax(0,1fr)]">
          <img src={order.qr} width={200} height={200} alt={t(`VietQR code to pay ${vnd(order.amount)}, note ${order.content}`, `Mã VietQR chuyển ${vnd(order.amount)}, nội dung ${order.content}`)} className="w-[200px] rounded-xl border bg-white" />
          <div className="grid gap-2 text-[14px]">
            <p>{t(<>Scan with any Vietnamese bank app: <b>{vnd(order.amount)}</b>, note <code className="font-mono font-semibold">{order.content}</code>.</>, <>Quét bằng app ngân hàng nào cũng được: <b>{vnd(order.amount)}</b>, nội dung <code className="font-mono font-semibold">{order.content}</code>.</>)}</p>
            <p className="text-muted-foreground">{t(`${order.days} days go on the end of your card. Rin confirms the transfer by hand, usually within a few hours; this page updates by itself.`, `${order.days} ngày được cộng nối tiếp vào thẻ. Rin xác nhận khoản chuyển bằng tay, thường trong vài giờ; trang tự cập nhật.`)}</p>
            <p className="flex items-center gap-2 font-mono text-[12px] text-muted-foreground"><LoaderIcon className="size-3.5 animate-spin" aria-hidden="true" />{t("Waiting for Rin to confirm the transfer…", "Đang chờ Rin xác nhận khoản chuyển…")}</p>
            <p className="font-mono text-[11.5px] text-muted-foreground">{order.bank.name} · {order.bank.account} · {order.bank.holder}</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-[34em] text-[14px] leading-relaxed text-muted-foreground">
            {ended
              ? t(`Bring the card back for ${card.days} days from today, with the same logo and link. Nothing to fill in again.`, `Đưa thẻ quay lại ${card.days} ngày tính từ hôm nay, giữ nguyên logo và link. Không phải điền lại gì.`)
              : t(`Add ${card.days} days after ${promoDate(next, false)}, before it ends: your place is kept, nothing to fill in again.`, `Cộng thêm ${card.days} ngày nối sau ${promoDate(next, true)}, trước khi thẻ hết hạn: giữ nguyên chỗ, không phải điền lại gì.`)}
          </p>
          <button type="button" disabled={busy} onClick={start}
            className="flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-60">
            {busy ? <LoaderIcon className="size-4 animate-spin" aria-hidden="true" /> : <RefreshCwIcon className="size-4" aria-hidden="true" />}
            {vi ? `Gia hạn ${card.days} ngày · ${vnd(card.vnd)}` : `Renew ${card.days} days · ${vnd(card.vnd)}`}
          </button>
        </div>
      )}
      {error && <p role="alert" className="mt-3 rounded-lg border border-destructive/40 bg-destructive/5 px-3 py-2 text-[13.5px]">{error}</p>}
    </Panel>
  )
}

// ---------- Di sản packs ----------

function PacksPanel({ k, st, off, reload }: { k: Key; st: Status; off: boolean; reload: () => void }) {
  const t = useT()
  const lang = useLang()
  const vi = lang === "vi"
  const packs = st.packs!
  const picked = new Set(packs.picked.map((p) => p.id))
  const room = packs.limit - packs.picked.length
  const [asking, setAsking] = useState("")
  const [busy, setBusy] = useState("")
  const [error, setError] = useState("")

  async function choose(id: string) {
    setBusy(id)
    setError("")
    try {
      await pickPack(k.code, k.token, id)
      setAsking("")
      reload()
    } catch (e) {
      const c = e instanceof ApiError ? e.code : "server"
      setError(c === "packs-full" ? t(`You have picked all ${packs.limit} packs.`, `Bạn đã chọn đủ ${packs.limit} bộ.`) : t("Something went wrong. Try again in a minute.", "Có lỗi. Thử lại sau một phút."))
    } finally {
      setBusy("")
    }
  }

  const list = room > 0 && !off ? EDITIONS : EDITIONS.filter((e) => picked.has(e.id))
  return (
    <Panel title={t("Di sản packs with your card", "Bộ Di sản đi kèm thẻ")} icon={DownloadIcon}
      aside={<span className="font-mono text-[11px] text-muted-foreground">{t(`${packs.picked.length} of ${packs.limit} picked`, `Đã chọn ${packs.picked.length}/${packs.limit} bộ`)}</span>}>
      <p className="max-w-[39em] text-[14px] leading-relaxed text-muted-foreground">
        {t(<>Pick any {packs.limit} provinces of <SiteLink to="heritage/" className="underline underline-offset-2">vnlogos Di sản</SiteLink>: illustrations and seals drawn by hand, SVG, PNG and React, under the Personal licence. A pick is final; the zip stays here to download again.</>,
          <>Chọn {packs.limit} tỉnh bất kỳ của <SiteLink to="heritage/" className="underline underline-offset-2">vnlogos Di sản</SiteLink>: minh hoạ và con dấu vẽ tay, có SVG, PNG và React, theo giấy phép Cá nhân. Đã chọn thì không đổi được; file zip luôn ở đây để tải lại.</>)}
      </p>
      {error && <p role="alert" className="mt-3 rounded-lg border border-destructive/40 bg-destructive/5 px-3 py-2 text-[13.5px]">{error}</p>}
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {list.map((e) => {
          const mine = picked.has(e.id)
          return (
            <li key={e.id} className={cn("overflow-hidden rounded-xl border bg-background", mine && "border-gold/60")}>
              <img src={coverSrc(e)} alt="" width={240} height={160} loading="lazy" className="block aspect-[3/2] w-full object-cover object-top" />
              <div className="grid gap-2 p-3">
                <span className="grid">
                  <b className="truncate text-[13.5px] font-semibold">{e.name}</b>
                  <span className="font-mono text-[11px] text-muted-foreground">{batchName(lang, e)} · {e.icons.length} icon · {e.seals.length} {vi ? "dấu" : "seals"}</span>
                </span>
                {mine ? (
                  <a href={packUrl(k.code, k.token, e.id)} download className="flex h-8 items-center justify-center gap-1.5 rounded-lg bg-gold/15 text-[12.5px] font-medium text-gold transition-colors hover:bg-gold/25">
                    <DownloadIcon className="size-3.5" aria-hidden="true" />{t("Download .zip", "Tải .zip")}
                  </a>
                ) : asking === e.id ? (
                  <span className="grid grid-cols-2 gap-1.5">
                    <button type="button" disabled={!!busy} onClick={() => choose(e.id)} className="flex h-8 items-center justify-center gap-1 rounded-lg bg-primary text-[12.5px] font-medium text-primary-foreground disabled:opacity-60">
                      {busy === e.id ? <LoaderIcon className="size-3.5 animate-spin" aria-hidden="true" /> : <CheckIcon className="size-3.5" aria-hidden="true" />}{t("Sure", "Chắc chắn")}
                    </button>
                    <button type="button" onClick={() => setAsking("")} className="h-8 rounded-lg border text-[12.5px]">{t("Back", "Thôi")}</button>
                  </span>
                ) : (
                  <button type="button" onClick={() => setAsking(e.id)} className="h-8 rounded-lg border text-[12.5px] font-medium transition-colors hover:border-gold">
                    {t("Pick this pack", "Chọn bộ này")}
                  </button>
                )}
              </div>
            </li>
          )
        })}
      </ul>
      {room > 0 && asking && <p className="mt-3 text-[12.5px] text-muted-foreground">{t(`You can't swap a pack once picked. ${room} ${room === 1 ? "pick" : "picks"} left.`, `Chọn rồi thì không đổi được. Còn ${room} lượt chọn.`)}</p>}
    </Panel>
  )
}

// ---------- Badge ----------

function BadgePanel() {
  const t = useT()
  const [vi, setVi] = useState(useLang() === "vi")
  const src = `https://vnlogos.com/sponsor/${vi ? "badge-vi" : "badge"}.svg`
  const alt = vi ? "Nhà tài trợ vnlogos" : "Sponsor of vnlogos"
  const page = `https://vnlogos.com/${vi ? "vi/" : ""}sponsor/`
  const html = `<a href="${page}"><img src="${src}" alt="${alt}" width="156" height="28"></a>`
  const md = `[![${alt}](${src})](${page})`
  return (
    <Panel title={t("Sponsor badge", "Huy hiệu nhà tài trợ")} icon={ShieldCheckIcon}
      aside={
        <span role="tablist" className="inline-flex rounded-lg border p-0.5 text-[12px]">
          {([[true, "Tiếng Việt"], [false, "English"]] as const).map(([v, label]) => (
            <button key={label} type="button" role="tab" aria-selected={vi === v} onClick={() => setVi(v)}
              className={cn("rounded-md px-2.5 py-1 transition-colors", vi === v ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground")}>{label}</button>
          ))}
        </span>
      }>
      <div className="grid items-start gap-5 md:grid-cols-[200px_minmax(0,1fr)]">
        <div className="grid gap-3">
          <img src={`/sponsor/${vi ? "badge-vi" : "badge"}.svg`} alt={alt} width={156} height={28} />
          <p className="text-[12.5px] leading-relaxed text-muted-foreground">{t("For your site's footer or your README. It links to the sponsor page.", "Cho chân trang web hoặc README của bạn. Bấm vào dẫn tới trang tài trợ.")}</p>
        </div>
        <div className="grid gap-3">
          <Snippet label="HTML" text={html} />
          <Snippet label="Markdown" text={md} />
        </div>
      </div>
    </Panel>
  )
}

function Snippet({ label, text }: { label: string; text: string }) {
  const t = useT()
  const [done, setDone] = useState(false)
  async function copy() {
    if (!(await copyText(text, t("Copied", "Đã chép"), t("Couldn't copy. Select the code instead.", "Không chép được. Hãy bôi đen để chép.")))) return
    setDone(true)
    setTimeout(() => setDone(false), 1600)
  }
  return (
    <div className="grid gap-1.5">
      <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">{label}</span>
      <div className="flex min-w-0 items-center gap-2">
        <input readOnly value={text} onFocus={(e) => e.currentTarget.select()} aria-label={label}
          className="h-9 min-w-0 flex-1 rounded-lg border bg-muted/40 px-2.5 font-mono text-[12px] text-muted-foreground outline-none focus-visible:border-gold" />
        <button type="button" onClick={copy} className="flex h-9 shrink-0 items-center gap-1.5 rounded-lg border px-3 text-[13px] font-medium transition-colors hover:border-gold">
          {done ? <CheckIcon className="size-4 text-gold" aria-hidden="true" /> : <CopyIcon className="size-4" aria-hidden="true" />}
          {done ? t("Copied", "Đã chép") : t("Copy", "Chép")}
        </button>
      </div>
    </div>
  )
}

// ---------- Taking it down ----------

function OffPanel({ k, reload }: { k: Key; reload: () => void }) {
  const t = useT()
  const [asking, setAsking] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  async function off() {
    setBusy(true)
    setError("")
    try {
      await takeDown(k.code, k.token)
      reload()
    } catch {
      setError(t("Something went wrong. Try again in a minute.", "Có lỗi. Thử lại sau một phút."))
      setBusy(false)
    }
  }
  return (
    <section className="flex max-w-[40em] flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed p-4">
      <p className="text-[13px] leading-relaxed text-muted-foreground">
        <b className="block text-[13.5px] font-semibold text-foreground">{t("Take the card down", "Gỡ thẻ")}</b>
        {t("It leaves every page within a minute and its slot frees up. Days left are not refunded, and it can't be turned back on.", "Thẻ biến khỏi mọi trang trong vòng một phút và nhường chỗ. Số ngày còn lại không được hoàn tiền, và không bật lại được.")}
      </p>
      {asking ? (
        <span className="flex gap-2">
          <button type="button" disabled={busy} onClick={off} className="flex h-9 items-center gap-1.5 rounded-lg bg-vermilion-deep px-3 text-[13px] font-medium text-white disabled:opacity-60">
            {busy ? <LoaderIcon className="size-3.5 animate-spin" aria-hidden="true" /> : <PowerIcon className="size-3.5" aria-hidden="true" />}{t("Take it down", "Gỡ thẻ")}
          </button>
          <button type="button" onClick={() => setAsking(false)} className="h-9 rounded-lg border px-3 text-[13px]">{t("Keep it", "Giữ lại")}</button>
        </span>
      ) : (
        <button type="button" onClick={() => setAsking(true)} className="flex h-9 items-center gap-1.5 rounded-lg border px-3 text-[13px] font-medium transition-colors hover:border-destructive">
          <PowerIcon className="size-3.5" aria-hidden="true" />{t("Take down…", "Gỡ thẻ…")}
        </button>
      )}
      {error && <p role="alert" className="w-full text-[13px] text-destructive">{error}</p>}
    </section>
  )
}

