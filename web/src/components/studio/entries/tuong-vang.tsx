import { TuongVang } from "@/bits/tuong-vang"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { tone: "hoi-an", age: 0.6, damp: 0.22, seed: 4 }

const body: Body = {
  origin: ["The old town of Hội An and many buildings from the French period are washed in yellow lime. Sun, rain and humidity work on it every year: the wash fades unevenly, peels in patches and goes dark and mossy along the ground, and that worn surface is what people photograph.", "Phố cổ Hội An và nhiều công trình thời Pháp đều quét vôi vàng. Năm nào nắng, mưa và hơi ẩm cũng làm việc của mình: vôi bạc không đều, bong từng mảng, chân tường sẫm lại và lên rêu, và chính lớp tường cũ ấy mới là thứ người ta đứng chụp ảnh."],
  defaults,
  controls: [
    { k: "tone", type: "chips", label: ["Yellow", "Sắc vàng"], options: [["hoi-an", "Hội An", "Hội An"], ["dong-duong", "Colonial cream", "Vàng kem"], ["dat", "Ochre", "Vàng đất"]] },
    { k: "age", type: "range", min: 0, max: 1, step: 0.05, label: ["Age", "Độ cũ"] },
    { k: "damp", type: "range", min: 0, max: 0.5, step: 0.02, label: ["Damp line", "Chân tường ẩm"] },
    { k: "seed", type: "range", min: 1, max: 40, step: 1, label: ["Seed", "Seed"] },
  ],
  Demo: ({ v }) => <TuongVang tone={str(v.tone) as "hoi-an"} age={num(v.age)} damp={num(v.damp)} seed={num(v.seed)} style={{ position: "absolute", inset: 0 }} />,
  fill: true,
  usage: (v) => code("TuongVang", "tuong-vang", tag("TuongVang", v, defaults, [], ['className="min-h-96"'])),
  props: [
    ["tone", '"hoi-an" | "dong-duong" | "dat"', '"hoi-an"', "Turmeric yellow, colonial cream or earthy ochre.", "Vàng nghệ Hội An, vàng kem nhà công sở cũ, hay vàng đất."],
    ["color", "string", "", "Your own wall colour, instead of a tone.", "Màu tường của riêng bạn, thay cho tone."],
    ["age", "number", "0.6", "0 is freshly painted, 1 has not been painted for decades.", "0 là mới quét vôi, 1 là mấy chục năm chưa quét lại."],
    ["damp", "number", "0.22", "How high the damp has risen, as a share of the height. 0 for a dry wall.", "Vệt ẩm dâng cao tới đâu, tính theo phần chiều cao. 0 là tường khô."],
    ["under", "string", '"#cdc6b6"', "Colour of the plaster under the paint (a six-digit hex).", "Màu lớp vữa dưới lớp vôi (mã hex sáu chữ số)."],
    ["seed", "number", "4", "A different seed stains and peels the wall differently.", "Đổi số này thì vết ố và mảng bong đổi chỗ."],
    ["children", "ReactNode", "", "Content laid over the wall.", "Nội dung đặt trên bức tường."],
  ],
}
export default body
