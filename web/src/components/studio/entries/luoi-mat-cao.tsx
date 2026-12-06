import { LuoiMatCao } from "@/bits/luoi-mat-cao"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 44, wire: 2.2, rust: 0.5, seed: 3, glint: 8 }

const body: Body = {
  origin: ["Lưới B40 is what everyone calls the galvanised chain-link mesh round yards, schoolgrounds, football pitches and building sites. It keeps people out without hiding anything, so whatever is behind it shows through, a little rusty where the rain sits.", "Lưới B40 là cái tên ai cũng gọi cho lưới thép mạ kẽm đan mắt cáo quây quanh sân nhà, sân trường, sân bóng và công trường. Nó chặn người mà chẳng che gì, nên thứ phía sau vẫn nhìn thấy, chỗ nào đọng nước mưa thì gỉ một chút."],
  defaults,
  fill: true,
  stage: "text-[#f4ead8]",
  controls: [
    { k: "size", type: "range", min: 24, max: 90, step: 2, unit: " px", label: ["Size of a diamond", "Cỡ mắt lưới"] },
    { k: "wire", type: "range", min: 1, max: 4, step: 0.2, unit: " px", label: ["Wire", "Sợi thép"] },
    { k: "rust", type: "range", min: 0, max: 1, step: 0.05, label: ["Rust", "Độ gỉ"] },
    { k: "seed", type: "range", min: 1, max: 30, step: 1, label: ["Seed", "Hạt giống"] },
    { k: "glint", type: "range", min: 0, max: 16, step: 1, unit: " s", label: ["Seconds between glints", "Mấy giây lóe sáng một lần"] },
  ],
  Demo: ({ v, small }) => (
    <LuoiMatCao size={small ? 26 : num(v.size)} wire={small ? Math.min(num(v.wire), 1.6) : num(v.wire)} rust={num(v.rust)} seed={num(v.seed)} glint={num(v.glint)}
      // Behind the fence: late afternoon over an empty site, a hoarding with a painted notice.
      style={{ position: "absolute", inset: 0, background: "linear-gradient(#e9b77d, #c98a5c 46%, #6a5a46 47%, #4c4234)" }}>
      <div style={{ padding: small ? "56px 0 0" : "26% 0 0", textAlign: "center", fontWeight: 800, letterSpacing: ".04em", fontSize: small ? 18 : "clamp(22px, 5vw, 44px)", color: "#f4ead8", textShadow: "0 1px 0 rgb(0 0 0 / .35)" }}>Đang thi công</div>
    </LuoiMatCao>
  ),
  usage: (v) => code("LuoiMatCao", "luoi-mat-cao", tag("LuoiMatCao", v, defaults, [], ["className=\"min-h-96 bg-amber-200\""], "<h1>Đang thi công</h1>")),
  props: [
    ["size", "number", "44", "Width of one diamond, in px.", "Bề ngang một mắt lưới, tính bằng px."],
    ["wire", "number", "2.2", "Thickness of the wire, in px.", "Độ dày sợi thép, tính bằng px."],
    ["color", "string", '"#aab3b6"', "Colour of the wire.", "Màu sợi thép."],
    ["rust", "number", "0.5", "How much of the fence has rusted, 0 to 1.", "Lưới gỉ nhiều hay ít, từ 0 đến 1."],
    ["seed", "number", "3", "A different seed rusts different places.", "Đổi số này thì vết gỉ nằm chỗ khác."],
    ["glint", "number", "8", "Seconds between glints of light along the wires. 0 for none.", "Bao nhiêu giây thì có một vệt sáng chạy dọc sợi thép. 0 là không có."],
    ["children", "ReactNode", "", "What is behind the fence.", "Thứ nằm phía sau hàng rào."],
  ],
}
export default body
