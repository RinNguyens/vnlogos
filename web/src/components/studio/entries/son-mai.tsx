import { SonMai } from "@/bits/son-mai"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { tone: "then", gold: 26, eggshell: 2, seed: 4, border: true }

const body: Body = {
  origin: ["Vietnamese lacquer is built up in many coats, with gold leaf and crushed eggshell laid between them, then rubbed down under water until the inlay shows through a surface as smooth as glass. The depth of that black is hard to get from a flat colour, so the panel does it with layers and a moving light.", "Sơn mài được sơn nhiều lớp, giữa các lớp dát vàng lá và cẩn vỏ trứng, rồi mài dưới nước cho đến khi hình hiện lên dưới một mặt phẳng nhẵn như gương. Cái sâu của màu then khó mà có được từ một màu phẳng, nên tấm thẻ này làm bằng nhiều lớp chồng và một vệt sáng biết di chuyển."],
  defaults,
  controls: [
    { k: "tone", type: "chips", label: ["Ground", "Nền sơn"], options: [["then", "Black", "Then"], ["son", "Cinnabar", "Son"], ["canhgian", "Brown", "Cánh gián"]] },
    { k: "gold", type: "range", min: 0, max: 60, step: 2, label: ["Gold leaf", "Vàng lá"] },
    { k: "eggshell", type: "range", min: 0, max: 5, step: 1, label: ["Eggshell patches", "Đám vỏ trứng"] },
    { k: "seed", type: "range", min: 1, max: 40, step: 1, label: ["Seed", "Hạt giống"] },
    { k: "border", type: "check", label: ["Gold fillet", "Chỉ vàng viền"] },
  ],
  Demo: ({ v, small }) => (
    <SonMai tone={str(v.tone)} gold={num(v.gold)} eggshell={num(v.eggshell)} seed={num(v.seed)} border={v.border as boolean} radius={small ? 7 : 10}
      style={{ width: small ? 168 : "min(360px, 100%)", aspectRatio: "3 / 2" }}>
      <div style={{ padding: small ? 16 : 28 }}>
        <div style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: small ? 18 : 30, lineHeight: 1.1 }}>Sơn mài</div>
        {!small && <div style={{ marginTop: 8, fontSize: 13, lineHeight: 1.5, opacity: 0.75, maxWidth: "22ch" }}>Hộp trà sen, sơn then dát vàng, cẩn vỏ trứng.</div>}
      </div>
    </SonMai>
  ),
  usage: (v) => code("SonMai", "son-mai", tag("SonMai", v, defaults, [], ['style={{ width: 360, aspectRatio: "3 / 2" }}'], "<h3>Sơn mài</h3>")),
  props: [
    ["children", "ReactNode", "", "What stands on the panel.", "Nội dung đặt trên tấm sơn."],
    ["tone", '"then" | "son" | "canhgian" | string', '"then"', "The ground: black, cinnabar, brown, or any colour.", "Nền sơn: then, son, cánh gián, hoặc một màu bất kỳ."],
    ["gold", "number", "26", "How many flakes of gold leaf.", "Số mảnh vàng lá."],
    ["eggshell", "number", "2", "How many patches of eggshell inlay.", "Số đám vỏ trứng cẩn."],
    ["seed", "number", "4", "A different seed scatters the inlay differently.", "Đổi hạt giống thì vàng và vỏ trứng rải kiểu khác."],
    ["leaf", "string", '"#e2b24c"', "Colour of the gold leaf.", "Màu vàng lá."],
    ["border", "boolean", "true", "A thin gold fillet inside the edge.", "Đường chỉ vàng chạy bên trong mép."],
    ["radius", "number", "10", "Corner radius in px.", "Độ bo góc, tính bằng px."],
  ],
}
export default body
