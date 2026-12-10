import { TraDa } from "@/bits/tra-da"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { value: 0.7, ice: 3, tea: "#c99436", sweat: true, size: 120 }

const body: Body = {
  origin: ["A glass of iced tea costs next to nothing and comes with almost every meal on the pavement: a ridged glass, a few cubes of ice, and beads of water running down the outside. A glass filling up is an easy way to show how far along something is, or how much water you drank today.", "Ly trà đá rẻ bèo và đi kèm gần như mọi bữa ăn vỉa hè: cái ly có khía, vài viên đá, thành ly đọng nước chảy ròng ròng. Một ly đầy dần là cách dễ hiểu để cho thấy việc gì đó đã xong tới đâu, hay hôm nay bạn đã uống bao nhiêu nước."],
  defaults,
  controls: [
    { k: "value", type: "range", min: 0, max: 1, step: 0.05, label: ["How full", "Độ đầy"] },
    { k: "ice", type: "range", min: 0, max: 5, step: 1, label: ["Ice cubes", "Số viên đá"] },
    { k: "tea", type: "color", label: ["Tea", "Màu trà"], options: ["#c99436", "#b3742a", "#a9a64a", "#7a4a26"] },
    { k: "sweat", type: "check", label: ["Water on the glass", "Thành ly đọng nước"] },
    { k: "size", type: "range", min: 80, max: 200, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
  ],
  Demo: ({ v, small }) => {
    const value = num(v.value)
    if (small) return <TraDa value={value} size={72} tea={str(v.tea)} ice={num(v.ice)} sweat={v.sweat === true} />
    // Read as a water tracker: two litres a day.
    return (
      <div className="flex flex-col items-center gap-4">
        <TraDa value={value} size={num(v.size)} tea={str(v.tea)} ice={num(v.ice)} sweat={v.sweat === true} label="Nước uống hôm nay" />
        <p className="text-sm tabular-nums opacity-75">{(value * 2).toFixed(1).replace(".", ",")} / 2 lít</p>
      </div>
    )
  },
  usage: (v) => code("TraDa", "tra-da", tag("TraDa", v, defaults, ["value"])),
  props: [
    ["value", "number", "0.7", "How full the glass is, 0 to 1. Changes are poured in smoothly.", "Ly đầy bao nhiêu, từ 0 đến 1. Mỗi lần đổi, trà được rót lên hay rút xuống từ từ."],
    ["size", "number", "120", "Width in px. The glass is a third taller than it is wide.", "Bề ngang tính bằng px. Ly cao hơn bề ngang một phần ba."],
    ["tea", "string", '"#c99436"', "Colour of the tea.", "Màu nước trà."],
    ["ice", "number", "3", "How many ice cubes float in it, up to 5.", "Số viên đá nổi trong ly, tối đa 5."],
    ["sweat", "boolean", "true", "Beads of water on the outside, only below the tea line.", "Giọt nước đọng ngoài thành ly, chỉ ở phần có trà."],
    ["label", "string", '"Ly trà đá"', "What a screen reader calls the progress bar.", "Tên trình đọc màn hình đọc cho thanh tiến độ."],
  ],
}
export default body
