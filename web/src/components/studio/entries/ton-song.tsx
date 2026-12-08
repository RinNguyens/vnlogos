import { TonSong } from "@/bits/ton-song"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { ridge: 18, color: "#8f9ba1", rust: 0.5, rain: false, seed: 4 }

const body: Body = {
  origin: ["Corrugated tin roofs and walls the sheds, market stalls, kitchens and back rooms of half the country: cheap, quick to nail up, loud when it rains. Old sheets rust from the nails down, and a shop sign painted on one by hand is still a common sight.", "Tôn sóng lợp mái, quây vách cho nhà kho, sạp chợ, gian bếp và phòng sau ở khắp nơi: rẻ, đóng lên nhanh, mưa xuống thì ồn. Tấm tôn cũ gỉ từ lỗ đinh chảy xuống, và tấm biển kẻ tay trên tôn vẫn còn gặp ở nhiều nơi."],
  defaults,
  fill: true,
  stage: "text-[#fbf6ec]",
  controls: [
    { k: "ridge", type: "range", min: 10, max: 36, step: 1, unit: " px", label: ["Ridge", "Bước sóng"] },
    { k: "color", type: "color", label: ["Sheet", "Màu tôn"], options: ["#8f9ba1", "#4f7491", "#9c4a36", "#5f7d63"] },
    { k: "rust", type: "range", min: 0, max: 1, step: 0.05, label: ["Rust", "Độ gỉ"] },
    { k: "rain", type: "check", label: ["Rain", "Trời mưa"] },
    { k: "seed", type: "range", min: 1, max: 30, step: 1, label: ["Seed", "Hạt giống"] },
  ],
  Demo: ({ v, small }) => (
    <TonSong ridge={small ? Math.min(14, num(v.ridge)) : num(v.ridge)} color={str(v.color)} rust={num(v.rust)} rain={!!v.rain} seed={num(v.seed)} style={{ position: "absolute", inset: 0 }}>
      {/* A hand-painted sign: overlay lets the ridges show through the paint. */}
      <div style={{ padding: small ? "62px 0 0" : "24% 0 0", textAlign: "center", fontFamily: "Impact, 'Arial Narrow', sans-serif", fontWeight: 700, fontSize: small ? 28 : "clamp(34px, 8vw, 76px)", lineHeight: 1, letterSpacing: ".02em", color: "#fff6e0", mixBlendMode: "overlay" }}>BƠM VÁ XE</div>
    </TonSong>
  ),
  usage: (v) => code("TonSong", "ton-song", tag("TonSong", v, defaults, [], ["className=\"min-h-96\""], "<h1>Bơm vá xe</h1>")),
  props: [
    ["ridge", "number", "18", "Distance from one groove to the next, in px.", "Khoảng cách giữa hai rãnh sóng, tính bằng px."],
    ["color", "string", '"#8f9ba1"', "Colour of the sheet: bare zinc, or paint.", "Màu tấm tôn: kẽm trần hoặc tôn sơn."],
    ["rust", "number", "0.5", "How rusty, 0 to 1.", "Gỉ nhiều hay ít, từ 0 đến 1."],
    ["seed", "number", "4", "A different seed puts the seam and the rust elsewhere.", "Đổi số này thì mí nối và vết gỉ nằm chỗ khác."],
    ["rain", "boolean", "false", "Rain runs down the grooves.", "Nước mưa chảy dọc theo rãnh."],
    ["children", "ReactNode", "", "Content laid over the sheet.", "Nội dung đặt lên trên tấm tôn."],
  ],
}
export default body
