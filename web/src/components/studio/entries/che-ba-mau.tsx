import { CheBaMau, type ChePart } from "@/bits/che-ba-mau"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { _do: 35, _xanh: 30, _lot: 35, legend: true, ice: true }

const parts = (v: Vals): ChePart[] => [
  { label: "Đậu đỏ", value: num(v._do), color: "#8f2f2b", look: "beans" },
  { label: "Đậu xanh", value: num(v._xanh), color: "#e9c651", look: "plain" },
  { label: "Bánh lọt", value: num(v._lot), color: "#58a94a", look: "strands" },
]

const body: Body = {
  origin: ["Chè ba màu is sold in tall glasses so you can see the layers: red beans at the bottom, yellow mung bean paste, green pandan jelly, then coconut milk and shaved ice on top. Layers you can read through the glass are already a chart of what is inside.", "Chè ba màu được bán trong ly cao để thấy rõ từng lớp: đậu đỏ dưới đáy, đậu xanh vàng ở giữa, bánh lọt xanh lá ở trên, rồi nước cốt dừa và đá bào. Mấy lớp nhìn xuyên qua ly đã là một biểu đồ cho biết bên trong có gì."],
  defaults,
  controls: [
    { k: "_do", type: "range", min: 0, max: 60, step: 5, label: ["Red beans", "Đậu đỏ"] },
    { k: "_xanh", type: "range", min: 0, max: 60, step: 5, label: ["Mung bean", "Đậu xanh"] },
    { k: "_lot", type: "range", min: 0, max: 60, step: 5, label: ["Pandan jelly", "Bánh lọt"] },
    { k: "legend", type: "check", label: ["Legend", "Chú thích"] },
    { k: "ice", type: "check", label: ["Ice and coconut milk on top", "Đá bào, nước cốt dừa"] },
  ],
  Demo: ({ v, small }) => <CheBaMau parts={parts(v)} size={small ? 66 : 120} legend={v.legend === true} ice={v.ice === true} />,
  usage: (v) => {
    const p = parts(v)
    const list = p.map((x) => `  { label: "${x.label}", value: ${x.value}, color: "${x.color}", look: "${x.look ?? "plain"}" },`).join("\n")
    return code("CheBaMau", "che-ba-mau", tag("CheBaMau", v, defaults, [], ["parts={parts}"]), `\n// Bottom layer first.\nconst parts = [\n${list}\n];\n`)
  },
  props: [
    ["parts", "{ label: string; value: number; color: string; look?: \"beans\" | \"strands\" | \"plain\" }[]", "CHE_BA_MAU", "The layers, bottom to top. Each takes its share of the glass; `look` adds whole beans or jelly strands.", "Các lớp, từ đáy lên. Mỗi lớp chiếm phần ly theo tỉ lệ của nó; `look` vẽ thêm hạt đậu hay sợi bánh lọt."],
    ["size", "number", "110", "Width of the glass in px. It is one and a half times as tall.", "Bề ngang ly tính bằng px. Ly cao gấp rưỡi."],
    ["legend", "boolean", "true", "Show the legend beside the glass, top layer first, with whole percentages that add up to 100.", "Hiện chú thích cạnh ly, lớp trên cùng trước, phần trăm làm tròn sao cho cộng lại đúng 100."],
    ["ice", "boolean", "true", "Shaved ice, coconut milk and a spoon on top. Decoration only.", "Đá bào, nước cốt dừa và cái muỗng ở trên. Chỉ để trang trí."],
    ["duration", "number", "1.6", "Seconds the whole pour takes.", "Thời gian rót đầy ly, tính bằng giây."],
    ["ariaLabel", "string", '"Chè ba màu"', "What a screen reader calls the chart; the parts and their shares are read after it.", "Tên trình đọc màn hình đọc cho biểu đồ, sau đó đọc từng lớp và tỉ lệ."],
  ],
}
export default body
