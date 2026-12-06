import { LichAm } from "@/bits/lich-am"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { width: 340, locale: "vi", accent: "#c0261c", _start: "1" }

const body: Body = {
  origin: ["Vietnamese calendars print two dates in every square: the solar day large, the lunar day small beneath it. People look at the small one to know when to light incense on mùng 1 and rằm, when a death anniversary falls and how far off Tết is.", "Lịch Việt Nam ô nào cũng in hai ngày: ngày dương to, ngày âm nhỏ ở dưới. Người ta nhìn con số nhỏ ấy để biết hôm nào mùng 1, hôm nào rằm mà thắp hương, giỗ rơi vào ngày nào, còn bao lâu nữa thì Tết."],
  defaults,
  controls: [
    { k: "width", type: "range", min: 240, max: 420, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "_start", type: "chips", label: ["Week starts on", "Tuần bắt đầu từ"], options: [["1", "Monday", "Thứ Hai"], ["0", "Sunday", "Chủ nhật"]] },
    { k: "locale", type: "chips", label: ["Headings", "Chữ tiêu đề"], options: [["vi", "Tiếng Việt"], ["en", "English"]] },
    { k: "accent", type: "color", label: ["Accent", "Màu nhấn"], options: ["#c0261c", "#d9571a", "#1f7a5a", "#2f5fb3"] },
  ],
  Demo: ({ v, small }) => <LichAm width={small ? 172 : num(v.width)} weekStart={v._start === "0" ? 0 : 1} locale={str(v.locale) as "vi" | "en"} accent={str(v.accent)} />,
  usage: (v) => code("LichAm", "lich-am", tag("LichAm", v, defaults, [], [...(v._start === "0" ? ["weekStart={0}"] : []), "onSelect={(date, lunar) => console.log(date, lunar)}"])),
  props: [
    ["value", "Date", "", "The selected day. Leave it out and the calendar keeps its own.", "Ngày đang chọn. Bỏ trống thì lịch tự nhớ."],
    ["month", "Date", "", "Any day of the month to open on. Defaults to the value, else to today.", "Một ngày bất kỳ trong tháng muốn mở ra trước. Mặc định theo value, không có thì theo hôm nay."],
    ["onSelect", "(date: Date, lunar: LunarDate) => void", "", "Called with the day that was picked and its lunar date.", "Được gọi với ngày vừa chọn kèm ngày âm của nó."],
    ["width", "number", "340", "The widest it grows, in px. It shrinks with its container.", "Bề ngang tối đa tính bằng px. Khung hẹp hơn thì lịch co theo."],
    ["weekStart", "0 | 1", "1", "1 starts the week on Monday, 0 on Sunday.", "1 là tuần bắt đầu từ thứ Hai, 0 là từ Chủ nhật."],
    ["locale", '"vi" | "en"', '"vi"', "Language of the headings.", "Ngôn ngữ của phần tiêu đề."],
    ["accent", "string", '"#c0261c"', "Colour of Sundays, of mùng 1 and rằm, and of the selected day.", "Màu của Chủ nhật, của mùng 1, rằm và của ngày đang chọn."],
    ["color", "string", '"currentColor"', "Text colour.", "Màu chữ."],
  ],
}
export default body
