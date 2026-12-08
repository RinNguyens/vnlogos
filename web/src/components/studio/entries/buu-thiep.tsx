import { BuuThiep } from "@/bits/buu-thiep"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { width: 320, from: "HẠ LONG", stamped: true, ink: "#2b3a67" }

// A drawn bay at sunset for the front, so the demo needs no photo.
function Bay({ caption }: { caption: string }) {
  return (
    <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" style={{ display: "block" }}>
      <defs>
        <linearGradient id="bt-sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#40507e" /><stop offset=".45" stopColor="#d9826c" /><stop offset=".66" stopColor="#f6d29a" /></linearGradient>
        <linearGradient id="bt-sea" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#e3a07d" /><stop offset="1" stopColor="#4b3f63" /></linearGradient>
      </defs>
      <rect width="300" height="200" fill="url(#bt-sky)" />
      <circle cx="212" cy="112" r="15" fill="#fff1c9" opacity=".9" />
      <rect y="130" width="300" height="70" fill="url(#bt-sea)" />
      <path d="M196 136h32M202 142h20M206 148h12" stroke="#fff1c9" strokeOpacity=".7" strokeWidth="1.5" />
      <path d="M40 131C44 96 62 88 67 131ZM118 131C121 108 134 103 139 131ZM226 131C230 94 250 86 258 131Z" fill="#9a7f9e" />
      <path d="M-6 142C2 72 30 62 42 142ZM62 142C68 104 92 98 98 142ZM250 142C258 82 292 74 306 142Z" fill="#4e3f5c" />
      <path d="M126 160h46l-6 7h-34Z" fill="#2e2338" />
      <path d="M150 112C163 120 169 136 167 158H148Z" fill="#b5552f" />
      <path d="M137 128C145 133 148 145 147 158H134Z" fill="#a24b2a" />
      <path d="M152 123H164M150 133H168M149 143H168M149 151H168M136 138H145M135 147H147" stroke="#6f2f16" strokeWidth=".8" />
      <text x="12" y="188" fill="#fff8ea" style={{ font: "italic 600 12px Georgia, serif" }}>{caption}</text>
    </svg>
  )
}

const PLACE: Record<string, string> = { "HẠ LONG": "Vịnh Hạ Long", "HỘI AN": "Phố cổ Hội An", "ĐÀ LẠT": "Đà Lạt mộng mơ", "SA PA": "Sa Pa mùa mây" }

const body: Body = {
  origin: ["A postcard from Hạ Long, Huế or Đà Lạt was what you sent home from a trip: a picture of the place on the front and the news written small on the back. Postcards from the early twentieth century are still collected today.", "Đi Hạ Long, Huế hay Đà Lạt về, người ta gửi cho nhau tấm bưu thiếp: mặt trước là cảnh nơi mình đến, mặt sau là mấy dòng tin viết chữ nhỏ. Bưu thiếp từ đầu thế kỷ hai mươi đến giờ vẫn có người sưu tầm."],
  defaults,
  stage: "bg-[#1a1512] text-[#efe4cf]",
  controls: [
    { k: "width", type: "range", min: 240, max: 420, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "from", type: "chips", label: ["Sent from", "Gửi từ"], options: [["HẠ LONG", "Hạ Long"], ["HỘI AN", "Hội An"], ["ĐÀ LẠT", "Đà Lạt"], ["SA PA", "Sa Pa"]] },
    { k: "stamped", type: "check", label: ["Stamped", "Đã dán tem"] },
    { k: "ink", type: "color", label: ["Ink", "Màu mực"], options: ["#2b3a67", "#1f2a44", "#6b2a2a", "#2f4f3a"] },
  ],
  Demo: ({ v, small }) => (
    <BuuThiep width={small ? 200 : num(v.width)} from={str(v.from)} stamped={!!v.stamped} ink={str(v.ink)}
      message={<>Lan ơi, ở đây đẹp lắm. Sáng nào cũng có sương, chiều thì đi dạo đến tối mới về. Ước gì có cậu đi cùng.<br />Minh</>}>
      <Bay caption={PLACE[str(v.from)] ?? ""} />
    </BuuThiep>
  ),
  usage: (v) => code("BuuThiep", "buu-thiep", tag("BuuThiep", v, defaults, [], ['message="Lan ơi, ở đây đẹp lắm."'], '<img src="/ha-long.jpg" alt="Vịnh Hạ Long" style={{ width: "100%", height: "100%", objectFit: "cover" }} />')),
  props: [
    ["children", "ReactNode", "", "The front of the card: a picture, a drawing, anything.", "Mặt trước tấm thiếp: ảnh, hình vẽ, gì cũng được."],
    ["message", "ReactNode", "", "What is written on the left half of the back.", "Lời nhắn viết ở nửa trái mặt sau."],
    ["to", "string", '"Bạn Lan\\n12 ngõ Hoa Sữa\\nphường Thanh Bình"', 'Who it is for, on the address lines. Use "\\n" for more lines.', 'Gửi cho ai, viết trên các dòng địa chỉ. Xuống dòng bằng "\\n".'],
    ["from", "string", '"HẠ LONG"', "The town on the postmark.", "Tên nơi gửi trên dấu bưu điện."],
    ["date", "string", '"06.12.26"', "The date on the postmark.", "Ngày trên dấu bưu điện."],
    ["title", "string", '"BƯU THIẾP"', "The heading printed across the top of the back.", "Dòng chữ in ở đầu mặt sau."],
    ["stamped", "boolean", "true", "Put a stamp in the stamp box and cancel it.", "Dán tem vào ô và đóng dấu lên."],
    ["width", "number", "320", "Width in px. The card is 148 by 100, like a real postcard.", "Bề ngang tính bằng px. Tấm thiếp theo tỉ lệ 148 × 100 như bưu thiếp thật."],
    ["paper", "string", '"#f7f1e3"', "Colour of the card.", "Màu giấy."],
    ["ink", "string", '"#2b3a67"', "Colour of the printing and the handwriting.", "Màu chữ in và nét viết tay."],
    ["flipped", "boolean", "", "Controlled state: true shows the back. Leave it out and the card keeps its own.", "Trạng thái do bạn giữ: true là đang lật mặt sau. Bỏ trống thì thiếp tự nhớ."],
    ["defaultFlipped", "boolean", "false", "Start showing the back.", "Hiện sẵn mặt sau từ đầu."],
    ["onFlip", "(flipped: boolean) => void", "", "Called when the card turns over.", "Được gọi mỗi khi thiếp lật mặt."],
    ["ariaLabel", "string", '"Lật bưu thiếp"', "What a screen reader says for the card.", "Câu trình đọc màn hình đọc cho tấm thiếp."],
  ],
}
export default body
