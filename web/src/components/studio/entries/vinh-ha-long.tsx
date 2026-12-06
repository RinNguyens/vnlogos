import { VinhHaLong } from "@/bits/vinh-ha-long"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { layers: 4, crossing: 90, color: "#3b535e", seed: 8 }

const body: Body = {
  origin: ["Hạ Long Bay holds well over a thousand limestone islands, most of them sheer towers with rounded tops. In the drizzle of late winter and spring the far ones dissolve into the haze, so the bay reads as a few flat layers of grey. That is already a parallax background; the brown-sailed junk is how people crossed it.", "Vịnh Hạ Long có hơn một nghìn hòn đảo đá vôi, phần nhiều là những khối núi vách dựng đứng, đỉnh tròn. Cuối đông sang xuân, trời mưa phùn, đảo xa tan dần vào sương, cả vịnh chỉ còn vài lớp xám đậm nhạt chồng lên nhau. Tự nó đã là một tấm nền nhiều lớp; còn chiếc thuyền buồm nâu là cách người ta từng đi lại trên vịnh."],
  defaults,
  controls: [
    { k: "layers", type: "range", min: 2, max: 6, step: 1, label: ["Rows of islands", "Số lớp đảo"] },
    { k: "crossing", type: "range", min: 0, max: 180, step: 10, unit: " s", label: ["Junk's crossing time", "Thời gian thuyền đi ngang"] },
    { k: "color", type: "color", label: ["Colour of the islands", "Màu đảo"], options: ["#3b535e", "#2f4a43", "#4a4660", "#5a4a3c"] },
    { k: "seed", type: "range", min: 1, max: 30, step: 1, label: ["Islands", "Dáng đảo"] },
  ],
  Demo: ({ v, small }) => (
    <VinhHaLong layers={small ? Math.min(3, num(v.layers)) : num(v.layers)} crossing={num(v.crossing)} color={str(v.color)} seed={num(v.seed)} style={{ position: "absolute", inset: 0 }} />
  ),
  fill: true,
  usage: (v) => code("VinhHaLong", "vinh-ha-long", tag("VinhHaLong", v, defaults, [], ['className="h-96"'])),
  props: [
    ["layers", "number", "4", "How many rows of islands, from the horizon to the foreground.", "Số lớp đảo, tính từ chân trời ra tới trước mặt."],
    ["color", "string", '"#3b535e"', "Colour of the nearest islands. The far ones fade from it into the mist.", "Màu của lớp đảo gần nhất. Các lớp xa nhạt dần vào sương."],
    ["mist", "string", '"#e2eaea"', "Colour of the mist, the sky and the water.", "Màu sương, màu trời và màu nước."],
    ["sail", "string", '"#a4502e"', "Colour of the junk's sails.", "Màu cánh buồm."],
    ["crossing", "number", "90", "Seconds the junk takes to cross. 0 leaves it out.", "Số giây để thuyền đi hết chiều ngang. Để 0 thì không có thuyền."],
    ["seed", "number", "8", "A different seed raises different islands.", "Đổi số này là đổi dáng các hòn đảo."],
    ["children", "ReactNode", "", "Content shown in front of the bay.", "Nội dung nằm phía trước."],
  ],
}
export default body
