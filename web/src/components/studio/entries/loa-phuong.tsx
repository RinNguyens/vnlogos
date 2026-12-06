import { LoaPhuong } from "@/bits/loa-phuong"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const NOTICES: Record<string, string[]> = {
  ve_sinh: ["Alô, alô!", "Mời bà con chú ý lắng nghe.", "Sáng chủ nhật, cả tổ dân phố tổng vệ sinh.", "Xin trân trọng cảm ơn!"],
  sale: ["Alô, alô!", "Thông báo tới toàn thể quý khách.", "Từ nay đến hết chủ nhật, giảm 30% toàn bộ cửa hàng.", "Xin cảm ơn!"],
  release: ["Alô, alô!", "Phiên bản 2.0 đã có mặt.", "Mời bà con cập nhật để dùng tính năng mới.", "Xin hết."],
}

const defaults: Vals = { _notice: "ve_sinh", interval: 2800, echoes: 3, size: 150, metal: "#b4b9be" }

const body: Body = {
  origin: ["For decades the loudspeaker on the ward pole woke Vietnamese streets at dawn with news, notices and reminders, always opening with \"Alô, alô\". Its slow, echoing announcement suits a banner that must be heard: a release, a sale, a schedule change.", "Mấy chục năm, cái loa phường trên cột điện đánh thức phố phường mỗi sáng bằng tin tức, thông báo, lời nhắc, lúc nào cũng mở đầu bằng \"Alô, alô\". Kiểu đọc chậm rãi, vang vọng ấy hợp với một dòng thông báo cần được nghe thấy: bản cập nhật mới, đợt giảm giá, lịch thay đổi."],
  defaults,
  controls: [
    { k: "_notice", type: "chips", label: ["Notice", "Thông báo"], options: [["ve_sinh", "Clean-up day", "Tổng vệ sinh"], ["sale", "Sale", "Giảm giá"], ["release", "Release", "Bản mới"]] },
    { k: "interval", type: "range", min: 1600, max: 5000, step: 200, unit: " ms", label: ["Each line stays", "Mỗi câu kéo dài"] },
    { k: "echoes", type: "range", min: 0, max: 5, label: ["Echoes", "Tiếng vọng"] },
    { k: "size", type: "range", min: 90, max: 200, step: 10, unit: " px", label: ["Speaker size", "Cỡ loa"] },
    { k: "metal", type: "color", label: ["Horn colour", "Màu loa"], options: ["#b4b9be", "#8c9a7c", "#c9b27a", "#9aa7b8"] },
  ],
  Demo: ({ v, small }) => (
    <LoaPhuong lines={NOTICES[str(v._notice)]} interval={num(v.interval)} echoes={num(v.echoes)} size={small ? 84 : num(v.size)} metal={str(v.metal)}
      style={{ width: small ? 250 : "min(560px, 100%)", fontSize: small ? 13 : 19, fontWeight: 600 }} />
  ),
  usage: (v) => code("LoaPhuong", "loa-phuong", tag("LoaPhuong", v, defaults, [], [`lines={${JSON.stringify(NOTICES[str(v._notice)])}}`])),
  props: [
    ["lines", "string[]", '["Alô, alô!", …]', "What is announced, one line at a time.", "Những câu được đọc, lần lượt từng câu."],
    ["interval", "number", "2800", "Milliseconds each line stays.", "Mỗi câu ở lại bao nhiêu mili giây."],
    ["echoes", "number", "3", "How many echoes trail each line.", "Số tiếng vọng theo sau mỗi câu."],
    ["size", "number", "150", "Height of the pole and speakers in px.", "Chiều cao cột và loa, tính bằng px."],
    ["metal", "string", '"#b4b9be"', "Colour of the horns.", "Màu vỏ loa."],
    ["color", "string", '"currentColor"', "Colour of the text and the rings of sound.", "Màu chữ và sóng âm."],
    ["onLine", "(index: number) => void", "", "Called with the index of the line being announced.", "Được gọi với số thứ tự câu đang đọc."],
  ],
}
export default body
