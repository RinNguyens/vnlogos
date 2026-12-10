import { BamVe } from "@/bits/bam-ve"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { _text: "Đã đọc điều khoản", title: "VÉ LƯỢT", size: 16, paper: "#f5e6b6" }

const body: Body = {
  origin: ["On buses, ferries and trains the conductor punches your paper ticket to show it has been used, and the floor ends up dotted with tiny paper discs. A hole cannot be undone by accident, which is a good picture for agreeing to something.", "Trên xe buýt, phà hay tàu hoả, người soát vé bấm một lỗ lên tấm vé giấy để đánh dấu vé đã dùng, sàn xe lấm tấm những mẩu giấy tròn. Lỗ bấm rồi thì không lỡ tay xoá được, hợp để diễn tả việc đã đồng ý điều gì đó."],
  defaults,
  controls: [
    { k: "_text", type: "text", label: ["Line on the ticket", "Dòng chữ trên vé"] },
    { k: "title", type: "chips", label: ["Heading", "Tiêu đề"], options: [["VÉ LƯỢT", "VÉ LƯỢT"], ["VÉ XE BUÝT", "VÉ XE BUÝT"], ["VÉ GỬI XE", "VÉ GỬI XE"]] },
    { k: "size", type: "range", min: 12, max: 24, step: 1, unit: " px", label: ["Size", "Cỡ"] },
    { k: "paper", type: "color", label: ["Paper", "Màu giấy"], options: ["#f5e6b6", "#f6d3d0", "#cfe6cf", "#d3e3f2"] },
  ],
  Demo: ({ v, small }) => (
    <BamVe title={str(v.title)} size={small ? 13 : num(v.size)} paper={str(v.paper)}>{str(v._text)}</BamVe>
  ),
  usage: (v) => code("BamVe", "bam-ve", tag("BamVe", v, defaults, [], ["onChange={(checked) => setAgreed(checked)}"], str(v._text))),
  props: [
    ["children", "ReactNode", "", "The line printed on the ticket.", "Dòng chữ in trên vé."],
    ["checked", "boolean", "", "Controlled state. Leave it out and the ticket keeps its own.", "Trạng thái do bạn giữ. Bỏ trống thì vé tự nhớ."],
    ["defaultChecked", "boolean", "false", "Start punched.", "Bấm sẵn từ đầu."],
    ["onChange", "(checked: boolean) => void", "", "Called with the new state.", "Được gọi với trạng thái mới."],
    ["title", "string", '"VÉ LƯỢT"', "The small heading above the line.", "Dòng tiêu đề nhỏ phía trên."],
    ["serial", "string", '"No 004127"', "The serial number next to the heading.", "Số sê-ri cạnh tiêu đề."],
    ["size", "number", "16", "Font size in px; the whole ticket scales with it.", "Cỡ chữ tính bằng px; cả tấm vé to nhỏ theo."],
    ["paper", "string", '"#f5e6b6"', "Colour of the paper.", "Màu giấy."],
    ["ink", "string", '"#9c231c"', "Colour of the print.", "Màu mực in."],
    ["name", "string", "", "Name of the checkbox in a form.", "Tên ô đánh dấu trong form."],
    ["disabled", "boolean", "false", "No punching.", "Khoá, không bấm được."],
  ],
}
export default body
