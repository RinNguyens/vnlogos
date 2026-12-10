import { KimTien } from "@/bits/kim-tien"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 60, sweep: 6, color: "#b8893a", ground: "#3d0f10" }

const body: Body = {
  origin: ["Kim tiền means gold coins. Circles overlap so that each one shows the square hole of an old cash coin in its middle, and the pattern runs on without an end, which is the wish it carries: money that does not run out. It is cut into brick vents, window grilles and furniture panels, and suits a pricing page or a Tết promotion for the same reason.", "Kim tiền nghĩa là đồng tiền vàng. Các vòng tròn lồng vào nhau sao cho giữa mỗi vòng hiện ra lỗ vuông của đồng tiền xưa, và hoa văn cứ thế nối dài không dứt, đúng như lời cầu chúc nó mang theo: tiền của không bao giờ cạn. Người ta đục hoa văn này trên ô gạch thông gió, song cửa, ván tủ; đặt lên trang bảng giá hay khuyến mãi Tết cũng hợp vì lẽ ấy."],
  defaults,
  controls: [
    { k: "size", type: "range", min: 36, max: 120, step: 4, unit: " px", label: ["Size of a coin", "Cỡ một đồng tiền"] },
    { k: "sweep", type: "range", min: 0, max: 12, unit: " s", label: ["Seconds between sweeps", "Số giây giữa hai lần quét sáng"] },
    { k: "color", type: "color", label: ["Lattice", "Màu hoa văn"], options: ["#b8893a", "#e8dcc6", "#c0553a"] },
    { k: "ground", type: "color", label: ["Ground", "Màu nền"], options: ["#3d0f10", "#10231d", "#141a2e", "#1a1513"] },
  ],
  fill: true,
  Demo: ({ v, small }) => <KimTien size={small ? 38 : num(v.size)} sweep={num(v.sweep)} color={str(v.color)} ground={str(v.ground)} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("KimTien", "kim-tien", tag("KimTien", v, defaults, [], ['className="min-h-96"'], "<h1>Tấn tài tấn lộc</h1>")),
  props: [
    ["size", "number", "60", "Diameter of one coin in px.", "Đường kính một đồng tiền, tính bằng px."],
    ["color", "string", '"#b8893a"', "Colour of the lattice.", "Màu hoa văn."],
    ["ground", "string", '"#3d0f10"', "Colour behind it.", "Màu nền."],
    ["glow", "string", '"#ffe7a3"', "Colour of the light that sweeps across.", "Màu vệt sáng lướt qua."],
    ["sweep", "number", "6", "Seconds between sweeps. 0 for no light.", "Số giây giữa hai lần quét sáng. 0 là tắt."],
    ["children", "ReactNode", "", "Content laid over the lattice.", "Nội dung đặt trên nền."],
    ["exported", "coinTile(line, ground)", "", "One repeat as SVG markup on a 100 × 100 square.", "Một ô lặp dưới dạng mã SVG trên ô vuông 100 × 100."],
  ],
}
export default body
