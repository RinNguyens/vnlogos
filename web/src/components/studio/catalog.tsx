// The Studio catalogue: one entry per component in src/bits/, with its words in both languages,
// the controls of its demo, the code it prints for the current settings, and its props. The first
// twelve are written out here; the rest are files in entries/.
// The component files themselves import nothing from the site, so they can be copied out as they are.
import { lazy, useEffect, useState, type CSSProperties, type ReactNode } from "react"
import { CauDoi } from "@/bits/cau-doi"
import { DayDien } from "@/bits/day-dien"
import { DenKeoQuan } from "@/bits/den-keo-quan"
import { GachBong, type TILE_PALETTES } from "@/bits/gach-bong"
import { KhoiNhang } from "@/bits/khoi-nhang"
import { LichBloc } from "@/bits/lich-bloc"
import { LineDraw } from "@/bits/line-draw"
import { MoneyWords } from "@/bits/money-words"
import { SealStamp } from "@/bits/seal-stamp"
import { TelexText } from "@/bits/telex-text"
import { WaterPuppet } from "@/bits/water-puppet"
import { CATS, code, num, str, tag, type Bit, type Body, type Meta, type Vals } from "@/components/studio/kit"
import { dishes } from "@/lib/data"
import { lineById, lines } from "@/lib/lines"
import { useLang, duo } from "@/lib/i18n"

/** A line icon in the text colour, as a silhouette. */
function Icon({ id, size }: { id: string; size: number }) {
  return <span role="img" aria-label={lineById.get(id)?.name} className="st-mask" style={{ display: "block", width: size, height: size, "--m": `url("/logos/lines/${id}.svg")` } as CSSProperties} />
}

function useSvg(id: string) {
  const [svg, setSvg] = useState("")
  useEffect(() => {
    let on = true
    fetch(`/logos/lines/${id}.svg`).then((r) => (r.ok ? r.text() : "")).then((s) => {
      if (on) setSvg(s.replace(/<title>[\s\S]*?<\/title>/, "").replace(/ width="24" height="24"/, ' width="100%" height="100%"'))
    }).catch(() => {})
    return () => { on = false }
  }, [id])
  return svg
}

const DRAWN = ["chua-mot-cot", "khue-van-cac", "cho-noi-cai-rang", "den-long-hoi-an", "chua-cau-hoi-an", "cho-ben-thanh"].filter((id) => lineById.has(id))
const FIGURES = ["ca-chep-ong-tao", "den-long-hoi-an", "ao-dai-hue", "chua-mot-cot", "cho-noi-cai-rang", "khue-van-cac"].filter((id) => lineById.has(id))
const SEALS = ["pho-bo", "bun-bo-hue", "com-tam", "banh-mi", "bun-cha", "cao-lau"].map((id) => dishes.find((d) => d.id === id)).filter((d) => !!d)
const PALETTES: [string, string, string][] = [["saigon", "Saigon", "Sài Gòn"], ["hoian", "Hội An", "Hội An"], ["cholon", "Chợ Lớn", "Chợ Lớn"], ["hue", "Huế", "Huế"]]

function LineDrawDemo({ v, small }: { v: Vals; small?: boolean }) {
  const svg = useSvg(str(v._icon))
  const size = small ? 104 : 220
  return <LineDraw key={svg.length} svg={svg} duration={num(v.duration)} overlap={num(v.overlap)} inView={false} style={{ width: size, height: size }} />
}

function SealDemo({ v, small }: { v: Vals; small?: boolean }) {
  const dish = SEALS.find((d) => d.id === v._seal) ?? SEALS[0]
  const size = small ? 112 : 190
  return (
    <SealStamp tilt={num(v.tilt)} wear={num(v.wear)} inView={false}>
      <img src={`/logos/${dish.logos.seal.file}`} alt={dish.name} width={size} height={size} style={{ display: "block", width: size, height: size }} />
    </SealStamp>
  )
}

function LichDemo({ v, small }: { v: Vals; small?: boolean }) {
  const lang = useLang()
  return <LichBloc width={small ? 124 : num(v.width)} locale={v.locale === "auto" ? duo(lang) : (v.locale as "vi" | "en")} accent={str(v.accent)} />
}

