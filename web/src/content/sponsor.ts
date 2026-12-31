// Settings for /sponsor/ (web/src/routes/{-$lang}/sponsor.tsx): the sponsor card, the ways to give,
// and the audience numbers. Change them here; the page reads nothing else.
//
// The sponsor card is paid by bank transfer (VietQR) or on Polar, which /sponsor/pay/ offers while the
// Worker has a product for it (POLAR_PRODUCT_SPONSOR, worker/polar.js). Gifts are by bank transfer only.

import offer from "./sponsor-offer.json"
import own from "./sponsors.json"
import { duo, longDate, type DictLang, type Lang } from "@/lib/i18n"

export const OFFER = offer

export type Price = { vnd: number; usd: number }

/**
 * A price in the reader's money: đồng in Vietnamese, US dollars in every other language. Both are set in
 * sponsor-offer.json and both are what is charged (VietQR takes đồng, Polar dollars), so no exchange rate.
 */
export function priceIn(lang: Lang, p: Price) {
  if (lang === "vi") return `${String(p.vnd).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} ₫`
  const n = Number.isInteger(p.usd) ? String(p.usd) : p.usd.toFixed(2)
  return lang === "fr" ? `${n.replace(".", ",")}\u00a0$` : `$${n}`
}

type Settings = {
  /** Where sponsor-card bookings go: an email address. Empty opens a pre-filled GitHub issue. */
  contact: string
  /** The paid card at the start of the logo grids and on every logo and icon page. */
  card: { vnd: number; usd: number; days: number; slots: number; packs: number }
  /**
   * The launch offer: book between `from` and `to` (inclusive, YYYY-MM-DD) and write `code` in the
   * booking, pay one card's price once, and the card stays up `months` months. null ends it.
   */
  promo: { code: string; from: string; to: string; months: number } | null
  /** GitHub user with a live Sponsors profile; empty hides it. Also uncomment .github/FUNDING.yml. */
  github: string
  /** VietQR from the bank app, under web/public/, with its size in pixels. Published as is. */
  qr: { src: string; width: number; height: number; bank: string; amounts: { vnd: number; en: string; vi: string }[] } | null
  /**
   * Numbers from /api/open.json (views, and copies and downloads against them, in percent) with the
   * days they cover, and how many countries /api/countries lists since launch. Updated by hand.
   */
  audience: { from: string; to: string; days: number; views: number; countries: number; acted: number }
  /**
   * The cards set up by hand (web/src/content/sponsors.json), shown from `from` to `to` (inclusive,
   * YYYY-MM-DD) next to the ones bought on the site. Logo under web/public/.
   */
  sponsors: Sponsor[]
  /**
   * Library ids of the sponsors whose logos the "Getting started" example adds (Docs, and the home
   * page's "Add it as a component" card), a perk of the card listed on /sponsor/: `npx vnlogos add
   * senui gamikey`. In this order; Docs shows them all, the home card the first two. Keep at least
   * one, and take an id out when its card ends.
   */
  example: string[]
}

export type Sponsor = {
  id: string
  name: string
  kind: "paid" | "kind"
  url: string
  logo: string
  /** The logo for the dark theme, when the plain one has dark lines that would vanish there. */
  logoDark?: string
  /** The card's line. Cards set up by hand may carry it in the dictionary languages too; the rest show the English. */
  tagline: { en: string; vi: string } & Partial<Record<DictLang, string>>
  from: string
  to: string
}

/** A card's line in a language: its own words there, else the English (or the Vietnamese on /vi/). */
export const taglineOf = (s: Sponsor, lang: Lang) => (lang !== "en" && lang !== "vi" && s.tagline[lang]) || s.tagline[duo(lang)] || s.tagline.en

