import { LucBat } from "@/bits/luc-bat"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { _poem: "kieu", beat: 260, indent: 2, links: true, loop: true }

const POEMS: Record<string, string[]> = {
  kieu: ["Trăm năm trong cõi người ta,", "Chữ tài chữ mệnh khéo là ghét nhau.", "Trải qua một cuộc bể dâu,", "Những điều trông thấy mà đau đớn lòng."],
  cadao: ["Công cha như núi Thái Sơn,", "Nghĩa mẹ như nước trong nguồn chảy ra.", "Một lòng thờ mẹ kính cha,", "Cho tròn chữ hiếu mới là đạo con."],
  sen: ["Trong đầm gì đẹp bằng sen,", "Lá xanh bông trắng lại chen nhị vàng.", "Nhị vàng bông trắng lá xanh,", "Gần bùn mà chẳng hôi tanh mùi bùn."],
}

const body: Body = {
  origin: ["Lục bát, a line of six syllables answered by a line of eight, is the verse form of Vietnamese folk poetry and of Truyện Kiều. Its rhyme does not sit only at the line ends: the sixth syllable of the six rhymes with the sixth of the eight, and the eighth hands a new rhyme on to the next pair. Showing that chain is the clearest way to explain the form.", "Lục bát, câu sáu đi với câu tám, là thể thơ của ca dao và của Truyện Kiều. Vần của nó không chỉ nằm ở cuối câu: tiếng thứ sáu câu lục hiệp với tiếng thứ sáu câu bát, rồi tiếng thứ tám lại mở vần mới cho cặp câu sau. Vẽ sợi dây vần đó ra là cách dễ hiểu nhất để nói về thể thơ này."],
  defaults,
  controls: [
    { k: "_poem", type: "chips", label: ["Poem", "Bài thơ"], options: [["kieu", "Truyện Kiều"], ["cadao", "Công cha"], ["sen", "Trong đầm"]] },
    { k: "beat", type: "range", min: 120, max: 500, step: 20, unit: " ms", label: ["Time per syllable", "Thời gian mỗi tiếng"] },
    { k: "indent", type: "range", min: 0, max: 4, step: 0.5, unit: " em", label: ["Indent of the sixes", "Độ thụt câu lục"] },
    { k: "links", type: "check", label: ["Joining lines", "Nét nối vần"] },
    { k: "loop", type: "check", label: ["Read again", "Đọc lại"] },
  ],
  Demo: ({ v, small }) => (
    <LucBat lines={small ? POEMS[str(v._poem)].slice(0, 2) : POEMS[str(v._poem)]} beat={num(v.beat)} indent={num(v.indent)} links={v.links === true} loop={v.loop === true}
      style={{ fontSize: small ? 14 : 24, fontFamily: 'Georgia, "Times New Roman", serif', padding: "0 12px" }} />
  ),
  usage: (v) => code("LucBat", "luc-bat", tag("LucBat", v, defaults, [], [`lines={${JSON.stringify(POEMS[str(v._poem)], null, 2).replace(/\n/g, "\n  ")}}`])),
  props: [
    ["lines", "string[]", "", "The poem, one line per string. Lines of six and eight syllables are recognised by counting.", "Bài thơ, mỗi câu một chuỗi. Câu sáu, câu tám được nhận ra bằng cách đếm số tiếng."],
    ["beat", "number", "260", "Milliseconds per syllable.", "Số mili giây cho mỗi tiếng."],
    ["colors", "string[]", '["#d4452c", "#2f8f7a", "#d19a1c"]', "Colours for the rhymes, used in turn.", "Màu cho các vần, dùng lần lượt."],
    ["indent", "number", "2", "How far the six-syllable lines are set in, in em.", "Câu lục thụt vào bao nhiêu em."],
    ["links", "boolean", "true", "Draw the line that joins one rhyming syllable to the next.", "Vẽ nét nối tiếng hiệp vần này với tiếng hiệp vần kế tiếp."],
    ["loop", "boolean", "false", "Read it again once it is done.", "Đọc xong thì đọc lại từ đầu."],
    ["lucBat(lines)", "function", "", "Exported helper: the syllables of every line and the rhyme each one belongs to.", "Hàm đi kèm: trả về các tiếng của từng câu và vần mà mỗi tiếng thuộc về."],
  ],
}
export default body
