import { useEffect, useState } from "react"
import { BangCatXet } from "@/bits/bang-cat-xet"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { title: "Nhạc tuyển", progress: 0.3, playing: true, width: 260, accent: "#d4372c", _run: true }

// The demo lets the tape run by itself: one side in forty seconds, then it starts again.
function Demo({ v, small }: { v: Vals; small?: boolean }) {
  const [extra, setExtra] = useState(0)
  const run = v._run === true && v.playing === true
  useEffect(() => {
    if (!run) return
    const t = setInterval(() => setExtra((x) => x + 0.005), 200)
    return () => clearInterval(t)
  }, [run])
  return <BangCatXet title={str(v.title)} progress={(num(v.progress) + extra) % 1} playing={v.playing === true} width={small ? 190 : num(v.width)} accent={str(v.accent)} />
}

const body: Body = {
  origin: ["Before the CD, music in Vietnam travelled on cassettes: bought at the tape stall, copied for friends, with the song list written on the label by hand. You could see how much of a side was left by looking at the two reels, which makes the cassette an honest progress bar.", "Trước thời đĩa CD, nhạc ở Việt Nam đi khắp nơi bằng băng cát-xét: mua ngoài sạp băng, sang lại cho bạn bè, danh sách bài chép tay lên nhãn. Muốn biết còn bao nhiêu thì cứ nhìn hai lõi băng, nên cuộn băng là một thanh tiến độ rất thật thà."],
  defaults,
  controls: [
    { k: "title", type: "text", label: ["Title on the label", "Chữ trên nhãn"] },
    { k: "progress", type: "range", min: 0, max: 1, step: 0.05, label: ["Progress", "Tiến độ"] },
    { k: "playing", type: "check", label: ["Reels turning", "Lõi băng đang quay"] },
    { k: "_run", type: "check", label: ["Let the tape run", "Cho băng tự chạy"] },
    { k: "accent", type: "color", label: ["Stripes", "Màu sọc nhãn"], options: ["#d4372c", "#e08a1e", "#2f7d6b", "#3a57a8"] },
  ],
  Demo: ({ v, small }) => <Demo v={v} small={small} />,
  usage: (v) => code("BangCatXet", "bang-cat-xet", tag("BangCatXet", v, defaults, ["title", "progress"])),
  props: [
    ["title", "string", '"Nhạc tuyển"', "What is written on the label.", "Dòng chữ viết trên nhãn."],
    ["note", "string", '"Thu tại nhà"', "The small line under the title.", "Dòng chữ nhỏ dưới tiêu đề."],
    ["side", "string", '"A"', "The side, in the box at the left of the label.", "Mặt băng, ghi trong ô bên trái nhãn."],
    ["progress", "number", "0", "How much of the tape has played, from 0 to 1.", "Băng đã chạy được bao nhiêu, từ 0 đến 1."],
    ["playing", "boolean", "true", "Whether the reels are turning.", "Lõi băng có đang quay hay không."],
    ["width", "number", "260", "Width in px.", "Bề ngang tính bằng px."],
    ["color", "string", '"#26262b"', "Colour of the shell.", "Màu vỏ băng."],
    ["paper", "string", '"#f1e7d0"', "Colour of the paper label.", "Màu giấy nhãn."],
    ["accent", "string", '"#d4372c"', "Colour of the stripes on the label.", "Màu các sọc trên nhãn."],
    ["ariaLabel", "string", "", "What a screen reader says. Defaults to the title, the side and the percentage.", "Câu trình đọc màn hình đọc. Mặc định gồm tiêu đề, mặt băng và phần trăm."],
  ],
}
export default body
