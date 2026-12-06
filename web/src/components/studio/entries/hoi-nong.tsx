import { HoiNong } from "@/bits/hoi-nong"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { intensity: 0.6, height: 56, speed: 1 }

// A bowl seen from the side: broth to the rim, the blue line every such bowl has, a few rings of spring onion.
const Bowl = ({ w }: { w: number }) => (
  <svg viewBox="0 0 120 68" width={w} height={(w * 68) / 120} aria-hidden="true" style={{ display: "block" }}>
    <path d="M5 13C7 43 29 60 60 60s53-17 55-47Z" fill="#f6f2e8" />
    <path d="M12 29c9 8 27 12 48 12s39-4 48-12" fill="none" stroke="#2d5da6" strokeWidth="2" />
    <rect x="43" y="58" width="34" height="8" rx="2.5" fill="#e3ddcf" />
    <ellipse cx="60" cy="13" rx="55" ry="9" fill="#f6f2e8" />
    <ellipse cx="60" cy="13.5" rx="50" ry="7" fill="#d7a04a" />
    <path d="M38 12h9M56 16h10M72 11h8M48 9h6" stroke="#f3ead2" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M34 15h3M52 12h3M68 15h3M82 13h3M62 9h3" stroke="#4f9a3c" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
)

const body: Body = {
  origin: ["Phở, bún and cháo are ladled from a pot that never stops simmering, so the bowl reaches the table steaming. A few wisps over a photo or a card say hot and just made without a word.", "Phở, bún, cháo đều được múc từ nồi nước lúc nào cũng sôi liu riu, nên tô bưng ra bàn còn bốc khói nghi ngút. Vài sợi hơi phía trên một tấm ảnh hay một tấm thẻ là đủ nói \"nóng hổi, vừa mới làm\" mà không cần chữ nào."],
  defaults,
  controls: [
    { k: "intensity", type: "range", min: 0, max: 1, step: 0.1, label: ["Intensity", "Độ nóng"] },
    { k: "height", type: "range", min: 30, max: 110, step: 2, unit: " px", label: ["Height of the steam", "Hơi bốc cao"] },
    { k: "speed", type: "range", min: 0.4, max: 2.4, step: 0.2, label: ["Speed", "Tốc độ"] },
  ],
  Demo: ({ v, small }) => (
    <div style={{ paddingTop: small ? 34 : num(v.height) * 0.7 }}>
      <HoiNong intensity={num(v.intensity)} height={small ? 44 : num(v.height)} speed={num(v.speed)}>
        <Bowl w={small ? 104 : 190} />
      </HoiNong>
    </div>
  ),
  usage: (v) => code("HoiNong", "hoi-nong", tag("HoiNong", v, defaults, [], [], '<img src="/to-pho.jpg" alt="Tô phở bò" width={320} />')),
  props: [
    ["children", "ReactNode", "", "What the steam rises from.", "Thứ đang bốc hơi."],
    ["intensity", "number", "0.6", "0 is cold, 1 is just off the stove. Sets how many wisps there are and how dense they look.", "0 là nguội, 1 là vừa bắc khỏi bếp. Quyết định số sợi hơi và độ đậm của chúng."],
    ["height", "number", "56", "How high the steam climbs above the top edge, in px.", "Hơi bốc cao bao nhiêu px tính từ mép trên."],
    ["speed", "number", "1", "1 is calm; higher is faster.", "1 là thong thả; số lớn hơn thì bốc nhanh hơn."],
    ["color", "string", '"currentColor"', "Colour of the steam.", "Màu của hơi."],
    ["seed", "number", "7", "A different seed places the wisps differently.", "Đổi số này thì các sợi hơi nằm ở chỗ khác."],
  ],
}
export default body