export const SPONSOR: Settings = {
  contact: "",
  // Price, slots and the launch offer live in sponsor-offer.json, which the Worker reads too.
  card: offer.card,
  promo: offer.promo,
  github: "",
  // Techcombank, cropped from the app's "share QR" screen.
  // `amounts` are only suggestions shown beside the code: the QR itself carries no amount.
  qr: {
    src: "/sponsor/vietqr.png", width: 680, height: 1035, bank: "Techcombank",
    // i18n
    amounts: [
      { vnd: 20000, en: "an iced coffee", vi: "một ly cà phê đá" },
      { vnd: 50000, en: "a bowl of phở", vi: "một bát phở" },
      { vnd: 100000, en: "a new line icon", vi: "một line icon mới" },
    ],
  },
  audience: {
    from: "2026-11-30",
    to: "2026-12-29",
    days: 30,
    views: 24849,
    countries: 75,
    acted: 7,
  },
  // The cards set up by hand live in sponsors.json, so the Worker's README picture (/api/sponsors.svg)
  // shows them too. One entry: { "id": "acme", "name": "Acme", "kind": "paid", "url": "https://acme.dev",
  // "logo": "/sponsor/logos/acme.svg", "tagline": { "en": "…", "vi": "…" }, "from": "2026-12-01", "to": "2026-12-30" }
  sponsors: own as Sponsor[],
  example: ["senui", "gamikey"],
}

/** The launch offer if it runs on `day` (YYYY-MM-DD), else null. */
export const promoOn = (day: string) => (SPONSOR.promo && SPONSOR.promo.from <= day && day <= SPONSOR.promo.to ? SPONSOR.promo : null)

/** "2026-12-16" → "16/12/2026" in Vietnamese, "16 December 2026" in English, and each other language its own way. */
export const promoDate = (day: string, lang: boolean | Lang) => longDate(day, lang)

/** Sponsors running on `day` (YYYY-MM-DD). */
export const runningOn = (day: string) => SPONSOR.sponsors.filter((s) => s.from <= day && day <= s.to)

/**
 * What kind of product fits a sponsor card, each with one of our line icons, struck as a gold coin in
 * the "Which products" answer on /sponsor/. The home grid shows only real sponsors.
 */
export const SAMPLES: { icon: string; name: { en: string; vi: string }; line: { en: string; vi: string } }[] = [
  { icon: "khue-van-cac", name: { en: "Coding courses", vi: "Khoá học lập trình" }, line: { en: "Your course or bootcamp could sit here.", vi: "Khoá học, bootcamp của bạn có thể ở đây." } },
  { icon: "cau-long-bien", name: { en: "Hosting & cloud", vi: "Hosting & cloud" }, line: { en: "Where Vietnamese developers deploy.", vi: "Nơi dev Việt deploy sản phẩm." } },
  { icon: "gom-bat-trang", name: { en: "Developer tools", vi: "Công cụ cho dev" }, line: { en: "APIs, SDKs and tools people build with.", vi: "API, SDK và công cụ để làm sản phẩm." } },
  { icon: "dinh-dinh-bang-tu-son", name: { en: "Communities & events", vi: "Cộng đồng & sự kiện" }, line: { en: "Meetups, conferences, hackathons.", vi: "Meetup, hội thảo, hackathon." } },
  { icon: "cho-ben-thanh", name: { en: "Tech hiring", vi: "Tuyển dụng IT" }, line: { en: "Reach developers while they work.", vi: "Gặp dev đúng lúc họ đang làm việc." } },
  { icon: "chua-mot-cot", name: { en: "Fintech & payments", vi: "Fintech & thanh toán" }, line: { en: "Payment APIs developers ship with.", vi: "API thanh toán để dev tích hợp." } },
]

/** Di sản previews, served from the private R2 bucket at /art/pro/<path>.png (worker/index.js), with their names. */
export const PREVIEWS: [file: string, vi: string, en: string][] = [
  ["ha-noi/khue-van-cac", "Khuê Văn Các, Hà Nội", "Khuê Văn Các, Hà Nội"],
  ["ninh-binh/trang-an", "Tràng An, Ninh Bình", "Tràng An, Ninh Bình"],
  ["cao-bang/thac-ban-gioc", "Thác Bản Giốc, Cao Bằng", "Bản Giốc Falls, Cao Bằng"],
  ["hue/cau-truong-tien", "Cầu Trường Tiền, Huế", "Trường Tiền Bridge, Huế"],
  ["da-nang/bai-choi-hoi-an", "Bài chòi, Hội An", "Bài chòi, Hội An"],
  ["an-giang/mam-chau-doc", "Mắm Châu Đốc, An Giang", "Châu Đốc fish sauce, An Giang"],
]

export const sponsorUrl = (user: string) => `https://github.com/sponsors/${user}`
