import { HaiDang } from "@/bits/hai-dang"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { period: 10, beams: "2", spread: 26, dim: 0.14, tower: true }

const LIGHTS = ["Kê Gà", "Mũi Điện", "Long Châu", "Vũng Tàu"]

const body: Body = {
  origin: ["Lighthouses stand on headlands and islands all along Vietnam's long coast, and from a beach at night you see the beam come round, light up the water and the boats, and move on. Content that shows itself in turn, a little at a time, borrows that patience.", "Dọc bờ biển dài của Việt Nam, hải đăng đứng trên các mũi đất và hòn đảo. Đêm ngồi ngoài bãi biển sẽ thấy luồng sáng quay tới, rọi lên mặt nước, lên mấy chiếc thuyền rồi lại đi. Nội dung hiện ra từng phần, chậm rãi, mượn đúng cái kiên nhẫn ấy."],
  defaults,
  controls: [
    { k: "period", type: "range", min: 4, max: 24, unit: " s", label: ["One turn takes", "Một vòng quay"] },
    { k: "beams", type: "chips", label: ["Beams", "Số luồng sáng"], options: [["1", "1"], ["2", "2"], ["3", "3"]] },
    { k: "spread", type: "range", min: 10, max: 60, unit: "°", label: ["Beam width", "Độ rộng luồng"] },
    { k: "dim", type: "range", min: 0, max: 0.5, step: 0.02, label: ["Seen in the dark", "Thấy được trong tối"] },
    { k: "tower", type: "check", label: ["Tower", "Ngọn tháp"] },
  ],
  Demo: ({ v, small }) => (
    <HaiDang period={num(v.period)} beams={Number(v.beams)} spread={num(v.spread)} dim={num(v.dim)} tower={v.tower === true} style={{ position: "absolute", inset: 0 }}>
      <div style={{ height: "100%", display: "grid", placeItems: "center", alignContent: "center", gap: small ? 8 : 18, padding: small ? "10px 14px 40px" : "24px 24px 90px", textAlign: "center" }}>
        <div style={{ fontSize: small ? 22 : 46, fontWeight: 800, letterSpacing: "-.02em", lineHeight: 1.05 }}>Có đèn là có đường về</div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: small ? 6 : 10 }}>
          {LIGHTS.map((s) => <span key={s} style={{ padding: small ? "3px 8px" : "6px 14px", borderRadius: 99, border: "1px solid currentColor", fontSize: small ? 11 : 15 }}>Hải đăng {s}</span>)}
        </div>
      </div>
    </HaiDang>
  ),
  usage: (v) => code("HaiDang", "hai-dang", tag("HaiDang", { ...v, beams: Number(v.beams) }, { ...defaults, beams: 2 }, [], [], "<h2>Có đèn là có đường về</h2>")),
  stage: "bg-[#081222] text-[#efe4cc]",
  fill: true,
  props: [
    ["children", "ReactNode", "", "The content the beam lights.", "Nội dung được luồng đèn rọi sáng."],
    ["period", "number", "10", "Seconds for one full turn of the lamp.", "Số giây đèn quay hết một vòng."],
    ["beams", "number", "2", "How many beams the lamp throws, evenly spaced round it.", "Số luồng sáng đèn phát ra, chia đều quanh đèn."],
    ["spread", "number", "26", "Width of each beam, in degrees.", "Độ rộng mỗi luồng sáng, tính bằng độ."],
    ["dim", "number", "0.14", "How much of the content still shows in the dark, from 0 to 1.", "Nội dung còn thấy được bao nhiêu khi nằm trong tối, từ 0 đến 1."],
    ["color", "string", '"#ffe6a3"', "Colour of the light.", "Màu ánh đèn."],
    ["x", "number", "0.5", "Where the lamp stands across the container, from 0 (left) to 1 (right).", "Vị trí đèn theo chiều ngang, từ 0 (trái) đến 1 (phải)."],
    ["y", "number", "0.9", "Where the lamp stands down the container, from 0 (top) to 1 (bottom).", "Vị trí đèn theo chiều dọc, từ 0 (trên) đến 1 (dưới)."],
    ["tower", "boolean", "true", "Draw the white tower under the lamp.", "Vẽ ngọn tháp trắng dưới đèn."],
    ["className", "string", "", "Give it a height: the beam fills the box.", "Nhớ đặt chiều cao: luồng sáng phủ kín khung."],
  ],
}
export default body
