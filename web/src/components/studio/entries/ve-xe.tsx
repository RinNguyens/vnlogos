import { VeXe } from "@/bits/ve-xe"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { number: 128, plate: "29-B1 123.45", lot: "Bãi xe Cô Ba", paper: "#f4cdd6", width: 280 }

const body: Body = {
  origin: ["Leave a motorbike at a market, a hospital or a pavement lot and the attendant tears a slip from a booklet: thin coloured paper, a number from a hand stamp, and your plate scribbled on a dotted line. Lose it and getting the bike back takes a long talk. It is a ready-made shape for a queue number, a receipt or an order confirmation.", "Gửi xe ở chợ, ở bệnh viện hay bãi vỉa hè, người trông xe xé cho bạn một tấm vé từ cuốn sổ: giấy màu mỏng tang, số đóng bằng dấu nhảy, biển số ghi vội lên dòng chấm chấm. Làm mất là phải trình bày mỏi miệng mới lấy được xe. Hình thức ấy đem làm số thứ tự, biên nhận hay xác nhận đơn hàng đều vừa."],
  defaults,
  controls: [
    { k: "number", type: "range", min: 1, max: 999, step: 1, label: ["Ticket number", "Số vé"] },
    { k: "plate", type: "text", label: ["Plate", "Biển số xe"] },
    { k: "lot", type: "text", label: ["Name of the lot", "Tên bãi xe"] },
    { k: "paper", type: "color", label: ["Paper", "Màu giấy"], options: ["#f4cdd6", "#f3e3a1", "#cfe6c8", "#f1ede2"] },
    { k: "width", type: "range", min: 200, max: 380, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
  ],
  Demo: ({ v, small }) => (
    <VeXe number={num(v.number)} plate={str(v.plate)} lot={str(v.lot)} paper={str(v.paper)} width={small ? 200 : num(v.width)} />
  ),
  usage: (v) => code("VeXe", "ve-xe", tag("VeXe", v, defaults, ["number", "plate"])),
  props: [
    ["number", "number | string", "128", "The ticket number. Change it and the stamp comes down again.", "Số vé. Đổi số là con dấu đóng xuống lần nữa."],
    ["plate", "string", '"29-B1 123.45"', "The plate the attendant wrote down. Use a made-up one.", "Biển số người trông xe ghi lại. Nhớ dùng số bịa."],
    ["lot", "string", '"Bãi xe Cô Ba"', "Name of the lot, printed across the top.", "Tên bãi xe in ở đầu vé."],
    ["title", "string", '"Vé giữ xe"', "The big line under it.", "Dòng chữ lớn bên dưới."],
    ["price", "string", '"5.000đ"', "The fee.", "Giá gửi xe."],
    ["note", "string", '"Mất vé không trả xe"', "The small print.", "Dòng lưu ý nhỏ."],
    ["width", "number", "280", "Width in px.", "Bề ngang tính bằng px."],
    ["paper", "string", '"#f4cdd6"', "Colour of the paper.", "Màu giấy."],
    ["ink", "string", '"#27408b"', "Colour of the printing.", "Màu mực in."],
    ["stamp", "string", '"#b3201a"', "Colour of the stamped number.", "Màu mực con dấu số."],
    ["pen", "string", '"#1c2a6e"', "Colour of the pen.", "Màu mực bút bi."],
  ],
}
export default body
