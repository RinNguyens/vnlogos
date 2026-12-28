// The closed gifts, as they were approved on the canvas: a black cube, a parcel, a black block and a
// round box, moved by gift.css. The star of 500 dots is drawn on the canvas instead (gift-stage.ts).
import type { ReactNode } from "react"
import type { GiftId } from "@/lib/gifts"

const Bow = () => (
  <svg width="190" height="96" viewBox="0 0 190 96" aria-hidden="true">
    <defs>
      <linearGradient id="gf-bw" x1="0" y1="0" x2="1" y2=".5">
        <stop stopColor="#f7dc8a" />
        <stop offset=".25" stopColor="#f3a6c8" />
        <stop offset=".5" stopColor="#a9c8ff" />
        <stop offset=".75" stopColor="#a8f0d4" />
        <stop offset="1" stopColor="#e9b4ff" />
      </linearGradient>
    </defs>
    <g fill="url(#gf-bw)">
      <path d="M95 78C70 26 24 2 10 20-4 40 40 76 95 82Z" />
      <path d="M95 78c25-52 71-76 85-58 14 20-30 56-85 62Z" />
    </g>
    <g fill="#0b0b0b" opacity=".34">
      <path d="M95 78C76 46 44 26 32 34c-10 9 20 34 63 46Z" />
      <path d="M95 78c19-32 51-52 63-44 10 9-20 34-63 46Z" />
    </g>
    <rect x="80" y="64" width="30" height="26" rx="9" fill="#fff" />
    <rect x="80" y="64" width="30" height="26" rx="9" fill="url(#gf-bw)" opacity=".75" />
  </svg>
)

export const ART: Record<GiftId, ReactNode> = {
  "new-year": (
    <div className="p3">
      <div className="w3 c1">
        <div className="q fl" />
        <div className="q i fr" />
        <div className="q i rt" />
        <div className="q i bk" />
        <div className="q i lf" />
        <div className="q s bk" />
        <div className="q s lf" />
        <div className="q s fr">20</div>
        <div className="q s rt">27</div>
        <div className="g3 lid">
          <div className="q tp" />
          <div className="q rm r1" />
          <div className="q rm r2" />
          <div className="q bw">
            <Bow />
          </div>
        </div>
      </div>
    </div>
  ),
  stars: null,
  v1: (
    <>
      <div className="p3">
        <div className="w3 c3">
          <div className="q fl" />
          <div className="q bk" />
          <div className="q lf" />
          <div className="q rt" />
          <div className="q fr">
            <span className="lb">1.0</span>
            <svg className="up" width="44" height="54" viewBox="0 0 44 54" fill="none" stroke="#171717" strokeWidth="4" aria-hidden="true">
              <path d="M12 40V8M4 16l8-9 8 9M33 40V8M25 16l8-9 8 9M2 50h40" />
            </svg>
          </div>
          <div className="q flap fa" />
          <div className="q flap fb" />
          <div className="q tape t1">{"\u00a0"}npm i vnlogos@1.0.0 · vnlogos</div>
          <div className="q tape t2" />
        </div>
      </div>
      <div className="beam" />
    </>
  ),
  "black-friday": (
    <div className="p3">
      <div className="w3 c4">
        <div className="g3 h L">
          <div className="q ed" />
          <div className="q tp" />
          <div className="q fr">
            <span>50%</span>
          </div>
        </div>
        <div className="g3 h R">
          <div className="q ed" />
          <div className="q tp" />
          <div className="q rt" />
          <div className="q fr">
            <span>50%</span>
          </div>
        </div>
        <div className="q seam" />
      </div>
    </div>
  ),
  birthday: (
    <svg className="c5" width="340" height="440" viewBox="0 0 340 440" aria-hidden="true">
      <defs>
        <linearGradient id="gf-hol">
          <stop stopColor="#e7c56c" />
          <stop offset=".13" stopColor="#f3a6c8" />
          <stop offset=".3" stopColor="#a9c8ff" />
          <stop offset=".45" stopColor="#eef5ff" />
          <stop offset=".6" stopColor="#a8f0d4" />
          <stop offset=".78" stopColor="#f5df8f" />
          <stop offset="1" stopColor="#c58ae0" />
        </linearGradient>
        <linearGradient id="gf-hol2">
          <stop stopColor="#c58ae0" />
          <stop offset=".2" stopColor="#a9c8ff" />
          <stop offset=".42" stopColor="#fdf4d0" />
          <stop offset=".62" stopColor="#f3a6c8" />
          <stop offset=".82" stopColor="#a8f0d4" />
          <stop offset="1" stopColor="#e7c56c" />
        </linearGradient>
        <radialGradient id="gf-fg">
          <stop stopColor="#ffd76a" stopOpacity=".6" />
          <stop offset="1" stopColor="#ffd76a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M42 244v108c0 24 57 42 128 42s128-18 128-42V244Z" fill="url(#gf-hol)" />
      <path d="M42 300c0 24 57 42 128 42s128-18 128-42v30c0 24-57 42-128 42S42 354 42 330Z" fill="#171717" />
      <text x="170" y="365" textAnchor="middle" fontFamily="var(--font-sans)" fontSize="17" fontWeight="700" fill="#fff">vnlogos</text>
      <ellipse cx="170" cy="244" rx="128" ry="42" fill="#fff" />
      <ellipse cx="170" cy="247" rx="114" ry="35" fill="#e2e8ff" />
      <g className="lid">
        <path d="M32 214v34c0 26 62 46 138 46s138-20 138-46v-34Z" fill="url(#gf-hol2)" />
        <ellipse cx="170" cy="214" rx="138" ry="46" fill="#f4f4f4" />
        <ellipse cx="170" cy="214" rx="138" ry="46" fill="url(#gf-hol)" opacity=".38" />
        <path d="M150 118l30-20v112a15 6 0 0 1-28 0v-72l-14 9v-22Z" fill="#171717" />
        <circle className="hal" cx="167" cy="70" r="64" fill="url(#gf-fg)" />
        <path d="M167 101v-12" stroke="#626262" strokeWidth="3" strokeLinecap="round" />
        <g className="fire">
          <path d="M167 42c14 18 17 26 17 33a17 17 0 0 1-34 0c0-7 6-15 17-33Z" fill="#ffb52e" />
          <path d="M167 62c7 9 8 13 8 17a8 8 0 0 1-16 0c0-4 3-9 8-17Z" fill="#fff6d8" />
        </g>
        <path className="smk" d="M167 84c-9-9 9-14 0-24s8-13 0-22" fill="none" stroke="#bdbdbd" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  ),
}
