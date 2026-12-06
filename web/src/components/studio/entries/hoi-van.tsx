import { HoiVan } from "@/bits/hoi-van"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { cell: 20, thickness: 2, duration: 2.4, color: "#c9a15a" }

const body: Body = {
  origin: ["Hồi văn is the line that keeps turning back on itself, run as a border round altars, door panels, the lips of ceramics and the frames of old woodblock pages. It is drawn without lifting the hand, so on a page it can be exactly that: one stroke that travels round your content and closes.", "Hồi văn là đường kỷ hà gấp khúc quay đi quay lại, chạy viền quanh bàn thờ, ô cửa, miệng đồ gốm và khung trang sách in mộc bản. Nó vốn là một nét liền không nhấc tay, nên lên trang web cũng làm đúng như thế: một nét đi một vòng quanh nội dung rồi khép lại."],
  defaults,
  controls: [
    { k: "cell", type: "range", min: 12, max: 36, step: 2, unit: " px", label: ["Size of a key", "Cỡ một ô hồi văn"] },
    { k: "thickness", type: "range", min: 1, max: 4, step: 0.5, unit: " px", label: ["Thickness", "Độ dày nét"] },
    { k: "duration", type: "range", min: 0.6, max: 6, step: 0.2, unit: " s", label: ["Time to draw", "Thời gian vẽ"] },
    { k: "color", type: "color", label: ["Colour", "Màu"], options: ["#c9a15a", "#e8dcc6", "#c0553a", "#6fa58c"] },
  ],
  Demo: ({ v, small }) => {
    const cell = small ? 12 : num(v.cell), thickness = small ? 1.5 : num(v.thickness)
    return (
      // A new key replays the drawing whenever a control changes.
      <HoiVan key={`${cell}-${thickness}-${v.duration}`} cell={cell} thickness={thickness} duration={num(v.duration)} color={str(v.color)} gap={small ? 8 : 16} inView={false}>
        <div className="text-center" style={{ minWidth: small ? 96 : 200 }}>
          <div style={{ fontSize: small ? 15 : 26, fontWeight: 700, letterSpacing: ".04em" }}>Vạn sự như ý</div>
          {!small && <div style={{ fontSize: 13, opacity: 0.7, marginTop: 6 }}>An khang thịnh vượng</div>}
        </div>
      </HoiVan>
    )
  },
  usage: (v) => code("HoiVan", "hoi-van", tag("HoiVan", v, defaults, ["color"], [], "<h2>Vạn sự như ý</h2>\n<p>An khang thịnh vượng</p>")),
  props: [
    ["children", "ReactNode", "", "What the border goes around.", "Nội dung nằm trong khung."],
    ["color", "string", '"currentColor"', "Colour of the line.", "Màu nét vẽ."],
    ["thickness", "number", "2", "Thickness of the line in px.", "Độ dày nét, tính bằng px."],
    ["cell", "number", "20", "Length of one key in px. The band is four fifths of this deep.", "Chiều dài một ô hồi văn, tính bằng px. Dải viền dày bằng bốn phần năm số này."],
    ["gap", "number", "14", "Space between the border and the content in px.", "Khoảng hở giữa viền và nội dung, tính bằng px."],
    ["duration", "number", "2.4", "Seconds the line takes to go all the way round.", "Số giây để nét vẽ đi hết một vòng."],
    ["inView", "boolean", "true", "Start when it scrolls into view. false starts straight away.", "Cuộn tới mới bắt đầu vẽ. false là vẽ ngay."],
    ["exported", "fretPath(w, h, cell)", "", "Path data for a key-fret frame of any size.", "Dữ liệu path của khung hồi văn với kích thước bất kỳ."],
  ],
}
export default body
