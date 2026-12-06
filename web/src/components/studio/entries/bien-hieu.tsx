import { BienHieu } from "@/bits/bien-hieu"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { text: "Cơm bình dân", sub: "Sáng · Trưa · Tối", color: "#d3241c", ground: "#f7cb2b", speed: 150, loop: true }

const body: Body = {
  origin: ["Before printed vinyl, every shop sign in Vietnam was lettered by hand: thick capitals in red, a blue or black shadow thrown down and to the right, on yellow tin or straight on the wall. Many are still up, and the style reads at once as a small, honest, local business.", "Trước khi có bạt in, biển hiệu ở Việt Nam đều do thợ kẻ tay: chữ in hoa nét đậm màu đỏ, bóng xanh hoặc đen đổ xuống bên phải, trên nền tôn vàng hoặc kẻ thẳng lên tường. Nhiều tấm đến giờ vẫn còn treo, và kiểu chữ ấy nhìn là biết ngay một hàng quán nhỏ, thật thà, của khu phố."],
  defaults,
  controls: [
    { k: "text", type: "text", label: ["Name", "Tên quán"] },
    { k: "sub", type: "text", label: ["Small line", "Dòng nhỏ"] },
    { k: "color", type: "color", label: ["Letters", "Màu chữ"], options: ["#d3241c", "#1d4c9e", "#17633f", "#1b1b1b"] },
    { k: "ground", type: "color", label: ["Board", "Màu nền biển"], options: ["#f7cb2b", "#f4ecd8", "#9fd0e6", "#ffffff"] },
    { k: "loop", type: "check", label: ["Paint again", "Kẻ lại"] },
  ],
  Demo: ({ v, small }) => (
    <div style={{ padding: "0 14px", maxWidth: "100%", textAlign: "center" }}>
      <BienHieu text={str(v.text)} sub={str(v.sub) || undefined} color={str(v.color)} ground={str(v.ground)} speed={num(v.speed)} loop={v.loop === true}
        shadow={str(v.color) === "#1d4c9e" ? "#d3241c" : "#1d4c9e"} wobble={small ? 0.8 : 1.6} style={{ fontSize: small ? 30 : 68 }} />
    </div>
  ),
  usage: (v) => code("BienHieu", "bien-hieu", tag("BienHieu", v, defaults, ["text", "sub"], ["style={{ fontSize: 68 }}"])),
  props: [
    ["text", "string", "", "The name on the sign. It is set in capitals.", "Tên trên biển. Chữ luôn được viết hoa."],
    ["sub", "string", "", "A smaller line under it: what the shop sells, the hours.", "Dòng nhỏ phía dưới: quán bán gì, mở giờ nào."],
    ["color", "string", '"#d3241c"', "Colour of the letters.", "Màu chữ."],
    ["shadow", "string", '"#1d4c9e"', "Colour of the hard shadow, and of the small line.", "Màu bóng đổ, cũng là màu dòng nhỏ."],
    ["ground", "string", '"#f7cb2b"', 'Colour of the board. "transparent" paints straight onto whatever is behind.', 'Màu nền biển. Để "transparent" thì kẻ thẳng lên nền phía sau.'],
    ["depth", "number", "0.07", "How far the shadow is thrown, in em.", "Bóng đổ xa bao nhiêu, tính bằng em."],
    ["speed", "number", "150", "Milliseconds between one letter and the next.", "Số mili giây giữa hai chữ liên tiếp."],
    ["wobble", "number", "1.6", "How much the hand wavers, in px. 0 is machine-cut.", "Nét tay run bao nhiêu, tính bằng px. Để 0 thì thẳng như cắt máy."],
    ["loop", "boolean", "false", "Paint it again once it is done.", "Kẻ xong thì kẻ lại."],
  ],
}
export default body
