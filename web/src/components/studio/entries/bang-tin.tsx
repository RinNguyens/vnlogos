import { BangTin } from "@/bits/bang-tin"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { title: "BẢNG TIN", noteWidth: 150, tilt: 4, seed: 2, board: "#2f5f49" }

const notes: [head: string, text: string][] = [
  ["Thông báo", "Họp tổ dân phố lúc 19 giờ 30 tối thứ Bảy tại nhà văn hoá."],
  ["Lịch cắt điện", "Chủ nhật, từ 7 giờ đến 11 giờ, để sửa đường dây."],
  ["Tìm mèo lạc", "Mèo mướp, cổ đeo chuông đỏ. Ai thấy xin gọi 0900 000 000."],
  ["Lớp học vẽ", "Sáng thứ Bảy hằng tuần cho các cháu thiếu nhi. Miễn phí."],
]

const body: Body = {
  origin: ["Every residential block, school and apartment lobby has a bảng tin: a framed board under a red header where the power-cut schedule, the meeting notice and somebody's lost-cat flyer are pinned side by side, never quite straight. It suits a set of announcements, changelog entries or testimonials that should look posted by people, not laid out by a grid.", "Tổ dân phố, trường học, sảnh chung cư nào cũng có một cái bảng tin: tấm bảng đóng khung dưới hàng chữ đỏ, nơi lịch cắt điện, giấy mời họp và tờ tìm mèo lạc được ghim cạnh nhau, chẳng tờ nào ngay ngắn. Một loạt thông báo, ghi chú cập nhật hay lời nhận xét của khách đặt lên đó sẽ giống do người dán lên chứ không phải do lưới xếp ra."],
  defaults,
  controls: [
    { k: "title", type: "text", label: ["Header", "Chữ trên bảng"] },
    { k: "noteWidth", type: "range", min: 110, max: 220, step: 5, unit: " px", label: ["Sheet width", "Bề ngang tờ giấy"] },
    { k: "tilt", type: "range", min: 0, max: 10, step: 0.5, unit: "°", label: ["Tilt", "Độ nghiêng"] },
    { k: "seed", type: "range", min: 1, max: 20, step: 1, label: ["Seed", "Seed"] },
    { k: "board", type: "color", label: ["Felt", "Màu nỉ"], options: ["#2f5f49", "#274a6b", "#8a5a34", "#5a2f3a"] },
  ],
  Demo: ({ v, small }) => (
    <div style={{ width: small ? 236 : "min(100%, 720px)", fontSize: small ? 7 : 14 }}>
      <BangTin title={str(v.title)} noteWidth={small ? 62 : num(v.noteWidth)} tilt={num(v.tilt)} seed={num(v.seed)} board={str(v.board)}>
        {notes.slice(0, small ? 3 : 4).map(([head, text]) => (
          <div key={head} style={{ fontSize: ".9em", lineHeight: 1.4 }}>
            <strong style={{ display: "block", marginBottom: ".2em", fontSize: "1.05em", color: "#b3211a" }}>{head}</strong>
            {text}
          </div>
        ))}
      </BangTin>
    </div>
  ),
  usage: (v) => code("BangTin", "bang-tin", tag("BangTin", v, defaults, [], [], "<p>Họp tổ dân phố lúc 19 giờ 30 tối thứ Bảy.</p>\n<p>Chủ nhật cắt điện từ 7 giờ đến 11 giờ.</p>\n<p>Tìm mèo lạc: mèo mướp, cổ đeo chuông đỏ.</p>")),
  props: [
    ["children", "ReactNode", "", "The notices. Each child becomes one pinned sheet.", "Các tờ thông báo. Mỗi phần tử con thành một tờ giấy ghim."],
    ["title", "string", '"BẢNG TIN"', 'The words on the red header. Pass "" for none.', 'Chữ trên biển đỏ. Truyền "" để bỏ.'],
    ["noteWidth", "number | string", "150", "Width of a sheet.", "Bề ngang một tờ giấy."],
    ["tilt", "number", "4", "The most a sheet leans, in degrees.", "Tờ giấy nghiêng nhiều nhất bao nhiêu độ."],
    ["seed", "number", "2", "A different seed pins the sheets differently.", "Đổi seed thì giấy được ghim theo kiểu khác."],
    ["board", "string", '"#2f5f49"', "Colour of the felt.", "Màu mặt nỉ."],
    ["frame", "string", '"#7b4b27"', "Colour of the wooden frame.", "Màu khung gỗ."],
    ["accent", "string", '"#c8201a"', "Colour of the header.", "Màu biển chữ."],
    ["papers", "string[]", "", "Colours of the sheets, used in a shuffled order.", "Các màu giấy, dùng theo thứ tự xáo trộn."],
  ],
}
export default body
