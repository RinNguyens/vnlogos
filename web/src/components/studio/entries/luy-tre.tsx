import { LuyTre } from "@/bits/luy-tre"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { density: 1, wind: 1, seed: 6 }

const body: Body = {
  origin: ["Villages in the northern delta used to be ringed by a thick hedge of bamboo, which served as wall, windbreak and building material at once. From inside the village it is a screen of stalks and leaves with light coming through, which is what a background needs to be.", "Làng quê Bắc Bộ ngày trước thường có luỹ tre dày bao quanh, vừa là tường rào, vừa chắn gió bão, vừa là nguồn vật liệu làm nhà. Đứng trong làng nhìn ra, nó là một tấm rèm thân và lá có ánh sáng lọt qua, đúng thứ một tấm nền cần có."],
  defaults,
  controls: [
    { k: "density", type: "range", min: 0.4, max: 1.8, step: 0.1, label: ["Density", "Độ dày"] },
    { k: "wind", type: "range", min: 0, max: 2.5, step: 0.1, label: ["Wind", "Sức gió"] },
    { k: "seed", type: "range", min: 1, max: 30, step: 1, label: ["Hedge", "Bụi tre"] },
  ],
  Demo: ({ v }) => <LuyTre density={num(v.density)} wind={num(v.wind)} seed={num(v.seed)} style={{ position: "absolute", inset: 0 }} />,
  stage: "bg-[#e6ecd9] text-[#2c4a2a]",
  fill: true,
  usage: (v) => code("LuyTre", "luy-tre", tag("LuyTre", v, defaults, [], ['className="h-96 bg-[#e6ecd9] text-[#2c4a2a]"'])),
  props: [
    ["density", "number", "1", "How thick the hedge is. Lower lets the sky through.", "Luỹ tre dày hay thưa. Giảm xuống thì thấy trời nhiều hơn."],
    ["wind", "number", "1", "0 is a still day, 1 a breeze, 2 before a storm.", "0 là trời đứng gió, 1 là gió hiu hiu, 2 là sắp giông."],
    ["color", "string", "", "Colour of the bamboo. Defaults to the text colour.", "Màu tre. Bỏ trống thì lấy màu chữ."],
    ["seed", "number", "6", "A different seed grows the hedge differently.", "Đổi số này là đổi dáng luỹ tre."],
    ["children", "ReactNode", "", "Content shown in front of the hedge.", "Nội dung nằm phía trước."],
  ],
}
export default body
