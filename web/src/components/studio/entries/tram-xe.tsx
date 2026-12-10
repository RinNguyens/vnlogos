import { TramXe } from "@/bits/tram-xe"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { stop: "Trạm Chợ Cũ", rows: 4, color: "#ffb52e", _fast: true }

const body: Body = {
  origin: ["Bus stops in the big cities have boards that list the routes calling there and how many minutes away the next bus is. A short list sorted by time, where the top row is the one that matters, also fits a queue, a kitchen's orders or a day of meetings. The routes and places here are invented.", "Nhiều trạm xe buýt ở thành phố lớn có bảng điện tử báo tuyến nào ghé trạm và còn mấy phút nữa xe tới. Một danh sách ngắn xếp theo thời gian, hàng trên cùng là hàng đáng để ý nhất, cũng hợp với hàng chờ, phiếu gọi món trong bếp hay lịch họp trong ngày. Các tuyến và địa danh ở đây đều là bịa."],
  defaults,
  controls: [
    { k: "stop", type: "text", label: ["Stop name", "Tên trạm"] },
    { k: "rows", type: "range", min: 2, max: 4, step: 1, label: ["Rows", "Số hàng"] },
    { k: "color", type: "color", label: ["LED colour", "Màu đèn"], options: ["#ffb52e", "#ff5a3c", "#7be36a", "#eaf2ff"] },
    { k: "_fast", type: "check", label: ["Speed up time", "Tua nhanh thời gian"] },
  ],
  Demo: ({ v, small }) => <TramXe stop={str(v.stop)} rows={small ? 3 : num(v.rows)} color={str(v.color)} interval={v._fast === true ? 1800 : 60000} width={small ? 228 : 320} style={small ? { fontSize: 11 } : undefined} />,
  usage: (v) => code("TramXe", "tram-xe", tag("TramXe", v, defaults, ["stop"], ['routes={[\n    { no: "08", to: "Bến xe Chợ Cũ", minutes: 2, every: 9 },\n    { no: "23", to: "Đại học Bờ Sông", minutes: 5, every: 12 },\n  ]}'])),
  props: [
    ["routes", "Tuyen[]", "4 invented routes", "The routes that call here: { no, to, minutes, every }.", "Các tuyến ghé trạm: { no, to, minutes, every }."],
    ["stop", "string", '"Trạm Chợ Cũ"', "Name of the stop, on the header.", "Tên trạm, ghi ở đầu bảng."],
    ["interval", "number", "60000", "Milliseconds a minute lasts on the board. 0 stops the clock.", "Một phút trên bảng dài bao nhiêu mili giây. Đặt 0 thì đồng hồ đứng yên."],
    ["rows", "number", "4", "How many rows the board has.", "Bảng có mấy hàng."],
    ["onTick", "(routes: Tuyen[]) => void", "", "Called with the routes after every minute.", "Được gọi kèm danh sách tuyến sau mỗi phút."],
    ["width", "number", "320", "Widest it gets, in px.", "Bề ngang tối đa tính bằng px."],
    ["color", "string", '"#ffb52e"', "Colour of the LEDs.", "Màu đèn LED."],
    ["board", "string", '"#0e100f"', "Colour of the board.", "Màu nền bảng."],
  ],
}
export default body
