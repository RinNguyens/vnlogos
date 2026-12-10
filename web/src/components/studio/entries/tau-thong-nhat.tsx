import { TauThongNhat } from "@/bits/tau-thong-nhat"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { current: 2, color: "#2f6fc0", pace: 0.45, _short: false }
const SHORT = ["Giỏ hàng", "Địa chỉ", "Thanh toán", "Xong"]

const body: Body = {
  origin: ["The Thống Nhất trains run the North-South line between Hà Nội and Sài Gòn, calling at Vinh, Huế, Đà Nẵng and Nha Trang on the way. A journey with named stops in a fixed order is what a stepper is, so the line is drawn as it is and the train shows how far you have got.", "Tàu Thống Nhất chạy tuyến Bắc Nam giữa Hà Nội và Sài Gòn, dọc đường ghé Vinh, Huế, Đà Nẵng, Nha Trang. Một chuyến đi có các ga theo thứ tự cố định cũng chính là một thanh tiến trình, nên cứ vẽ đúng tuyến đường ấy và để đoàn tàu cho biết mình đã đi tới đâu."],
  defaults,
  controls: [
    { k: "current", type: "range", min: 0, max: 5, step: 1, label: ["Current station", "Ga hiện tại"] },
    { k: "pace", type: "range", min: 0.2, max: 1, step: 0.05, unit: " s", label: ["Seconds per leg", "Số giây mỗi chặng"] },
    { k: "color", type: "color", label: ["Colour", "Màu tàu"], options: ["#2f6fc0", "#c9372c", "#2f8a5b", "#d98a1a"] },
    { k: "_short", type: "check", label: ["Checkout steps instead", "Thử với các bước thanh toán"] },
  ],
  Demo: ({ v, small }) => {
    const stations = small ? ["Hà Nội", "Huế", "Sài Gòn"] : v._short === true ? SHORT : undefined
    const max = stations ? stations.length - 1 : 5
    return (
      <div style={{ width: "100%", maxWidth: small ? 240 : 620, padding: small ? 0 : "0 8px" }}>
        <TauThongNhat stations={stations} current={small ? 1 : Math.min(max, num(v.current))} pace={num(v.pace)} color={str(v.color)} />
      </div>
    )
  },
  usage: (v) => code("TauThongNhat", "tau-thong-nhat", tag("TauThongNhat", v, defaults, ["current"], v._short === true ? [`stations={${JSON.stringify(SHORT)}}`, "onChange={setStep}"] : ["onChange={setStep}"])),
  props: [
    ["stations", "string[]", "Hà Nội … Sài Gòn", "The stations, in order along the line.", "Các ga, theo thứ tự dọc tuyến."],
    ["current", "number", "0", "Index of the station the train is at. Change it and the train runs there.", "Thứ tự của ga tàu đang đỗ. Đổi số này là tàu chạy tới ga mới."],
    ["onChange", "(index: number) => void", "", "Called with the index when a station is picked.", "Được gọi kèm thứ tự ga khi người dùng bấm vào một ga."],
    ["color", "string", '"#2f6fc0"', "Colour of the train, the line travelled and the stations passed.", "Màu đoàn tàu, đoạn đường đã đi và các ga đã qua."],
    ["pace", "number", "0.45", "Seconds the train takes per leg.", "Số giây tàu chạy mỗi chặng."],
    ["ariaLabel", "string", '"Hành trình"', "What a screen reader calls the whole line.", "Tên trình đọc màn hình gọi cả tuyến."],
  ],
}
export default body
