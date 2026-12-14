// Section anchors were Vietnamese until Dec 2026 (/sponsor/#the-tai-tro, /heritage/#tinh); now they
// are English like the paths. The server can't see a #, so an old link is fixed here: the address
// gets the new anchor and the page scrolls to it. worker/index.js (movedPage) moves the old paths.
const OLD: Record<string, string> = {
  "ai-thay": "audience", "bo-skill": "the-set", "cach-lam": "how-it-works", "cai-dat": "install", "chuyen-dong": "motion",
  "con-dau": "seals", "dang-tai-tro": "sponsors-now", dat: "order", "di-san": "heritage", "dung-tet-viet": "why-vietnamese",
  "hai-loai-the": "card-types", hinh: "icons", "hoi-dap": "faq", khong: "what-it-isnt", "khong-nhan": "not-taken",
  "line-icon": "line-icons", "mien-phi": "free-help", mua: "buy", nhan: "claim", "nhan-gi": "what-you-get", "noi-quy": "rules",
  "quy-trinh": "process", "the-tai-tro": "card", tinh: "provinces", "ung-ho": "support", "uu-dai": "offer",
}

/** The English anchor for an old one, or null. "goi" was Packs on Di sản and Packages on Đặt vẽ. */
export function newAnchor(pathname: string, hash: string): string | null {
  const old = hash.replace(/^#/, "")
  if (old === "goi") return /\/commission\//.test(pathname) ? "packages" : "packs"
  return OLD[old] ?? null
}

export function fixOldAnchor() {
  const next = newAnchor(location.pathname, location.hash)
  if (!next) return
  history.replaceState(history.state, "", location.pathname + location.search + "#" + next)
  requestAnimationFrame(() => document.getElementById(next)?.scrollIntoView())
}
