import { useState } from "react"
import { TrongHoi, type DrumHit } from "@/bits/trong-hoi"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 180, color: "#b3241b", gold: "#e3b04b", words: true }

function Play({ v, small }: { v: Vals; small?: boolean }) {
  const [last, setLast] = useState<{ hit: DrumHit; n: number } | null>(null)
  return (
    <div className="flex flex-col items-center gap-3">
      <TrongHoi size={small ? 112 : num(v.size)} color={str(v.color)} gold={str(v.gold)} words={!!v.words} onBeat={(hit, n) => setLast({ hit, n })} />
      {!small && (
        <p className="m-0 text-sm tabular-nums opacity-70" aria-live="polite">
          {last ? `${last.hit === "tung" ? "Tùng" : "Cắc"} · ${last.n}` : "\u00a0"}
        </p>
      )}
    </div>
  )
}

const body: Body = {
  origin: ["Every village communal house keeps a big drum for its festival. The drummer plays the hide for the deep tùng and the wooden rim for the dry cắc, and the rhythm of the two calls the village together.", "Đình làng nào cũng có một chiếc trống lớn cho ngày hội. Người đánh trống gõ vào mặt da cho tiếng tùng trầm, gõ vào tang gỗ cho tiếng cắc khô, và nhịp tùng cắc ấy gọi cả làng về."],
  defaults,
  stage: "bg-[#160d09] text-[#f1e3c8]",
  controls: [
    { k: "size", type: "range", min: 120, max: 260, step: 10, unit: " px", label: ["Size", "Kích thước"] },
    { k: "color", type: "color", label: ["Lacquer", "Màu sơn"], options: ["#b3241b", "#8f1d16", "#5b2a1a", "#a0522d"] },
    { k: "gold", type: "color", label: ["Gold", "Màu vàng"], options: ["#e3b04b", "#f0c96a", "#d39a2c", "#efe2c2"] },
    { k: "words", type: "check", label: ["Show the sound", "Hiện tiếng trống"] },
  ],
  Demo: ({ v, small }) => <Play v={v} small={small} />,
  usage: (v) => code("TrongHoi", "trong-hoi", tag("TrongHoi", v, defaults, [], ["onBeat={(hit, n) => console.log(hit, n)}"])),
  props: [
    ["onBeat", '(hit: "tung" | "cac", count: number) => void', "", "Called on every beat with where the stick landed and how many beats so far.", "Được gọi sau mỗi tiếng trống, kèm chỗ dùi rơi và đã đánh bao nhiêu tiếng."],
    ["size", "number", "180", "Width in px. The drum is as tall as it is wide.", "Bề ngang tính bằng px. Trống cao bằng ngang."],
    ["color", "string", '"#b3241b"', "Lacquer of the drum body.", "Màu sơn thân trống."],
    ["skin", "string", '"#e8d1a0"', "Colour of the buffalo hide on top.", "Màu mặt da trâu."],
    ["gold", "string", '"#e3b04b"', "Colour of the bands, the studs and the rings of sound.", "Màu đai, đinh trống và các vòng âm thanh."],
    ["words", "boolean", "true", "Float the sound of each beat above the drum.", "Cho chữ tùng, cắc bay lên sau mỗi tiếng."],
    ["ariaLabel", "string", '"Đánh trống"', "What a screen reader says for the drum.", "Câu trình đọc màn hình đọc cho chiếc trống."],
  ],
}
export default body
