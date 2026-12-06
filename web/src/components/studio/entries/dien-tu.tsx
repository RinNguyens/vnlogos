import { DienTu } from "@/bits/dien-tu"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { text: "HI-SCORE 9999", _columns: "0", pixel: 6, ghost: 0.1, scroll: true }

const body: Body = {
  origin: ["The brick-game handheld was the toy of the 1990s in Vietnam, passed around the class until the batteries died. Its LCD is made of block pixels, and the ones that are off never quite disappear. That ghost grid is what makes a score or a short label look like the real screen.", "Máy điện tử xếp hình là món đồ chơi của những năm 1990, chuyền tay nhau cả lớp cho tới khi hết pin. Màn hình của nó ghép từ những ô vuông, ô nào tắt vẫn còn thấy mờ mờ. Chính lớp ô mờ ấy làm cho một con số hay một dòng chữ ngắn trông đúng như màn hình thật."],
  defaults,
  controls: [
    { k: "text", type: "text", label: ["Text", "Nội dung"] },
    { k: "_columns", type: "chips", label: ["Screen width", "Bề ngang màn hình"], options: [["0", "Fits the text", "Vừa chữ"], ["31", "31 pixels", "31 ô"], ["47", "47 pixels", "47 ô"]] },
    { k: "pixel", type: "range", min: 3, max: 10, step: 1, unit: " px", label: ["Pixel size", "Cỡ ô"] },
    { k: "ghost", type: "range", min: 0, max: 0.3, step: 0.02, label: ["Ghost pixels", "Độ rõ của ô mờ"] },
    { k: "scroll", type: "check", label: ["Scroll long text", "Chạy chữ khi quá dài"] },
  ],
  stage: "bg-[#2a2c31] text-[#e8e4da]",
  Demo: ({ v, small }) => (
    <div style={{ width: "100%", display: "grid", placeItems: "center", padding: small ? 14 : 24 }}>
      <DienTu text={str(v.text)} columns={small ? 31 : Number(v._columns) || undefined} pixel={small ? 5 : num(v.pixel)} ghost={num(v.ghost)} scroll={v.scroll === true} />
    </div>
  ),
  usage: (v) => code("DienTu", "dien-tu", tag("DienTu", v, defaults, ["text"], v._columns === "0" ? [] : [`columns={${str(v._columns)}}`])),
  props: [
    ["text", "string", '"HI-SCORE 9999"', "What the screen shows. Accents are dropped and letters upper-cased.", "Nội dung trên màn hình. Chữ được bỏ dấu và viết hoa."],
    ["columns", "number", "fits the text", "Width of the screen in pixels of the LCD.", "Bề ngang màn hình, tính bằng số ô."],
    ["align", '"left" | "center" | "right"', '"left"', "Where shorter text sits on a wider screen.", "Chữ ngắn nằm ở đâu trên màn hình rộng hơn."],
    ["scroll", "boolean", "true", "Scroll text that is wider than the screen.", "Cho chữ chạy khi dài hơn màn hình."],
    ["speed", "number", "9", "Columns per second when it scrolls.", "Số cột mỗi giây khi chữ chạy."],
    ["pixel", "number", "6", "Size of one LCD pixel in px at most. The screen shrinks to fit its container.", "Cỡ tối đa của một ô, tính bằng px. Màn hình tự co theo khung chứa."],
    ["ink", "string", '"#1b2414"', "Colour of the lit pixels.", "Màu các ô sáng."],
    ["screen", "string", '"#9fae86"', "Colour of the screen.", "Màu nền màn hình."],
    ["ghost", "number", "0.1", "How visible the unlit pixels are, from 0 to 1.", "Độ rõ của các ô chưa sáng, từ 0 đến 1."],
  ],
}
export default body
