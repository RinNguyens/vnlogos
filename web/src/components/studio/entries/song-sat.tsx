import { SongSat, type GrilleMotif } from "@/bits/song-sat"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { motif: "nang", size: 96, stroke: 3, shadow: true }

const body: Body = {
  origin: ["Houses built in Saigon in the middle of the last century have window and door grilles bent from flat iron bar: suns in a corner, scrolls, diamonds, waves. Each one was made by a local welder, and together they are a pattern book that still lines the alleys.", "Nhà xây ở Sài Gòn giữa thế kỷ trước hay có song cửa uốn từ sắt dẹt: mặt trời ở góc, móc uốn, quả trám, lượn sóng. Mỗi bộ là tay nghề của một ông thợ hàn trong xóm, gom lại thành cả một cuốn mẫu hoa văn vẫn còn đầy trong các con hẻm."],
  defaults,
  controls: [
    { k: "motif", type: "chips", label: ["Motif", "Kiểu song"], options: [["nang", "Sunburst", "Tia nắng"], ["moc", "Curls", "Móc uốn"], ["tram", "Diamonds", "Quả trám"], ["song", "Waves", "Lượn sóng"]] },
    { k: "size", type: "range", min: 48, max: 160, step: 8, unit: " px", label: ["Panel size", "Cỡ một ô"] },
    { k: "stroke", type: "range", min: 1, max: 6, step: 0.5, unit: " px", label: ["Bar thickness", "Độ dày thanh sắt"] },
    { k: "shadow", type: "check", label: ["Shadow on the wall", "Đổ bóng lên tường"] },
  ],
  Demo: ({ v, small }) => <SongSat motif={str(v.motif) as GrilleMotif} size={small ? 56 : num(v.size)} stroke={small ? 2 : num(v.stroke)} shadow={v.shadow === true} style={{ position: "absolute", inset: 0 }} />,
  stage: "bg-[#e6c76f] text-[#27433f]",
  fill: true,
  usage: (v) => code("SongSat", "song-sat", tag("SongSat", v, defaults, ["motif"], ['className="min-h-96 text-[#27433f]"'])),
  props: [
    ["motif", '"nang" | "moc" | "tram" | "song"', "", "Sunburst, curls, diamonds or waves. Wins over seed.", "Tia nắng, móc uốn, quả trám hay lượn sóng. Được ưu tiên hơn seed."],
    ["seed", "number", "0", "Any whole number picks a motif, and whether it is mirrored.", "Một số nguyên bất kỳ để chọn kiểu song và có lật ngang hay không."],
    ["size", "number", "96", "Size of one panel in px.", "Cỡ một ô song, tính bằng px."],
    ["color", "string", '"currentColor"', "Colour of the iron.", "Màu sắt."],
    ["stroke", "number", "3", "Thickness of the bar in px.", "Độ dày thanh sắt, tính bằng px."],
    ["shadow", "boolean", "true", "A soft shadow on the wall behind.", "Đổ bóng nhẹ lên bức tường phía sau."],
    ["children", "ReactNode", "", "Content laid over the grille.", "Nội dung đặt trên lớp song sắt."],
  ],
}
export default body