const CORE: Bit[] = [
  {
    id: "telex-text", name: "TelexText", cat: "text", since: 1,
    desc: ["Text that types itself the way Vietnamese is really typed. Letters come first, then the keys that turn e into ê and ê into ệ.", "Chữ tự gõ đúng kiểu người Việt gõ Telex: chữ cái trước, rồi tới phím biến e thành ê, ê thành ệ."],
    origin: ["Telex was a telegraph code before it was a keyboard: Vietnamese sent without a single accent key. Every typewriter effect types finished letters. This one types the keys.", "Telex vốn là mã điện tín trước khi thành kiểu gõ: viết tiếng Việt mà không cần phím dấu nào. Hiệu ứng máy đánh chữ nào cũng gõ ra chữ đã hoàn chỉnh. Cái này gõ từng phím."],
    defaults: { text: "Xin chào, mình là người Việt Nam", speed: 110, keys: true, loop: true, caret: true },
    controls: [
      { k: "text", type: "text", label: ["Text", "Nội dung"] },
      { k: "speed", type: "range", min: 40, max: 320, step: 10, unit: " ms", label: ["Time per key", "Thời gian mỗi phím"] },
      { k: "keys", type: "check", label: ["Show the keys", "Hiện phím đã gõ"] },
      { k: "loop", type: "check", label: ["Start over at the end", "Gõ lại từ đầu"] },
    ],
    Demo: ({ v, small }) => (
      <TelexText text={small ? "Người Việt Nam" : str(v.text)} speed={num(v.speed)} keys={!!v.keys} loop={!!v.loop} caret={!!v.caret}
        style={{ fontSize: small ? 27 : "clamp(28px, 4.6vw, 54px)", fontWeight: 650, letterSpacing: "-.03em", lineHeight: 1.12, maxWidth: "16em" }} />
    ),
    usage: (v) => code("TelexText", "telex-text", tag("TelexText", v, CORE_BY.get("telex-text")!.defaults, ["text"])),
    props: [
      ["text", "string", "", "What gets typed. Any Vietnamese text.", "Nội dung được gõ. Tiếng Việt bất kỳ."],
      ["speed", "number", "110", "Milliseconds per key, on average.", "Số mili giây cho mỗi phím, tính trung bình."],
      ["pause", "number", "1800", "How long the finished line stays before it starts over.", "Dòng chữ gõ xong đứng yên bao lâu rồi mới gõ lại."],
      ["loop", "boolean", "true", "Start over at the end.", "Gõ lại từ đầu khi hết."],
      ["keys", "boolean", "true", "Show the keys pressed for the word being typed.", "Hiện các phím đã gõ của từ đang gõ."],
      ["caret", "boolean", "true", "Show the blinking caret.", "Hiện con trỏ nhấp nháy."],
    ],
  },
  {
    id: "money-words", name: "MoneyWords", cat: "text", since: 1,
    desc: ["An amount that counts up and reads itself out in Vietnamese words, the way a transfer slip or an invoice writes it.", "Số tiền chạy lên và tự đọc thành chữ, như trên phiếu chuyển khoản hay hoá đơn."],
    origin: ["Every Vietnamese invoice carries a line that spells the total out, and it has its own grammar: mốt, tư, lăm, linh. Northerners say nghìn and linh, southerners ngàn and lẻ.", "Hoá đơn nào ở Việt Nam cũng có dòng “bằng chữ”, và nó có ngữ pháp riêng: mốt, tư, lăm, linh. Người Bắc nói nghìn và linh, người Nam nói ngàn và lẻ."],
    defaults: { value: "1250000", dialect: "bac", duration: 1200 },
    controls: [
      { k: "value", type: "chips", label: ["Amount", "Số tiền"], options: [["45000", "45.000"], ["1250000", "1.250.000"], ["21504000", "21.504.000"], ["3000000015", "3.000.000.015"]] },
      { k: "dialect", type: "chips", label: ["Says it like", "Đọc theo giọng"], options: [["bac", "The North", "Miền Bắc"], ["nam", "The South", "Miền Nam"]] },
      { k: "duration", type: "range", min: 300, max: 3000, step: 100, unit: " ms", label: ["Time to count", "Thời gian chạy số"] },
    ],
    Demo: ({ v, small }) => (
      <MoneyWords value={small ? 1250000 : Number(v.value)} dialect={v.dialect as "bac" | "nam"} duration={num(v.duration)}
        style={{ fontSize: small ? 30 : "clamp(34px, 5.4vw, 60px)", maxWidth: small ? "8.4em" : "9.5em", textAlign: "left" }} />
    ),
    usage: (v) => code("MoneyWords", "money-words", tag("MoneyWords", { ...v, value: Number(v.value) }, { ...CORE_BY.get("money-words")!.defaults, value: 0 }, ["value"])),
    props: [
      ["value", "number", "", "The amount. It counts from the last value to the new one.", "Số tiền. Số chạy từ giá trị cũ sang giá trị mới."],
      ["duration", "number", "1200", "Milliseconds the count takes.", "Số mili giây để chạy xong."],
      ["unit", "string", '"đồng"', "Said after the number.", "Từ đọc sau con số."],
      ["symbol", "string", '"₫"', "Shown after the digits.", "Ký hiệu đứng sau dãy số."],
      ["dialect", '"bac" | "nam"', '"bac"', "nghìn and linh, or ngàn and lẻ.", "nghìn và linh, hoặc ngàn và lẻ."],
      ["wordsStyle", "CSSProperties", "", "Style of the line of words.", "Style của dòng chữ đọc số."],
    ],
  },
  {
    id: "cau-doi", name: "CauDoi", cat: "text", since: 1,
    desc: ["Two couplet banners unroll down the sides of whatever stands between them, one word under the other.", "Hai dải câu đối buông xuống hai bên nội dung ở giữa, mỗi chữ một hàng."],
    origin: ["Red couplets go up beside the door before Tết. The first line hangs on the right and the answer on the left, because the old script ran right to left.", "Câu đối đỏ được dán hai bên cửa trước Tết. Vế ra treo bên phải, vế đối treo bên trái, vì chữ xưa viết từ phải sang trái."],
    defaults: { first: "Thịt mỡ dưa hành câu đối đỏ", second: "Cây nêu tràng pháo bánh chưng xanh", duration: 1.6 },
    controls: [
      { k: "first", type: "text", label: ["First line (right)", "Vế ra (bên phải)"] },
      { k: "second", type: "text", label: ["Answering line (left)", "Vế đối (bên trái)"] },
      { k: "duration", type: "range", min: 0.6, max: 4, step: 0.2, unit: " s", label: ["Time to unroll", "Thời gian buông"] },
    ],
    Demo: ({ v, small }) => (
      <CauDoi first={str(v.first)} second={str(v.second)} duration={num(v.duration)} style={{ fontSize: small ? 10.5 : "clamp(14px, 2vw, 21px)", width: small ? 250 : "min(100%, 560px)" }}>
        <div className="text-center">
          <div style={{ fontSize: small ? 30 : "clamp(40px, 7vw, 76px)", fontWeight: 750, letterSpacing: "-.04em", lineHeight: 1 }}>Tết</div>
          <div className="mt-1 font-mono text-muted-foreground" style={{ fontSize: small ? 10 : 13 }}>Đinh Mùi · 2027</div>
        </div>
      </CauDoi>
    ),
    usage: (v) => code("CauDoi", "cau-doi", tag("CauDoi", v, CORE_BY.get("cau-doi")!.defaults, ["first", "second"], [], "<h1>Tết</h1>")),
    props: [
      ["first", "string", "", "The first line, read top to bottom. It hangs on the right.", "Vế ra, đọc từ trên xuống. Treo bên phải."],
      ["second", "string", "", "The answering line, on the left.", "Vế đối, treo bên trái."],
      ["children", "ReactNode", "", "What stands between the banners.", "Nội dung đứng giữa hai dải."],
      ["duration", "number", "1.6", "Seconds one banner takes to unroll.", "Số giây để một dải buông hết."],
      ["paper", "string", '"#b3211a"', "Colour of the paper.", "Màu giấy."],
      ["ink", "string", '"#f3cf7a"', "Colour of the words.", "Màu chữ."],
    ],
  },
  {
    id: "line-draw", name: "LineDraw", cat: "motion", since: 1,
    desc: ["A stroke drawing that draws itself, stroke after stroke, each taking time in proportion to its length.", "Hình vẽ nét tự vẽ ra, nét này nối nét kia, nét dài vẽ lâu hơn nét ngắn."],
    origin: [`The ${lines.length} vnlogos line icons are each a handful of strokes, listed in the order a hand would draw them. Give this any of them, or your own SVG.`, `${lines.length} line icon của vnlogos, mỗi cái chỉ vài nét, xếp theo đúng thứ tự tay người vẽ. Đưa vào icon nào cũng được, hoặc SVG của riêng bạn.`],
    defaults: { _icon: DRAWN[0] ?? "", duration: 2.4, overlap: 0.2 },
    controls: [
      { k: "_icon", type: "chips", label: ["Drawing", "Hình vẽ"], options: DRAWN.map((id) => [id, lineById.get(id)!.name]) },
      { k: "duration", type: "range", min: 0.6, max: 6, step: 0.2, unit: " s", label: ["Time to draw", "Thời gian vẽ"] },
      { k: "overlap", type: "range", min: 0, max: 1, step: 0.05, label: ["Overlap between strokes", "Độ gối giữa các nét"] },
    ],
    Demo: LineDrawDemo,
    usage: (v) => code("LineDraw", "line-draw", tag("LineDraw", v, CORE_BY.get("line-draw")!.defaults, [], [], "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" strokeWidth=\"1.5\">…</svg>"), `// npx vnlogos add ${str(v._icon)} --lines\n`),
    props: [
      ["children", "ReactNode", "", "An inline <svg> made of strokes.", "Một <svg> gồm các nét, đặt trực tiếp bên trong."],
      ["svg", "string", "", "Or the SVG as text, for a file you fetched. Only markup you trust.", "Hoặc SVG dạng chuỗi, cho file bạn tự tải. Chỉ dùng với nguồn tin cậy."],
      ["duration", "number", "2.4", "Seconds for the whole drawing.", "Số giây cho cả hình."],
      ["overlap", "number", "0.2", "0 waits for each stroke to finish, 1 starts them all together.", "0 là vẽ xong nét này mới tới nét kia, 1 là mọi nét cùng bắt đầu."],
      ["inView", "boolean", "true", "Start when it scrolls into view.", "Chờ cuộn tới nơi mới vẽ."],
    ],
  },
  {
    id: "seal-stamp", name: "SealStamp", cat: "motion", since: 1, stage: "st-paper",
    desc: ["Anything inside comes down like a rubber stamp: it lands hard, the ink spreads, and it prints unevenly, never the same twice.", "Thứ gì đặt bên trong cũng hạ xuống như con dấu cao su: đập mạnh, mực loang, in không đều, không lần nào giống lần nào."],
    origin: [`A red seal is what makes a Vietnamese document real. The ${dishes.length} dish seals of vnlogos are the first thing it was built for.`, `Con dấu đỏ là thứ làm cho một tờ giấy ở Việt Nam có giá trị. ${dishes.length} con dấu món ăn của vnlogos là thứ đầu tiên component này được làm ra để phục vụ.`],
    defaults: { _seal: SEALS[0]?.id ?? "", tilt: -6, wear: 0.35 },
    controls: [
      { k: "_seal", type: "chips", label: ["Seal", "Con dấu"], options: SEALS.map((d) => [d.id, d.name]) },
      { k: "tilt", type: "range", min: -20, max: 20, step: 1, unit: "°", label: ["Tilt", "Độ nghiêng"] },
      { k: "wear", type: "range", min: 0, max: 1, step: 0.05, label: ["Worn ink", "Độ mòn mực"] },
    ],
    Demo: SealDemo,
    usage: (v) => code("SealStamp", "seal-stamp", tag("SealStamp", v, CORE_BY.get("seal-stamp")!.defaults, [], [], `<img src="/logos/dishes/${str(v._seal)}-seal.svg" alt="" width={160} height={160} />`), `// npx vnlogos add ${str(v._seal)}\n`),
    props: [
      ["children", "ReactNode", "", "The seal: an image, an SVG, text in a ring.", "Con dấu: ảnh, SVG, hay chữ trong vòng tròn."],
      ["tilt", "number", "-6", "Degrees it rests at.", "Góc nghiêng khi nằm yên, tính bằng độ."],
      ["wear", "number", "0.35", "0 prints solid; towards 1 the ink misses more of the paper.", "0 là in đặc; càng gần 1 mực càng sót nhiều."],
      ["ink", "string", "rgb(170 40 28 / .55)", "Colour of the ring of ink that spreads on landing.", "Màu vòng mực loang ra lúc dấu chạm giấy."],
      ["round", "string", '"50%"', "Radius of that ring. Use a few px for a square seal.", "Bo góc của vòng mực. Dấu vuông thì dùng vài px."],
      ["multiply", "boolean", "true", "Print with multiply so the paper shows through.", "In kiểu multiply để thấy giấy bên dưới."],
      ["inView", "boolean", "true", "Start when it scrolls into view.", "Chờ cuộn tới nơi mới đóng."],
    ],
  },
  {
    id: "den-keo-quan", name: "DenKeoQuan", cat: "motion", since: 1, stage: "bg-[#1a100b]",
    desc: ["A revolving lantern. Your figures circle a paper drum lit from inside, dark in front, pale and mirrored round the back. Hover and it turns faster.", "Đèn kéo quân. Các hình của bạn chạy vòng quanh trống giấy thắp sáng từ trong: đậm khi đi phía trước, mờ và ngược chiều khi vòng ra sau. Rê chuột vào thì đèn quay nhanh hơn."],
    origin: ["The Mid-Autumn lantern has no motor. The candle heats the air, the air turns a paper wheel, and the shadows march. So here the pointer is the heat.", "Đèn kéo quân Trung thu không có mô tơ. Nến làm nóng không khí, khí nóng đẩy chong chóng giấy, và bóng người ngựa chạy vòng. Nên ở đây con trỏ chuột chính là hơi nóng."],
    defaults: { turn: 14, reverse: false, _count: 6 },
    controls: [
      { k: "turn", type: "range", min: 4, max: 40, step: 1, unit: " s", label: ["One full turn", "Một vòng quay"] },
      { k: "_count", type: "range", min: 3, max: 6, step: 1, label: ["Figures", "Số hình"] },
      { k: "reverse", type: "check", label: ["Turn the other way", "Quay ngược lại"] },
    ],
    Demo: ({ v, small }) => (
      <DenKeoQuan width={small ? 150 : 270} height={small ? 124 : 230} turn={num(v.turn)} reverse={!!v.reverse}>
        {FIGURES.slice(0, num(v._count)).map((id) => <Icon key={id} id={id} size={small ? 46 : 84} />)}
      </DenKeoQuan>
    ),
    usage: (v) => code("DenKeoQuan", "den-keo-quan", tag("DenKeoQuan", v, CORE_BY.get("den-keo-quan")!.defaults, [], [], FIGURES.slice(0, 3).map((id) => `<LineIcon icon="${id}" size={84} />`).join("\n") + "\n…"), `import { LineIcon } from "vnlogos/react";\n`),
    props: [
      ["children", "ReactNode", "", "The figures, one per child. Silhouettes in currentColor work best.", "Các hình, mỗi phần tử con là một hình. Hợp nhất là hình bóng dùng currentColor."],
      ["width", "number", "240", "Width of the paper drum, in px.", "Bề ngang trống giấy, tính bằng px."],
      ["height", "number", "220", "Height of the paper drum, in px.", "Chiều cao trống giấy, tính bằng px."],
      ["turn", "number", "14", "Seconds for one full turn.", "Số giây cho một vòng."],
      ["reverse", "boolean", "false", "Turn the other way.", "Quay ngược lại."],
      ["paper", "string", '"#f6d99a"', "Colour of the paper.", "Màu giấy."],
      ["glow", "string", '"#ffb347"', "Colour of the candle.", "Màu ánh nến."],
      ["ink", "string", '"#3a1a0c"', "Colour of the figures and the frame.", "Màu của hình và khung."],
    ],
  },
  {
    id: "water-puppet", name: "WaterPuppet", cat: "motion", since: 1, stage: "bg-[#0e2a2c] text-[#f0c15c]",
    desc: ["Content rises out of water, bobs on the surface, and its reflection ripples underneath.", "Nội dung trồi lên khỏi mặt nước, dập dềnh, và bóng của nó gợn sóng bên dưới."],
    origin: ["In water puppetry the stage is a pond. Puppets do not walk on: they come up from under the surface, on poles nobody sees.", "Sân khấu múa rối nước là một cái ao. Con rối không bước ra: nó trồi lên từ dưới mặt nước, trên những cây sào không ai thấy."],
    defaults: { duration: 1.6, depth: 0.55, ripple: 10, bob: true },
    controls: [
      { k: "duration", type: "range", min: 0.6, max: 4, step: 0.2, unit: " s", label: ["Time to rise", "Thời gian trồi lên"] },
      { k: "depth", type: "range", min: 0, max: 1, step: 0.05, label: ["Depth of the reflection", "Độ sâu của bóng"] },
      { k: "ripple", type: "range", min: 0, max: 30, step: 1, unit: " px", label: ["Ripple", "Độ gợn sóng"] },
      { k: "bob", type: "check", label: ["Keep bobbing", "Dập dềnh mãi"] },
    ],
    Demo: ({ v, small }) => (
      <WaterPuppet duration={num(v.duration)} depth={num(v.depth)} ripple={num(v.ripple)} bob={!!v.bob} water="#7fd0d6" inView={false}>
        <Icon id="ca-chep-ong-tao" size={small ? 92 : 190} />
      </WaterPuppet>
    ),
    usage: (v) => code("WaterPuppet", "water-puppet", tag("WaterPuppet", v, CORE_BY.get("water-puppet")!.defaults, [], [], `<img src="/logo.svg" alt="" width={190} />`)),
    props: [
      ["children", "ReactNode", "", "What comes out of the water. It is drawn twice, the second time as the reflection.", "Thứ trồi lên khỏi nước. Được vẽ hai lần, lần hai làm bóng."],
      ["duration", "number", "1.6", "Seconds it takes to rise.", "Số giây để trồi lên."],
      ["depth", "number", "0.55", "How much of its height the reflection keeps, 0 to 1.", "Bóng giữ lại bao nhiêu phần chiều cao, từ 0 đến 1."],
      ["ripple", "number", "10", "How strongly the reflection ripples, in px.", "Bóng gợn mạnh cỡ nào, tính bằng px."],
      ["bob", "boolean", "true", "Keep bobbing once it is up.", "Lên rồi vẫn dập dềnh."],
      ["water", "string", "currentColor", "Colour of the waterline and the rings.", "Màu của mặt nước và vòng sóng."],
      ["inView", "boolean", "true", "Start when it scrolls into view.", "Chờ cuộn tới nơi mới trồi."],
    ],
  },
  {
    id: "gach-bong", name: "GachBong", cat: "background", since: 1, fill: true,
    desc: ["A floor of patterned cement tiles. Each seed lays a different tile, and every one joins its neighbours without a seam.", "Một nền gạch bông. Mỗi seed ra một mẫu gạch khác, và viên nào cũng khớp với viên bên cạnh, không lộ mối nối."],
    origin: ["Gạch bông came with the French and stayed: the floors of Saigon villas, Chợ Lớn shophouses and Hội An merchants' homes. Four palettes are named after where you still find them.", "Gạch bông theo người Pháp vào rồi ở lại: nền biệt thự Sài Gòn, nhà phố Chợ Lớn, nhà buôn Hội An. Bốn bảng màu mang tên những nơi vẫn còn thấy chúng."],
    defaults: { seed: 7, colors: "saigon", size: 96, grout: 1, drift: 0 },
    controls: [
      { k: "seed", type: "range", min: 1, max: 60, step: 1, label: ["Tile", "Mẫu gạch"] },
      { k: "colors", type: "chips", label: ["Palette", "Bảng màu"], options: PALETTES },
      { k: "size", type: "range", min: 40, max: 200, step: 4, unit: " px", label: ["Tile size", "Cỡ viên gạch"] },
      { k: "grout", type: "range", min: 0, max: 4, step: 0.5, unit: " px", label: ["Grout", "Mạch vữa"] },
      { k: "drift", type: "range", min: 0, max: 40, step: 2, unit: " s", label: ["Drift (0 is still)", "Trôi (0 là đứng yên)"] },
    ],
    Demo: ({ v, small }) => <GachBong seed={num(v.seed)} colors={v.colors as keyof typeof TILE_PALETTES} size={small ? 66 : num(v.size)} grout={num(v.grout)} drift={num(v.drift)} style={{ position: "absolute", inset: 0 }} />,
    usage: (v) => code("GachBong", "gach-bong", tag("GachBong", v, CORE_BY.get("gach-bong")!.defaults, [], ["className=\"min-h-96\""], "<h1>Sài Gòn, 1930</h1>")),
    props: [
      ["seed", "number", "7", "Which tile. Any whole number.", "Mẫu gạch nào. Số nguyên bất kỳ."],
      ["size", "number", "96", "Size of one tile, in px.", "Cỡ một viên gạch, tính bằng px."],
      ["colors", "TileColors | string", '"saigon"', "Ground and three pattern colours, or saigon, hoian, cholon, hue.", "Màu nền và ba màu hoa văn, hoặc saigon, hoian, cholon, hue."],
      ["grout", "number", "1", "Width of the line between tiles, in px.", "Bề rộng mạch vữa, tính bằng px."],
      ["drift", "number", "0", "Seconds for the floor to slide by one tile. 0 keeps it still.", "Số giây để nền trôi qua một viên. 0 là đứng yên."],
      ["children", "ReactNode", "", "Content laid over the tiles.", "Nội dung đặt lên trên nền gạch."],
      ["tileDataUri()", "(seed, colors) => string", "", "The same tile as a data URI, for background-image in plain CSS.", "Cũng viên gạch đó ở dạng data URI, để dùng làm background-image trong CSS thường."],
    ],
  },
  {
    id: "day-dien", name: "DayDien", cat: "background", since: 1, fill: true,
    desc: ["Power lines over a Vietnamese street. Cables sag and sway, spare coils and meter boxes hang on the poles, and the sparrows take off when the pointer comes close.", "Dây điện trên phố Việt. Dây võng xuống và đung đưa, cuộn dây thừa với hộp công tơ treo trên cột, và bầy sẻ bay đi khi con trỏ tới gần."],
    origin: ["Look up on any street in Hà Nội or Sài Gòn. Nobody designed it, everybody recognises it. It makes a good top edge for a page or a line between two sections.", "Cứ ngước lên ở bất kỳ con phố nào của Hà Nội hay Sài Gòn. Không ai thiết kế, nhưng ai cũng nhận ra. Hợp làm mép trên của trang, hay vạch ngăn giữa hai phần."],
    defaults: { lines: 14, birds: 4, wind: 1, seed: 3, height: 220 },
    controls: [
      { k: "lines", type: "range", min: 3, max: 30, step: 1, label: ["Cables", "Số dây"] },
      { k: "birds", type: "range", min: 0, max: 9, step: 1, label: ["Sparrows", "Số chim sẻ"] },
      { k: "wind", type: "range", min: 0, max: 2, step: 0.1, label: ["Wind", "Gió"] },
      { k: "seed", type: "range", min: 1, max: 40, step: 1, label: ["Hang them differently", "Mắc dây kiểu khác"] },
    ],
    Demo: ({ v, small }) => <DayDien lines={small ? 9 : num(v.lines)} birds={small ? 3 : num(v.birds)} wind={num(v.wind)} seed={num(v.seed)} height={small ? 200 : 380} style={{ position: "absolute", inset: 0 }} />,
    usage: (v) => code("DayDien", "day-dien", tag("DayDien", v, CORE_BY.get("day-dien")!.defaults, [], ["className=\"text-neutral-800\""])),
    props: [
      ["lines", "number", "14", "How many cables.", "Số sợi dây."],
      ["birds", "number", "4", "Sparrows on the wire.", "Số chim sẻ đậu trên dây."],
      ["wind", "number", "1", "0 is a still day, 1 a breeze, 2 before the rain.", "0 là trời đứng gió, 1 là gió nhẹ, 2 là sắp mưa."],
      ["height", "number", "220", "Height in px. The width follows the container.", "Chiều cao tính bằng px. Bề ngang theo khung chứa."],
      ["seed", "number", "3", "A different seed hangs the cables differently.", "Seed khác thì dây mắc khác."],
      ["color", "string", "currentColor", "Colour of everything.", "Màu của tất cả."],
    ],
  },
  {
    id: "khoi-nhang", name: "KhoiNhang", cat: "background", since: 1, fill: true, stage: "bg-[#120d0a] text-[#e8dcc6]",
    desc: ["Incense smoke. Thin ribbons rise straight from each stick, loosen, curl, and bend away from the pointer.", "Khói nhang. Từng sợi mảnh bốc thẳng lên từ que nhang, rồi lỏng ra, uốn lượn, và dạt đi khi con trỏ lại gần."],
    origin: ["Three sticks on the altar on the first and the fifteenth of the lunar month. The smoke is straight for a hand's width, then it does what it wants.", "Ba nén nhang trên bàn thờ ngày mùng một và ngày rằm. Khói đi thẳng chừng một gang tay, rồi muốn bay đâu thì bay."],
    defaults: { sticks: 3, speed: 1, spread: 0.12, ember: true },
    controls: [
      { k: "sticks", type: "range", min: 1, max: 7, step: 1, label: ["Sticks", "Số nén nhang"] },
      { k: "speed", type: "range", min: 0.2, max: 3, step: 0.1, label: ["Speed", "Tốc độ"] },
      { k: "spread", type: "range", min: 0.02, max: 0.3, step: 0.01, label: ["Width of the curls", "Độ toả của khói"] },
      { k: "ember", type: "check", label: ["Draw the sticks", "Vẽ que nhang"] },
    ],
    Demo: ({ v, small }) => <KhoiNhang sticks={small ? 3 : num(v.sticks)} speed={num(v.speed)} spread={num(v.spread)} ember={!!v.ember} style={{ position: "absolute", inset: 0 }} />,
    usage: (v) => code("KhoiNhang", "khoi-nhang", tag("KhoiNhang", v, CORE_BY.get("khoi-nhang")!.defaults, [], ["className=\"min-h-screen bg-stone-950 text-stone-200\""], "<h1>Giỗ Tổ Hùng Vương</h1>")),
    props: [
      ["sticks", "number", "3", "How many incense sticks.", "Số nén nhang."],
      ["color", "string", "", "Colour of the smoke. Defaults to the text colour.", "Màu khói. Mặc định theo màu chữ."],
      ["speed", "number", "1", "How fast the smoke rises.", "Khói bốc nhanh cỡ nào."],
      ["spread", "number", "0.12", "How wide the curls get, as a share of the width.", "Khói toả rộng bao nhiêu, tính theo bề ngang."],
      ["ember", "boolean", "true", "Draw the sticks and their glowing tips.", "Vẽ que nhang và đốm lửa đầu que."],
      ["children", "ReactNode", "", "Content shown in front of the smoke.", "Nội dung hiện phía trước làn khói."],
    ],
  },
  {
    id: "lich-bloc", name: "LichBloc", cat: "component", since: 1,
    desc: ["The tear-off wall calendar. One day a page, with the lunar date and the can chi names worked out for it. Tap and the page rips off.", "Cuốn lịch bloc treo tường. Mỗi ngày một tờ, có ngày âm và can chi tính sẵn. Bấm vào là tờ lịch bị xé đi."],
    origin: ["Someone in every Vietnamese house tears a page each morning. The lunar date is not looked up: it is computed here with Hồ Ngọc Đức's algorithm, leap months and all.", "Nhà nào ở Việt Nam cũng có người xé một tờ lịch mỗi sáng. Ngày âm ở đây không tra bảng: nó được tính bằng thuật toán của Hồ Ngọc Đức, có cả tháng nhuận."],
    defaults: { width: 230, locale: "auto", accent: "#c0261c" },
    controls: [
      { k: "width", type: "range", min: 150, max: 300, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
      { k: "locale", type: "chips", label: ["Language", "Ngôn ngữ"], options: [["auto", "Page", "Theo trang"], ["vi", "Tiếng Việt"], ["en", "English"]] },
      { k: "accent", type: "color", label: ["Sunday colour", "Màu Chủ nhật"], options: ["#c0261c", "#1f5fa8", "#1f7a4d", "#93650f"] },
    ],
    Demo: LichDemo,
    usage: (v) => code("LichBloc", "lich-bloc", tag("LichBloc", { ...v, locale: v.locale === "auto" ? "vi" : v.locale }, { ...CORE_BY.get("lich-bloc")!.defaults, locale: "vi" }, [], ["onTear={(day) => console.log(day)}"])),
    props: [
      ["date", "Date", "today", "The day on top.", "Ngày nằm trên cùng."],
      ["onTear", "(date: Date) => void", "", "Called with the new top day after a page is torn off.", "Được gọi với ngày mới sau khi xé một tờ."],
      ["width", "number", "230", "Width in px.", "Bề ngang tính bằng px."],
      ["locale", '"vi" | "en"', '"vi"', "Language of the month and weekday.", "Ngôn ngữ của tháng và thứ."],
      ["accent", "string", '"#c0261c"', "Colour of Sundays and of the header.", "Màu của Chủ nhật và dòng đầu trang."],
      ["paper, ink", "string", "", "Colours of the page and the text.", "Màu giấy và màu chữ."],
      ["toLunar()", "(date) => LunarDate", "", "The lunar date of a solar day, exported for your own use.", "Ngày âm của một ngày dương, xuất ra để bạn dùng riêng."],
    ],
  },
]

const CORE_BY = new Map(CORE.map((b) => [b.id, b]))

// Everything else lives in entries/: <id>.meta.ts (listed everywhere, loaded up front) and
// <id>.tsx (the demo, loaded when it is about to be shown).
const metaFiles = import.meta.glob<Meta>("./entries/*.meta.ts", { eager: true, import: "default" })
const bodyFiles: Record<string, (() => Promise<Body>) | undefined> = import.meta.glob<Body>("./entries/*.tsx", { import: "default" })

const order = new Map(CATS.map(([c], i) => [c, i]))
/** Every component, by kind and then by name. */
// A listing whose demo file is not written yet stays out until it is.
export const METAS: Meta[] = [...CORE.map(({ id, name, cat, since, desc }) => ({ id, name, cat, since, desc })), ...Object.values(metaFiles).filter((m) => bodyFiles[`./entries/${m.id}.tsx`])]
  .sort((a, b) => order.get(a.cat)! - order.get(b.cat)! || a.name.localeCompare(b.name))
export const BY = new Map(METAS.map((m) => [m.id, m]))

const loaded = new Map<string, Promise<Bit>>()
/** The whole entry for a component: its listing and its demo. */
export function loadBit(id: string): Promise<Bit> {
  let hit = loaded.get(id)
  if (!hit) {
    const core = CORE_BY.get(id)
    const file = bodyFiles[`./entries/${id}.tsx`]
    hit = core ? Promise.resolve(core) : file ? file().then((body) => ({ ...BY.get(id)!, ...body })) : Promise.reject(new Error(`No Studio entry for ${id}`))
    loaded.set(id, hit)
  }
  return hit
}

/** The entry once it has loaded, null before that. Pass `on: false` to hold the download back. */
export function useBit(id: string, on = true): Bit | null {
  const [bit, setBit] = useState<Bit | null>(null)
  useEffect(() => {
    if (!on) return
    let live = true
    void loadBit(id).then((b) => { if (live) setBit(b) })
    return () => { live = false }
  }, [id, on])
  return bit
}

const views = new Map<string, ReturnType<typeof lazy>>()
/** A component that renders `View` with the loaded entry. It suspends, so the server waits for it too. */
export function bitView(id: string, View: (p: { bit: Bit }) => ReactNode) {
  let hit = views.get(id)
  if (!hit) {
    hit = lazy(async () => { const bit = await loadBit(id); return { default: () => <View bit={bit} /> } })
    views.set(id, hit)
  }
  return hit
}

/** The URL the shadcn CLI installs a Studio component from. */
export const registryUrl = (id: string) => `https://vnlogos.com/r/studio/${id}.json`
