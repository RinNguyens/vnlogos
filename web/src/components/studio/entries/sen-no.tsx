import { SenNo } from "@/bits/sen-no"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { _loader: true, progress: 0.7, size: 220, petals: 12, color: "#f29bb8" }

const body: Body = {
  origin: ["A lotus bud opens from the outside in: the outer petals fall back first and the inner ones hold on around the seed head until last. That order is a natural progress indicator, and the seed head is a ready-made place for a number.", "Nụ sen nở từ ngoài vào trong: lớp cánh ngoài ngả ra trước, lớp trong cùng còn ôm lấy gương sen đến sau chót. Thứ tự ấy tự nó đã là một thanh tiến trình, còn gương sen ở giữa là chỗ sẵn có để đặt một con số."],
  defaults,
  controls: [
    { k: "_loader", type: "check", label: ["Drive it with progress", "Điều khiển bằng progress"] },
    { k: "progress", type: "range", min: 0, max: 1, step: 0.01, label: ["Progress", "Tiến độ"] },
    { k: "size", type: "range", min: 120, max: 320, step: 10, unit: " px", label: ["Size", "Kích thước"] },
    { k: "petals", type: "range", min: 8, max: 18, step: 1, label: ["Outer petals", "Số cánh lớp ngoài"] },
    { k: "color", type: "color", label: ["Colour of the petals", "Màu cánh"], options: ["#f29bb8", "#fbe3ea", "#e2649a", "#f3b562"] },
  ],
  Demo: ({ v, small }) => {
    const loader = v._loader === true
    return (
      // Without progress the flower opens once; the key replays it when a setting changes.
      <SenNo key={loader ? "p" : `${num(v.petals)}${str(v.color)}`} progress={loader ? num(v.progress) : undefined} size={small ? 132 : num(v.size)} petals={num(v.petals)} color={str(v.color)} inView={false}>
        {loader ? `${Math.round(num(v.progress) * 100)}%` : "Sen"}
      </SenNo>
    )
  },
  usage: (v) => v._loader === true
    ? code("SenNo", "sen-no", tag("SenNo", v, defaults, ["progress"], [], `${Math.round(num(v.progress) * 100)}%`))
    : code("SenNo", "sen-no", tag("SenNo", { ...v, progress: defaults.progress }, defaults, [], [], "Sen")),
  props: [
    ["children", "ReactNode", "", "What sits in the middle of the flower.", "Thứ nằm giữa bông hoa."],
    ["progress", "number", "", "0 to 1. Leave it out and the flower opens by itself.", "Từ 0 đến 1. Bỏ trống thì hoa tự nở."],
    ["size", "number", "220", "Width and height in px.", "Bề ngang và bề cao, tính bằng px."],
    ["color", "string", '"#f29bb8"', "Colour of the petals.", "Màu cánh hoa."],
    ["core", "string", '"#f1d27c"', "Colour of the seed head in the middle.", "Màu gương sen ở giữa."],
    ["petals", "number", "12", "Petals in the outer ring. The inner rings have fewer.", "Số cánh ở lớp ngoài cùng. Các lớp trong ít hơn."],
    ["duration", "number", "1800", "How long the opening takes, in ms.", "Thời gian hoa nở, tính bằng mili giây."],
    ["inView", "boolean", "true", "Wait until it scrolls into view, or open straight away.", "Chờ cuộn tới mới nở, hoặc nở ngay."],
    ["label", "string", '"Đang tải"', "What a screen reader says while it is a loader.", "Câu trình đọc màn hình đọc khi nó là thanh tiến trình."],
  ],
}
export default body
