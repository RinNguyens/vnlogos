// The end of the footer: the bronze drum of Ngọc Lũ rising from the foot of the page with the site's
// name on it, and two rings of logos riding round its rim, one each way (styles.css, .rim). Loaded
// when the footer comes near (footer.tsx), so its drawing is not in every page's HTML. Decoration
// only: hidden from screen readers. Still under reduced motion.
import { drumFace } from "@/components/home/drum-face"
import { bankById, brandById, dishById } from "@/lib/data"
import { techUrl } from "@/lib/tech-file"

/** The drawing's gradient gets its own id: the home and logo pages draw the face too. */
const DRUM = drumFace().replace(/hm-sun/g, "rim-sun")

// kind:id, brands, tech, banks and dishes taken in turn so no two neighbours look alike.
const OUTER = "highlands tech:react cong-ca-phe bank:vcb phuc-long tech:bitcoin the-coffee-house dish:pho-bo katinat tech:figma gs25 bank:tcb circle-k tech:ethereum winmart dish:bun-cha ministop tech:github bach-hoa-xanh bank:bidv aeon tech:solana lotteria dish:com-tam momo tech:openai zalopay bank:mbb vnpay tech:bnb grab dish:bun-bo-hue be tech:python shopee bank:acb tiki tech:tether zalo dish:mi-quang viettel tech:docker vnpt bank:vpb"
const INNER = "fpt tech:axie-infinity vinfast dish:cao-lau vingroup tech:typescript vinamilk bank:ctg masan tech:coin98 vietnam-airlines dish:banh-mi-hoi-an vietjet tech:tailwindcss the-gioi-di-dong bank:agribank cellphones tech:chainlink dien-may-xanh dish:ca-phe-sua-da pharmacity tech:claude long-chau bank:tpb petrolimex tech:avalanche cgv dish:banh-xeo lotte-cinema tech:vue"

type Tile = { key: string; src: string; ground?: string }
/** A logo that has left the library (data/removed.json) leaves the ring too. */
function tile(key: string): Tile[] {
  const [kind, id] = key.includes(":") ? key.split(":") : ["brand", key]
  if (kind === "tech") return [{ key, src: techUrl({ id }) }]
  if (kind === "bank") { const file = bankById.get(id)?.logos.round?.file; return file ? [{ key, src: `/logos/${file}` }] : [] }
  if (kind === "dish") { const d = dishById.get(id); return d ? [{ key, src: `/logos/${d.logos.icon.file}`, ground: d.background }] : [] }
  const b = brandById.get(id)
  return b ? [{ key, src: `/thumbs/brands/${id}.png`, ground: b.background }] : []
}
const RINGS = [OUTER, INNER].map((s) => s.split(" ").flatMap(tile))

export default function DrumRim() {
  return (
    <div className="rim-in">
      <div className="rim-drum"><svg viewBox="-300 -300 600 600" focusable="false" dangerouslySetInnerHTML={{ __html: DRUM }} /></div>
      {RINGS.map((tiles, r) => (
        <div key={r} className={r ? "rim-ring is-inner" : "rim-ring"}>
          {tiles.map((x, i) => (
            <span key={x.key} style={{ rotate: `${((i * 360) / tiles.length).toFixed(2)}deg` }}>
              <img src={x.src} alt="" width={r ? 38 : 52} height={r ? 38 : 52} decoding="async" className={x.ground ? undefined : "is-plain"} style={{ background: x.ground }} />
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}
