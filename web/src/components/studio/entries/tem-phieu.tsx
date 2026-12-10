import { TemPhieu } from "@/bits/tem-phieu"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { width: 320, stubSize: 0.26, paper: "#f1e6c8", defaultTorn: false }

const body: Body = {
  origin: ["During the subsidy years, up to the late 1980s, rice, meat, cloth and fuel were bought with tem phiếu: small printed coupons whose squares were cut or torn off as each ration was collected. A coupon that visibly loses a piece when it is used suits a voucher, a meal ticket or a one-time code.", "Thời bao cấp, cho đến cuối những năm 1980, gạo, thịt, vải, chất đốt đều mua bằng tem phiếu: những tờ giấy in nhỏ, mỗi lần lĩnh hàng là bị cắt hay xé đi một ô. Tờ phiếu dùng xong thì mất hẳn một mảnh, rất hợp làm voucher, vé ăn hay mã dùng một lần."],
  defaults,
  controls: [
    { k: "width", type: "range", min: 240, max: 420, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "stubSize", type: "range", min: 0.15, max: 0.45, step: 0.01, label: ["Stub size", "Độ rộng cuống"] },
    { k: "paper", type: "color", label: ["Paper", "Màu giấy"], options: ["#f1e6c8", "#e9dfd0", "#f3d9c4", "#dfe6cf"] },
    { k: "defaultTorn", type: "check", label: ["Already torn", "Đã xé sẵn"] },
  ],
  Demo: ({ v, small }) => {
    const w = small ? 216 : num(v.width), h = small ? 96 : 140
    return (
      <TemPhieu key={`${String(v.defaultTorn)}${w}`} width={w} height={h} stubSize={num(v.stubSize)} paper={str(v.paper)} defaultTorn={v.defaultTorn === true}
        stub={<div style={{ fontSize: h * 0.1, lineHeight: 1.3 }}><div style={{ letterSpacing: ".1em", textTransform: "uppercase", opacity: 0.7 }}>Số</div><div style={{ fontSize: "1.7em", fontWeight: 700, fontFamily: "ui-monospace, monospace" }}>0042</div></div>}>
        <div style={{ fontSize: h * 0.1, lineHeight: 1.25 }}>
          <div style={{ letterSpacing: ".14em", textTransform: "uppercase", opacity: 0.75 }}>Phiếu mua hàng</div>
          <div style={{ fontSize: "2.5em", fontWeight: 700, letterSpacing: "-.01em" }}>Giảm 50.000đ</div>
          <div style={{ fontStyle: "italic", opacity: 0.8 }}>Dùng một lần, đến hết 31/12</div>
        </div>
      </TemPhieu>
    )
  },
  usage: (v) => code("TemPhieu", "tem-phieu", tag("TemPhieu", v, defaults, [], ["stub={<b>0042</b>}", "onTear={() => redeem()}"], "<small>Phiếu mua hàng</small>\n<strong>Giảm 50.000đ</strong>\n<em>Dùng một lần, đến hết 31/12</em>")),
  props: [
    ["children", "ReactNode", "", "The coupon itself: what it is worth, what it is for.", "Phần chính của phiếu: giá trị, dùng vào việc gì."],
    ["stub", "ReactNode", "", "What is printed on the stub: a number, a code.", "Thứ in trên cuống: số phiếu, mã."],
    ["width", "number", "320", "Width in px.", "Bề ngang tính bằng px."],
    ["height", "number", "140", "Height in px.", "Chiều cao tính bằng px."],
    ["stubSize", "number", "0.26", "Share of the width taken by the stub, 0.15 to 0.45.", "Phần bề ngang dành cho cuống, từ 0.15 đến 0.45."],
    ["paper", "string", '"#f1e6c8"', "Colour of the paper.", "Màu giấy."],
    ["ink", "string", '"#7c2a1d"', "Colour of the print and the borders.", "Màu mực in và đường viền."],
    ["usedLabel", "string", '"ĐÃ DÙNG"', 'The red word stamped on once the stub is gone. Pass "" for none.', 'Chữ đỏ đóng lên phiếu khi cuống đã rời. Truyền "" để bỏ.'],
    ["torn", "boolean", "", "Controlled state. Leave it out and the coupon keeps its own.", "Trạng thái do bạn giữ. Bỏ trống thì phiếu tự nhớ."],
    ["defaultTorn", "boolean", "false", "Start with the stub already torn off.", "Cuống đã xé sẵn từ đầu."],
    ["onTear", "() => void", "", "Called once, when the stub comes off.", "Được gọi một lần, khi cuống rời ra."],
    ["ariaLabel", "string", '"Xé cuống phiếu"', "What a screen reader says for the perforation.", "Câu trình đọc màn hình đọc cho đường răng cưa."],
  ],
}
export default body
