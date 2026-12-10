import { MenhGia } from "@/bits/menh-gia"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 76, short: false, label: "Tổng", _start: true }
const START = { 50000: 1, 20000: 2 }
const NONE = {}

const body: Body = {
  origin: ["Nobody in Vietnam reads the number on a banknote. The blue one is twenty thousand, the pink one fifty, the green one a hundred, and people count a handful of cash by colour. A top-up or donation form can use the same shortcut. The chips carry the colour only, not the artwork of the notes.", "Ở mình chẳng mấy ai nhìn số in trên tờ tiền. Tờ xanh dương là hai chục, tờ hồng là năm chục, tờ xanh lá là một trăm, cầm xấp tiền lên là đếm theo màu. Form nạp tiền hay quyên góp dùng lại đúng thói quen đó. Các ô chỉ mượn màu, không vẽ lại tờ tiền."],
  defaults,
  controls: [
    { k: "size", type: "range", min: 52, max: 100, step: 4, unit: " px", label: ["Chip width", "Bề ngang ô"] },
    { k: "short", type: "check", label: ["Write 50k, not 50.000", "Ghi 50k thay vì 50.000"] },
    { k: "label", type: "text", label: ["Label", "Nhãn"] },
    { k: "_start", type: "check", label: ["Start with a few notes", "Có sẵn vài tờ"] },
  ],
  Demo: ({ v, small }) => small
    ? <MenhGia key={String(v._start)} notes={[20000, 50000, 100000, 500000]} size={50} short label={str(v.label)} defaultValue={v._start ? START : NONE} />
    : <MenhGia key={String(v._start)} size={num(v.size)} short={!!v.short} label={str(v.label)} defaultValue={v._start ? START : NONE} style={{ maxWidth: num(v.size) * 3 + 40 }} />,
  usage: (v) => code("MenhGia", "menh-gia", tag("MenhGia", v, defaults, [], ["onChange={(total, counts) => console.log(total, counts)}"])),
  props: [
    ["notes", "number[]", "[10000, …, 500000]", "Which notes to offer, by value.", "Những mệnh giá được chọn."],
    ["value", "Record<number, number>", "", "How many of each note are picked, if you keep it yourself: { 50000: 2 }.", "Số tờ mỗi mệnh giá, nếu bạn tự giữ: { 50000: 2 }."],
    ["defaultValue", "Record<number, number>", "{}", "Where an uncontrolled picker starts.", "Số tờ có sẵn lúc đầu khi để component tự nhớ."],
    ["onChange", "(total: number, counts: Record<number, number>) => void", "", "Called with the total and the count of each note after every change.", "Được gọi với tổng tiền và số tờ từng loại sau mỗi lần đổi."],
    ["size", "number", "76", "Width of one chip in px.", "Bề ngang một ô, tính bằng px."],
    ["short", "boolean", "false", 'Write "50k" on the chips instead of "50.000".', 'Ghi "50k" trên ô thay vì "50.000".'],
    ["label", "string", '"Tổng"', "The word in front of the total.", "Chữ đứng trước tổng tiền."],
    ["clearLabel", "string", '"Xoá"', "The text of the button that empties the pile.", "Chữ trên nút xoá hết."],
  ],
}
export default body
