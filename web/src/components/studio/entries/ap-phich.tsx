import { useState } from "react"
import { ApPhich } from "@/bits/ap-phich"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { text: "Chung tay giữ phố phường", band: "Xanh · Sạch · Đẹp", size: 52, gap: 240 }

function ApPhichDemo({ v, small }: { v: Vals; small?: boolean }) {
  // The words only slam in once, so the big stage can put the poster up again.
  const [run, setRun] = useState(0)
  return (
    <div className="grid w-full justify-items-center gap-2" style={{ maxWidth: small ? 210 : 520 }}>
      <ApPhich key={run} text={str(v.text)} band={str(v.band)} size={small ? 21 : num(v.size)} gap={num(v.gap)} style={{ width: "100%" }} />
      {!small && <button type="button" onClick={() => setRun(run + 1)} className="text-xs underline underline-offset-4 opacity-60 hover:opacity-100">Dán lại</button>}
    </div>
  )
}

const body: Body = {
  origin: ["For decades public messages in Vietnam, about keeping the street clean, road safety or a coming holiday, were painted by hand on boards and walls in a few flat colours, with the words in heavy capitals. The look is known at a glance, which is what a loud headline needs.", "Suốt nhiều chục năm, những lời nhắn chung ở Việt Nam, từ giữ gìn đường phố sạch sẽ, an toàn giao thông đến chào mừng ngày lễ, đều được vẽ tay lên pa nô, lên tường bằng vài mảng màu phẳng, chữ in hoa thật đậm. Lối vẽ ấy nhìn qua là nhận ra, nên rất hợp với một dòng tiêu đề cần nói thật to."],
  defaults,
  controls: [
    { k: "text", type: "text", label: ["Slogan", "Khẩu hiệu"] },
    { k: "band", type: "text", label: ["Banner", "Dải băng"] },
    { k: "size", type: "range", min: 28, max: 80, step: 2, unit: " px", label: ["Letter size", "Cỡ chữ"] },
    { k: "gap", type: "range", min: 100, max: 500, step: 20, unit: " ms", label: ["Between words", "Nhịp giữa các chữ"] },
  ],
  Demo: ApPhichDemo,
  usage: (v) => code("ApPhich", "ap-phich", tag("ApPhich", v, defaults, ["text"])),
  props: [
    ["text", "string", '"Chung tay giữ phố phường"', "The slogan. Each word slams in on its own.", "Câu khẩu hiệu. Mỗi chữ đập xuống một nhịp riêng."],
    ["band", "string", '"Xanh · Sạch · Đẹp"', "A shorter line on the blue banner underneath. Empty leaves it out.", "Dòng ngắn trên dải băng xanh phía dưới. Để trống thì bỏ dải băng."],
    ["size", "number", "52", "Font size in px of the slogan. Everything else scales with it.", "Cỡ chữ khẩu hiệu, tính bằng px. Mọi thứ khác co giãn theo."],
    ["red", "string", '"#c8231c"', "The flat ground.", "Màu nền."],
    ["yellow", "string", '"#f4c21b"', "The letters and the halftone.", "Màu chữ và chấm tram."],
    ["blue", "string", '"#1d4f9c"', "The banner.", "Màu dải băng."],
    ["cream", "string", '"#fbf0d9"', "The frame line and the banner text.", "Màu đường viền và chữ trên dải băng."],
    ["gap", "number", "240", "Milliseconds between one word landing and the next.", "Số ms giữa hai chữ đập xuống."],
    ["delay", "number", "150", "Milliseconds to wait before the first word.", "Số ms chờ trước chữ đầu tiên."],
    ["inView", "boolean", "true", "Start when it scrolls into view, or straight away.", "Bắt đầu khi cuộn tới, hay chạy ngay."],
    ["fontFamily", "string", "system sans", "Font family. A heavy sans that has Vietnamese accents works best.", "Phông chữ. Hợp nhất là một phông không chân thật đậm, đủ dấu tiếng Việt."],
  ],
}
export default body
