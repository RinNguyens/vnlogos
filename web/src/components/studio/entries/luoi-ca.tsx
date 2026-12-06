import { LuoiCa } from "@/bits/luoi-ca"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { radius: 110, rings: 9, spokes: 28, every: 5 }

const body: Body = {
  origin: ["A cast net (chài) is thrown from the bow of a small boat or from the bank: it leaves the hand as a bundle and opens into a full circle before it touches the water, then the lead weights on the rim pull it closed. It makes a click on an empty area feel like something happened.", "Chài được quăng từ mũi ghe hay từ trên bờ: rời tay còn là một nắm, bung thành vòng tròn trước khi chạm nước, rồi hàng chì quanh miệng kéo lưới túm lại. Dùng nó thì một cú bấm vào khoảng trống cũng có hồi đáp."],
  defaults,
  fill: true,
  stage: "bg-[radial-gradient(circle_at_30%_20%,#2f6f73,#123b46)] text-[#f1ead6]",
  controls: [
    { k: "radius", type: "range", min: 40, max: 220, step: 5, unit: " px", label: ["Radius of the net", "Bán kính lưới"] },
    { k: "rings", type: "range", min: 4, max: 16, step: 1, label: ["Rings of mesh", "Số vòng mắt lưới"] },
    { k: "spokes", type: "range", min: 12, max: 48, step: 2, label: ["Meshes around the rim", "Số mắt quanh miệng lưới"] },
    { k: "every", type: "range", min: 0, max: 12, step: 1, unit: " s", label: ["Casts on its own every (0 is never)", "Tự quăng mỗi (0 là không)"] },
  ],
  Demo: ({ v, small }) => (
    <LuoiCa radius={small ? 62 : num(v.radius)} rings={small ? 6 : num(v.rings)} spokes={small ? 20 : num(v.spokes)} every={num(v.every)} style={{ position: "absolute", inset: 0 }}>
      {!small && <p className="absolute inset-x-0 bottom-4 text-center text-sm opacity-60">Bấm vào mặt nước để quăng lưới</p>}
    </LuoiCa>
  ),
  usage: (v) => code("LuoiCa", "luoi-ca", tag("LuoiCa", v, defaults, [], ["className=\"min-h-96 bg-teal-900 text-amber-50\""], "<h1>Chợ cá sáng nay</h1>")),
  props: [
    ["children", "ReactNode", "", "What the net is cast over. Its box is the water.", "Nội dung bên dưới lưới. Khung của nó là mặt nước."],
    ["color", "string", "", "Colour of the cord. Defaults to the text colour.", "Màu dây lưới. Mặc định theo màu chữ."],
    ["radius", "number", "110", "Radius of the open net in px. It never grows past the box.", "Bán kính lưới khi bung, tính bằng px. Không bao giờ vượt quá khung."],
    ["rings", "number", "9", "Rings of mesh from the centre to the rim.", "Số vòng mắt lưới từ tâm ra miệng."],
    ["spokes", "number", "28", "Meshes around the rim.", "Số mắt lưới quanh miệng."],
    ["every", "number", "5", "Seconds between casts it makes on its own. 0 waits for a click.", "Số giây giữa hai lần tự quăng. 0 là chờ người bấm."],
    ["label", "string", '"Quăng lưới"', "Text of the keyboard button, which casts at the centre.", "Chữ trên nút dành cho bàn phím, quăng lưới vào giữa khung."],
  ],
}
export default body
