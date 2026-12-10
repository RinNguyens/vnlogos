import { ThuTay } from "@/bits/thu-tay"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { width: 300, to: "Gửi Mẹ / xóm Bến, làng Yên Hà", from: "HÀ NỘI", blue: "#26499a" }
// The text box has one line, so the demo writes a line break as " / ".
const lines = (v: Vals) => str(v.to).split(/\s*\/\s*/).join("\n")

const body: Body = {
  origin: ["Before phones were cheap, a letter was how a family kept in touch with a child studying or working far away, and a striped airmail envelope meant it had come from abroad. People kept them for years, which makes the envelope a warm way to deliver a message on a page.", "Hồi điện thoại còn đắt, lá thư là sợi dây nối gia đình với đứa con đi học, đi làm ở xa, và chiếc phong bì viền sọc máy bay nghĩa là thư từ nước ngoài gửi về. Người ta cất những lá thư ấy hàng chục năm, nên phong bì là một cách ấm áp để gửi một lời nhắn trên trang web."],
  defaults,
  stage: "bg-[#1b1611] text-[#efe4cf]",
  controls: [
    { k: "width", type: "range", min: 220, max: 380, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "to", type: "text", label: ["Address, / for a new line", "Gửi ai, xuống dòng bằng /"] },
    { k: "from", type: "chips", label: ["Postmark", "Dấu bưu điện"], options: [["HÀ NỘI", "Hà Nội"], ["HUẾ", "Huế"], ["SÀI GÒN", "Sài Gòn"], ["PARIS", "Paris"]] },
    { k: "blue", type: "color", label: ["Blue", "Màu xanh"], options: ["#26499a", "#1f3f7a", "#2c6aa0", "#3b3f8f"] },
  ],
  Demo: ({ v, small }) => (
    <ThuTay width={small ? 160 : num(v.width)} to={lines(v)} from={str(v.from)} blue={str(v.blue)}>
      <p style={{ margin: 0 }}>Mẹ ơi,</p>
      <p style={{ margin: 0 }}>Con ở bên này vẫn khoẻ, mẹ đừng lo. Tết này con về sớm, mẹ để phần con nồi bánh chưng nhé.</p>
      <p style={{ margin: 0, textAlign: "right" }}>Con của mẹ</p>
    </ThuTay>
  ),
  usage: (v) => code("ThuTay", "thu-tay", tag("ThuTay", { ...v, to: defaults.to }, defaults, [], v.to === defaults.to ? [] : [`to={${JSON.stringify(lines(v))}}`], "<p>Mẹ ơi,</p>\n<p>Con ở bên này vẫn khoẻ, mẹ đừng lo.</p>")),
  props: [
    ["children", "ReactNode", "", "The letter inside.", "Lá thư bên trong."],
    ["to", "string", '"Gửi Mẹ\\nxóm Bến, làng Yên Hà"', 'Who it is for, written on the front. Use "\\n" for more lines.', 'Gửi cho ai, viết ở mặt trước. Xuống dòng bằng "\\n".'],
    ["from", "string", '"HÀ NỘI"', "The town on the postmark.", "Tên nơi gửi trên dấu bưu điện."],
    ["date", "string", '"06.12.26"', "The date on the postmark.", "Ngày trên dấu bưu điện."],
    ["width", "number", "300", "Width in px. The envelope is six tenths as tall.", "Bề ngang tính bằng px. Phong bì cao bằng sáu phần mười bề ngang."],
    ["paper", "string", '"#f5efe1"', "Colour of the envelope paper.", "Màu giấy phong bì."],
    ["red", "string", '"#c8312b"', "The red of the airmail border.", "Màu đỏ của viền thư máy bay."],
    ["blue", "string", '"#26499a"', "The blue of the airmail border, the label and the ink.", "Màu xanh của viền, nhãn máy bay và mực viết."],
    ["open", "boolean", "", "Controlled state. Leave it out and the envelope keeps its own.", "Trạng thái do bạn giữ. Bỏ trống thì phong bì tự nhớ."],
    ["defaultOpen", "boolean", "false", "Start open.", "Mở sẵn từ đầu."],
    ["onOpenChange", "(open: boolean) => void", "", "Called when it opens or closes.", "Được gọi khi thư mở hoặc đóng."],
    ["ariaLabel", "string", '"Mở thư"', "What a screen reader says for the envelope.", "Câu trình đọc màn hình đọc cho phong bì."],
  ],
}
export default body
