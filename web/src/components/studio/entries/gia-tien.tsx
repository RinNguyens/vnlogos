import { GiaTien } from "@/bits/gia-tien"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { value: "1200000", _mode: "auto", interval: 2600, symbol: "₫", _size: 56 }

// What each price in the demo is for, so the figure has something to sit under.
const ITEMS: Record<string, string> = { "25000": "Cà phê sữa đá", "45000": "Phở bò tái", "1200000": "Nồi cơm điện", "1250000": "Quạt đứng", "2350000000": "Căn hộ hai phòng ngủ" }

const body: Body = {
  origin: ["On a menu board, a market sign or a chat with a seller, prices are written short: 25k, 1tr2, 2tỷ35. The invoice and the checkout spell them out in full. Showing both lets a page sound like the street and still be exact.", "Trên bảng giá quán, tấm biển ngoài chợ hay khi nhắn tin hỏi giá, người ta viết tắt: 25k, 1tr2, 2tỷ35. Đến hoá đơn và trang thanh toán thì phải ghi đủ. Hiện cả hai thì trang web vừa nói giọng ngoài đường, vừa không sai một đồng."],
  defaults,
  controls: [
    { k: "value", type: "chips", label: ["Price", "Giá"], options: [["25000", "25.000"], ["45000", "45.000"], ["1200000", "1.200.000"], ["1250000", "1.250.000"], ["2350000000", "2,35 tỷ", "2,35 tỷ"]] },
    { k: "_mode", type: "chips", label: ["Form", "Cách viết"], options: [["auto", "Alternate", "Đổi qua lại"], ["short", "Shorthand", "Viết tắt"], ["full", "Full", "Đầy đủ"]] },
    { k: "interval", type: "range", min: 1200, max: 6000, step: 200, unit: " ms", label: ["Each form stays", "Mỗi cách viết giữ"] },
    { k: "symbol", type: "chips", label: ["Currency sign", "Ký hiệu tiền"], options: [["₫", "₫"], ["đ", "đ"], ["VNĐ", "VNĐ"]] },
    { k: "_size", type: "range", min: 24, max: 96, unit: " px", label: ["Size", "Cỡ chữ"] },
  ],
  Demo: ({ v, small }) => {
    const mode = str(v._mode)
    return (
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: small ? 12 : 15, opacity: 0.6, marginBottom: small ? 2 : 6 }}>{ITEMS[str(v.value)]}</div>
        <GiaTien value={Number(v.value)} mode={mode === "auto" ? undefined : (mode as "short" | "full")} interval={num(v.interval)} symbol={str(v.symbol)}
          style={{ fontSize: small ? 30 : num(v._size), fontWeight: 800, letterSpacing: "-.02em" }} />
      </div>
    )
  },
  usage: (v) => {
    const mode = str(v._mode)
    return code("GiaTien", "gia-tien", tag("GiaTien", { ...v, value: Number(v.value) }, { ...defaults, value: 0 }, ["value"], mode === "auto" ? [] : [`mode="${mode}"`]))
  },
  props: [
    ["value", "number", "", "The price in đồng.", "Giá tính bằng đồng."],
    ["mode", '"short" | "full"', "", "Hold one form. Leave it out and the price alternates between the two.", "Giữ một cách viết. Bỏ trống thì giá tự đổi qua lại."],
    ["interval", "number", "2600", "Milliseconds each form stays before switching.", "Mỗi cách viết đứng bao nhiêu mili giây rồi mới đổi."],
    ["symbol", "string", '"₫"', "The currency sign after the full figure: \"₫\", \"đ\" or \"VNĐ\".", "Ký hiệu tiền sau con số đầy đủ: \"₫\", \"đ\" hoặc \"VNĐ\"."],
    ["unitColor", "string", "", "Colour of the units and the currency sign. Defaults to the text colour, a little faded.", "Màu chữ đơn vị và ký hiệu tiền. Mặc định theo màu chữ, nhạt đi một chút."],
  ],
}
export default body
