import { DemTet } from "@/bits/dem-tet"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { width: 320, locale: "vi", color: "#c8201a", showDate: true }

const body: Body = {
  origin: ["Once the twelfth lunar month begins, everyone in Vietnam is counting how many days are left until Tết. The date moves every year because it follows the moon, so this counter works it out from the lunar calendar instead of asking for it.", "Cứ vào tháng Chạp là nhà nào cũng nhẩm xem còn mấy hôm nữa thì Tết. Tết tính theo trăng nên mỗi năm rơi vào một ngày dương khác nhau, vì vậy chiếc đồng hồ này tự tính từ âm lịch chứ không cần ai nhập ngày."],
  defaults,
  controls: [
    { k: "width", type: "range", min: 240, max: 440, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "locale", type: "chips", label: ["Labels", "Chữ"], options: [["vi", "Tiếng Việt"], ["en", "English"]] },
    { k: "color", type: "color", label: ["Tile colour", "Màu ô"], options: ["#c8201a", "#a3161f", "#7a1f3d", "#1f5a3c"] },
    { k: "showDate", type: "check", label: ["Show the date of Tết", "Hiện ngày mùng 1 Tết"] },
  ],
  Demo: ({ v, small }) => <DemTet width={small ? 200 : num(v.width)} locale={str(v.locale) as "vi" | "en"} color={str(v.color)} showDate={small ? false : v.showDate === true} />,
  usage: (v) => code("DemTet", "dem-tet", tag("DemTet", v, defaults, [])),
  props: [
    ["now", "Date", "", "Freeze the clock at this moment. Leave it out and it runs live.", "Đứng đồng hồ ở thời điểm này. Bỏ trống thì chạy theo giờ thật."],
    ["onTet", "(year: number) => void", "", "Called with the new lunar year at the moment Tết arrives.", "Được gọi kèm năm mới đúng lúc giao thừa."],
    ["width", "number", "320", "The widest it grows, in px. It shrinks with its container.", "Bề ngang tối đa tính bằng px. Khung hẹp hơn thì co theo."],
    ["locale", '"vi" | "en"', '"vi"', "Language of the labels.", "Ngôn ngữ của nhãn."],
    ["color", "string", '"#c8201a"', "Colour of the four tiles.", "Màu bốn ô số."],
    ["gold", "string", '"#f6cf7a"', "Colour of the numbers and the hairline inside each tile.", "Màu chữ số và đường chỉ viền trong mỗi ô."],
    ["showDate", "boolean", "true", "Show the weekday and the date Tết falls on.", "Hiện thứ và ngày dương của mùng 1 Tết."],
  ],
}
export default body
