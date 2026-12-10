import { KhoanCat } from "@/bits/khoan-cat"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { count: 9, interval: 2600, size: 17, wall: "#d8cda4" }

const body: Body = {
  origin: ["Walk down almost any alley in a Vietnamese city and the walls are covered in stencilled ads for concrete drilling and septic tank pumping, each with a phone number, sprayed over one another at whatever angle the hand was holding the stencil. Now and then a patch gets painted over, and new ones appear on top within days. It makes an honest background for a 404 page or a classifieds section.", "Đi vào gần như bất cứ con ngõ nào ở thành phố cũng gặp những bức tường kín đặc chữ phun sơn qua khuôn: khoan cắt bê tông, hút bể phốt, kèm số điện thoại, cái nọ đè lên cái kia, nghiêng ngả tuỳ tay người cầm khuôn. Thỉnh thoảng có mảng được quét sơn che đi, vài hôm sau lại có lớp mới phun chồng lên. Làm nền cho trang 404 hay mục rao vặt thì rất hợp."],
  defaults,
  controls: [
    { k: "count", type: "range", min: 3, max: 20, step: 1, label: ["Ads on the wall", "Số quảng cáo có sẵn"] },
    { k: "interval", type: "range", min: 0, max: 6000, step: 200, unit: " ms", label: ["A new one every", "Bao lâu phun thêm một cái"] },
    { k: "size", type: "range", min: 10, max: 30, step: 1, unit: " px", label: ["Letter size", "Cỡ chữ"] },
    { k: "wall", type: "color", label: ["Wall", "Màu tường"], options: ["#d8cda4", "#cfd3cc", "#e3c98f", "#b9c7b2"] },
  ],
  Demo: ({ v, small }) => (
    <KhoanCat count={small ? Math.min(5, num(v.count)) : num(v.count)} interval={num(v.interval)} size={small ? 10 : num(v.size)} wall={str(v.wall)} style={{ position: "absolute", inset: 0 }} />
  ),
  fill: true,
  usage: (v) => code("KhoanCat", "khoan-cat", tag("KhoanCat", v, defaults, [], ['texts={["KHOAN CẮT BÊ TÔNG", "HÚT BỂ PHỐT"]}', 'phones={["0900 000 000"]}', 'className="h-96"'])),
  props: [
    ["texts", "string[]", "six ads", "What the ads say.", "Nội dung các quảng cáo."],
    ["phones", "string[]", '["0900 000 000", …]', "The numbers under them. Keep them fake.", "Số điện thoại ghi bên dưới. Chỉ dùng số giả."],
    ["count", "number", "9", "How many ads are on the wall to begin with.", "Số quảng cáo có sẵn trên tường."],
    ["interval", "number", "2600", "Milliseconds between new ads. 0 leaves the wall alone.", "Số mili giây giữa hai lần phun thêm. 0 là để yên bức tường."],
    ["size", "number", "17", "Letter height of a middling ad, in px.", "Cỡ chữ của một quảng cáo cỡ vừa, tính bằng px."],
    ["wall", "string", '"#d8cda4"', "Colour of the wall.", "Màu tường."],
    ["inks", "string[]", "black, blue, red", "Spray colours.", "Các màu sơn phun."],
    ["seed", "number", "4", "A different seed sprays the wall differently.", "Đổi số này là bức tường được phun kiểu khác."],
    ["children", "ReactNode", "", "Content shown in front of the wall.", "Nội dung nằm phía trước bức tường."],
  ],
}
export default body
