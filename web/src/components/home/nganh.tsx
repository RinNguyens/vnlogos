// Nhóm ngành: one card per industry in the library (every brand category, banks and tech), each
// with its own "siêu mini DOT" icon on a 20 × 20 grid (drawn in scripts/nganh-dots.mjs, the language
// of "Logos in dots"). A card opens the Logos browser on that category. On hover the dots swell in
// a ripple from the middle and the empty grid behind them lights up.
import { Sec, SecHead } from "@/components/home/section"
import { SiteLink } from "@/components/site/site-link"
import dotsJson from "@/content/nganh-dots.json"
import { banks, brands, catName, categories } from "@/lib/data"
import { useLang, useT } from "@/lib/i18n"
import { TECH, techs } from "@/lib/tech"

type Dot = [number, number, number, number] // cell x, cell y, radius in cells, palette index
const art = dotsJson as unknown as { size: number; palette: string[]; icons: Record<string, Dot[]> }
const N = art.size

const counts = new Map<string, number>([["Banks", banks.length], [TECH, techs.length], ...categories.map((c) => [c, brands.filter((b) => b.category === c).length] as [string, number])])
// Banks and tech first, then the brand categories biggest first.
const GROUPS = ["Banks", TECH, ...[...categories].sort((a, b) => counts.get(b)! - counts.get(a)!)].filter((g) => g in art.icons)

function DotIcon({ dots }: { dots: Dot[] }) {
  const mid = (N - 1) / 2
  return (
    <svg viewBox={`0 0 ${N} ${N}`} className="ng-art" aria-hidden="true">
      {dots.map(([i, j, r, c]) => (
        <circle key={`${i},${j}`} cx={i + 0.5} cy={j + 0.5} r={r} fill={art.palette[c]}
          style={{ "--k": Math.round(Math.hypot(i - mid, j - mid)) } as React.CSSProperties} />
      ))}
    </svg>
  )
}

export function Nganh() {
  const t = useT()
  const lang = useLang()
  return (
    <Sec id="nganh" aria-labelledby="ng-title">
      <SecHead
        id="ng-title" eyebrow={t("Industries", "Nhóm ngành")}
        title={t(`${GROUPS.length} industries, drawn in dots`, `${GROUPS.length} nhóm ngành, vẽ bằng chấm`)}
        lead={t(
          "Every group in the library as a tiny dot picture: a phin over a glass for coffee, a rice cooker for appliances, gold bars for jewellers. Pick one to see its logos.",
          "Mỗi nhóm trong thư viện là một hình chấm nhỏ: phin trên ly cho cà phê, nồi cơm điện cho gia dụng, vàng miếng cho tiệm vàng. Bấm một nhóm để xem logo của nhóm đó.",
        )}
      />
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {GROUPS.map((g) => (
          <li key={g}>
            <SiteLink to={`#logos?cat=${encodeURIComponent(g)}`} className="ng-card">
              <span className="ng-stage"><DotIcon dots={art.icons[g]} /></span>
              <span className="ng-name">{catName(lang, g)}</span>
              <span className="ng-count">{counts.get(g)} logo{lang === "en" && counts.get(g) !== 1 ? "s" : ""}</span>
            </SiteLink>
          </li>
        ))}
      </ul>
    </Sec>
  )
}
