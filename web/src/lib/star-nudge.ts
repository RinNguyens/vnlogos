// One ask for a GitHub star, after someone has used a logo: the first Copy SVG, Copy code or Download
// in this browser shows a toast with a "Star on GitHub" button, a moment after the "Copied" one. It
// opens the repo and stars nothing itself. Asked once per browser: the vn-star-asked key in local
// storage remembers it (see /privacy/#storage), also set after a ticked "Star vnlogos" at sign-in.
import { toast } from "sonner"
import { langOf, tFor } from "@/lib/i18n"

const KEY = "vn-star-asked"
// Written out rather than taken from lib/data, which would pull the whole catalogue into every page.
const REPO = "https://github.com/RinNguyens/vnlogos"

export function markStarAsked() {
  try { localStorage.setItem(KEY, "1") } catch { /* storage blocked */ }
}

export function nudgeStar() {
  if (typeof window === "undefined") return
  try {
    if (localStorage.getItem(KEY)) return
    localStorage.setItem(KEY, "1")
  } catch {
    return // no storage, no way to ask only once: don't ask
  }
  const t = tFor(langOf(location.pathname))
  setTimeout(() => {
    toast(t("Glad it helped", "Mừng là có ích cho bạn"), {
      description: t("vnlogos is free and kept up by one person. A star on GitHub helps others find it.",
        "vnlogos miễn phí và do một người duy trì. Một star trên GitHub giúp nhiều người tìm thấy nó hơn."),
      duration: 10000,
      action: { label: t("Star on GitHub", "Star trên GitHub"), onClick: () => window.open(REPO, "_blank", "noopener") },
    })
  }, 1200)
}
