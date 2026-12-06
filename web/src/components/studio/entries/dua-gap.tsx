import type { CSSProperties } from "react"
import { DuaGap } from "@/bits/dua-gap"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { length: 120, lean: 40, color: "#b9813f", pick: true }

// Five things worth picking up: two fried rolls, two slices of cucumber, a slice of chả lụa.
const roll = (k: number): CSSProperties => ({ width: 46 * k, height: 19 * k, borderRadius: 99, background: "linear-gradient(#e2a548, #b9741f)", boxShadow: "inset 0 2px 0 rgb(255 255 255 / .3), 0 2px 3px rgb(0 0 0 / .3)" })
const slice = (k: number, rind: string, flesh: string): CSSProperties => ({ width: 28 * k, height: 28 * k, borderRadius: "50%", background: `radial-gradient(circle, ${flesh} 56%, ${rind} 60%)`, boxShadow: "0 2px 3px rgb(0 0 0 / .3)" })

const body: Body = {
  origin: ["Chopsticks carry food from the shared dishes to your own bowl, and picking a good piece for someone else is good manners at a Vietnamese table. As a cursor they turn drag and drop into something people already know how to do.", "Đôi đũa đưa thức ăn từ đĩa chung về bát mình, và gắp miếng ngon cho người khác là phép lịch sự trên mâm cơm Việt. Dùng làm con trỏ, đũa biến thao tác kéo thả thành việc ai cũng biết làm từ nhỏ."],
  defaults,
  controls: [
    { k: "length", type: "range", min: 70, max: 170, step: 5, unit: " px", label: ["Length", "Chiều dài đũa"] },
    { k: "lean", type: "range", min: 0, max: 90, step: 5, unit: "°", label: ["Lean", "Độ nghiêng"] },
    { k: "color", type: "color", label: ["Wood", "Màu gỗ"], options: ["#b9813f", "#3a2416", "#d8c08a", "#a3211b"] },
    { k: "pick", type: "check", label: ["Pick things up", "Cho gắp món"] },
  ],
  Demo: ({ v, small }) => {
    const k = small ? 0.72 : 1
    return (
      <DuaGap length={small ? 78 : num(v.length)} lean={num(v.lean)} color={str(v.color)} pick={v.pick === true}
        style={{ display: "flex", flexWrap: "wrap", alignItems: "center", alignContent: "center", justifyContent: "center", gap: 14 * k, width: small ? 190 : 340, maxWidth: "100%", height: small ? 150 : 230, padding: 18 * k, boxSizing: "border-box", borderRadius: 16, background: "color-mix(in srgb, currentColor 6%, transparent)" }}>
        <span style={roll(k)} /><span style={slice(k, "#3f8f3a", "#d9ecc0")} /><span style={slice(k * 1.25, "#e9d6c2", "#f6e7d8")} /><span style={slice(k, "#3f8f3a", "#d9ecc0")} /><span style={roll(k)} />
      </DuaGap>
    )
  },
  usage: (v) => code("DuaGap", "dua-gap", tag("DuaGap", v, defaults, [], v.pick ? ['className="flex gap-4 p-6"'] : ["pick={false}", 'className="flex gap-4 p-6"'], '<img src="/nem.png" alt="Nem rán" />\n<img src="/cha.png" alt="Chả lụa" />')),
  props: [
    ["children", "ReactNode", "", "The things on the table. Each direct child can be picked up; lay them out with style or className on the area.", "Các món trên bàn. Mỗi phần tử con trực tiếp đều gắp được; sắp xếp chúng bằng style hoặc className của vùng."],
    ["pick", "boolean", "true", "Let the chopsticks pick up and move the children.", "Cho phép đũa gắp và di chuyển các phần tử con."],
    ["onDrop", "(el: HTMLElement, x: number, y: number) => void", "", "Called when a child is put down, with how far it now sits from where it started, in px.", "Được gọi khi đặt một món xuống, kèm khoảng cách (px) so với vị trí ban đầu."],
    ["length", "number", "120", "Length of the chopsticks in px.", "Chiều dài đôi đũa tính bằng px."],
    ["color", "string", '"#b9813f"', "Colour of the wood.", "Màu gỗ."],
    ["lean", "number", "40", "Degrees the pair leans: 40 comes in from the lower right, as a right hand holds them.", "Độ nghiêng của đôi đũa: 40 là chĩa từ góc dưới bên phải lên, như khi cầm tay phải."],
    ["hideCursor", "boolean", "true", "Hide the normal cursor inside the area.", "Ẩn con trỏ thường khi ở trong vùng."],
  ],
}
export default body
