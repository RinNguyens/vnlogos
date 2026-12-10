import { ManTre } from "@/bits/man-tre"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { slat: 4, wind: 1, color: "#c9a35c" }

const body: Body = {
  origin: ["A blind of thin bamboo slats hangs on the veranda or in the doorway of many Vietnamese houses and cafés. It cuts the glare and still lets the air and a little of the view through, and it is rolled up by hand and tied when the sun has gone.", "Mành tre treo ở hiên hay ở cửa của nhiều ngôi nhà, quán cà phê. Nó che bớt nắng mà gió vẫn qua, người bên trong vẫn thấy lờ mờ bên ngoài; hết nắng thì cuốn lên, buộc lại."],
  defaults,
  controls: [
    { k: "slat", type: "range", min: 2, max: 8, step: 1, unit: " px", label: ["Slat thickness", "Độ dày nan"] },
    { k: "wind", type: "range", min: 0, max: 2, step: 0.25, label: ["Wind", "Gió"] },
    { k: "color", type: "color", label: ["Bamboo", "Màu tre"], options: ["#c9a35c", "#a9793f", "#e0c890", "#6f5237"] },
  ],
  Demo: ({ v, small }) => (
    <ManTre slat={small ? 3 : num(v.slat)} wind={num(v.wind)} color={str(v.color)} style={{ width: small ? 200 : "min(100%, 420px)", height: small ? 150 : 280, background: "linear-gradient(180deg, #9fd0e6, #dff0d6 60%, #7fae6a)", color: "#17342a" }}>
      <div style={{ height: "100%", display: "grid", placeItems: "center", textAlign: "center", fontSize: small ? 12 : 16, lineHeight: 1.4 }}>
        <div>
          <div style={{ fontSize: "1.9em", fontWeight: 800, letterSpacing: "-.02em" }}>Hiên nhà</div>
          <div>Trà đá, ghế mây, gió đồng</div>
        </div>
      </div>
    </ManTre>
  ),
  usage: (v) => code("ManTre", "man-tre", tag("ManTre", v, defaults, [], [], "<h2>Hiên nhà</h2>\n<p>Trà đá, ghế mây, gió đồng</p>")),
  props: [
    ["children", "ReactNode", "", "What is behind the blind. It shows faintly through the gaps.", "Thứ nằm sau mành, nhìn lờ mờ qua khe nan."],
    ["open", "boolean", "", "Controlled state. Leave it out and the blind rolls on click.", "Trạng thái do bạn giữ. Bỏ trống thì bấm là mành tự cuốn."],
    ["defaultOpen", "boolean", "false", "Start rolled up.", "Cuốn sẵn lên từ đầu."],
    ["onOpenChange", "(open: boolean) => void", "", "Called when the blind rolls up or comes down.", "Được gọi khi mành cuốn lên hoặc thả xuống."],
    ["color", "string", '"#c9a35c"', "Colour of the bamboo.", "Màu nan tre."],
    ["thread", "string", '"#5e4326"', "Colour of the binding threads and the rail.", "Màu dây đan và thanh treo."],
    ["slat", "number", "4", "Thickness of one slat in px.", "Độ dày một nan, tính bằng px."],
    ["wind", "number", "1", "0 is a still room, 1 a breeze, 2 a draught.", "0 là lặng gió, 1 là gió nhẹ, 2 là gió lùa."],
    ["seed", "number", "1", "A different seed shades and knots the slats differently.", "Đổi số này thì sắc độ và mắt tre trên nan đổi theo."],
    ["ariaLabel", "string", '"Mành tre"', "What a screen reader says for the blind.", "Câu trình đọc màn hình đọc cho tấm mành."],
  ],
}
export default body
