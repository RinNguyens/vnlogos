import { XeOm } from "@/bits/xe-om"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { progress: 0.4, minutes: 12, to: "Chợ Lớn", accent: "#1f9d61" }

const body: Body = {
  origin: ["Xe ôm is the motorbike taxi: you sit behind the driver and hold on. It used to wait at street corners and now it is booked from a phone, where the whole wait is spent watching a small bike crawl across a map. The same card works for a delivery or an order on its way.", "Xe ôm là xe máy chở khách: ngồi sau lưng tài xế mà đi. Ngày trước xe chờ khách ở đầu ngõ, giờ thì đặt qua điện thoại, và suốt lúc chờ ai cũng dán mắt nhìn chiếc xe tí hon nhích từng chút trên bản đồ. Tấm thẻ này dùng cho đơn giao hàng hay đơn đang trên đường tới cũng hợp."],
  defaults,
  controls: [
    { k: "progress", type: "range", min: 0, max: 1, step: 0.05, label: ["Progress", "Đã đi được"] },
    { k: "minutes", type: "range", min: 3, max: 40, step: 1, unit: " min", label: ["Length of the ride", "Thời gian cả chuyến"] },
    { k: "to", type: "text", label: ["Destination", "Điểm đến"] },
    { k: "accent", type: "color", label: ["Colour", "Màu xe"], options: ["#1f9d61", "#e0662b", "#2f6fc0", "#d1343f"] },
  ],
  Demo: ({ v, small }) => <XeOm progress={num(v.progress)} minutes={num(v.minutes)} to={str(v.to)} accent={str(v.accent)} width={small ? 224 : 340} style={small ? { fontSize: 11 } : undefined} />,
  usage: (v) => code("XeOm", "xe-om", tag("XeOm", v, defaults, ["progress"])),
  props: [
    ["progress", "number", "0.4", "How far along the route the bike is, from 0 to 1.", "Xe đã đi được bao nhiêu phần lộ trình, từ 0 đến 1."],
    ["minutes", "number", "12", "Minutes the whole ride takes.", "Số phút của cả chuyến."],
    ["to", "string", '"Chợ Lớn"', "Where the ride ends.", "Điểm đến."],
    ["driver", "string", '"Anh Tư"', "The driver's name.", "Tên tài xế."],
    ["plate", "string", '"59-X1 000.00"', "The number plate.", "Biển số xe."],
    ["width", "number", "340", "Widest it gets, in px. It shrinks with its container.", "Bề ngang tối đa tính bằng px. Thẻ tự co theo khung chứa."],
    ["accent", "string", '"#1f9d61"', "Colour of the bike and of the route already ridden.", "Màu chiếc xe và đoạn đường đã đi."],
    ["color", "string", '"currentColor"', "Colour of the streets and the text.", "Màu đường phố và chữ."],
  ],
}
export default body
