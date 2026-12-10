import { KeoCo } from "@/bits/keo-co"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { a: 62, b: 38, people: 3, live: true, colorA: "#c8352a" }

const body: Body = {
  origin: ["Kéo co is played at village festivals and school sports days all over Vietnam: two teams on a rope, a red cloth tied at its middle, a chalk line on the ground. Whoever drags the cloth over to their side wins, which is exactly what a comparison bar shows.", "Kéo co có mặt ở hội làng và ngày hội thể thao của trường học khắp nơi: hai đội một sợi dây, giữa dây buộc mảnh vải đỏ, dưới đất kẻ một vạch phấn. Đội nào kéo được mảnh vải về phía mình là thắng, đúng như điều một thanh so sánh muốn nói."],
  defaults,
  controls: [
    { k: "a", type: "range", min: 0, max: 100, step: 1, label: ["Left value", "Số bên trái"] },
    { k: "b", type: "range", min: 0, max: 100, step: 1, label: ["Right value", "Số bên phải"] },
    { k: "people", type: "range", min: 1, max: 5, step: 1, label: ["People per team", "Số người mỗi đội"] },
    { k: "live", type: "check", label: ["Keep heaving", "Kéo liên tục"] },
    { k: "colorA", type: "color", label: ["Left team", "Áo đội trái"], options: ["#c8352a", "#d97a1e", "#2f8f5b", "#8a3fb0"] },
  ],
  Demo: ({ v, small }) => (
    <KeoCo a={num(v.a)} b={num(v.b)} people={small ? Math.min(3, num(v.people)) : num(v.people)} live={!!v.live} colorA={str(v.colorA)} height={small ? 84 : 140}
      style={{ width: "100%", maxWidth: small ? 300 : 620, fontSize: small ? 12 : 16 }} />
  ),
  usage: (v) => code("KeoCo", "keo-co", tag("KeoCo", v, defaults, ["a", "b"], ['labelA="Xóm Đông"', 'labelB="Xóm Tây"'])),
  props: [
    ["a", "number", "", "The value of the left team.", "Số của đội bên trái."],
    ["b", "number", "", "The value of the right team.", "Số của đội bên phải."],
    ["labelA", "string", '"Xóm Đông"', "Name of the left team.", "Tên đội bên trái."],
    ["labelB", "string", '"Xóm Tây"', "Name of the right team.", "Tên đội bên phải."],
    ["colorA", "string", '"#c8352a"', "Shirt colour of the left team.", "Màu áo đội bên trái."],
    ["colorB", "string", '"#2f6db3"', "Shirt colour of the right team.", "Màu áo đội bên phải."],
    ["ribbon", "string", '"#e0281e"', "Colour of the cloth tied at the middle of the rope.", "Màu mảnh vải buộc giữa dây."],
    ["rope", "string", '"#c9a26a"', "Colour of the rope.", "Màu sợi dây thừng."],
    ["people", "number", "3", "People on each side.", "Số người mỗi bên."],
    ["height", "number", "120", "Height of the drawing in px. The width follows the container.", "Chiều cao hình vẽ tính bằng px. Bề ngang theo khung chứa."],
    ["live", "boolean", "true", "Keep the teams heaving when the numbers are not changing.", "Hai đội vẫn gồng kéo cả khi con số đứng yên."],
    ["format", "(value: number) => string", "String", "How the values are printed next to the team names.", "Cách in con số cạnh tên đội."],
  ],
}
export default body
