import { GachThongGio, type VentMotif } from "@/bits/gach-thong-gio"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { motif: "tien", size: 72, color: "#cfc5b0", speed: 14 }

const body: Body = {
  origin: ["Ventilation blocks are cast in cement or fired clay and built into stairwells, verandas and fences across Vietnam. In a hot, humid climate they let the wind through and break the sun into patterns, and the same wall gives a page a ground that is never quite still.", "Gạch thông gió đúc bằng xi măng hoặc đất nung, xây ở cầu thang, hiên nhà, hàng rào khắp Việt Nam. Xứ nóng ẩm cần gió lùa, và nắng đi qua những ô gạch thì thành hoa văn; đặt lên trang web, nó là một tấm nền lúc nào cũng khẽ động."],
  defaults,
  controls: [
    { k: "motif", type: "chips", label: ["Motif", "Mẫu gạch"], options: [["tien", "Coin", "Đồng tiền"], ["hoa", "Flower", "Bông hoa"], ["tron", "Circle", "Tròn"], ["quat", "Fan", "Quạt"], ["thap", "Cross", "Chữ thập"]] },
    { k: "size", type: "range", min: 36, max: 120, step: 4, unit: " px", label: ["Block size", "Cỡ viên gạch"] },
    { k: "color", type: "color", label: ["Block", "Màu gạch"], options: ["#cfc5b0", "#b9603f", "#e8e2d2", "#8fa39a"] },
    { k: "speed", type: "range", min: 0, max: 30, step: 1, unit: " s", label: ["Light crossing", "Nắng đi một lượt"] },
  ],
  Demo: ({ v, small }) => <GachThongGio motif={str(v.motif) as VentMotif} size={small ? 40 : num(v.size)} color={str(v.color)} speed={num(v.speed)} style={{ position: "absolute", inset: 0 }} />,
  fill: true,
  usage: (v) => code("GachThongGio", "gach-thong-gio", tag("GachThongGio", v, defaults, [], ['className="min-h-96"'])),
  props: [
    ["motif", '"tien" | "hoa" | "tron" | "quat" | "thap"', '"tien"', "Coin, flower, circle in a square, fan or cross.", "Đồng tiền, bông hoa, tròn trong vuông, quạt hay chữ thập."],
    ["size", "number", "72", "Size of one block in px.", "Cỡ một viên gạch, tính bằng px."],
    ["color", "string", '"#cfc5b0"', "Colour of the blocks.", "Màu gạch."],
    ["light", "string", '"#ffe7a8"', "Colour of the sunlight behind the wall.", "Màu nắng phía sau tường."],
    ["shade", "string", '"#2b2620"', "Colour of the shade behind the wall.", "Màu bóng râm phía sau tường."],
    ["speed", "number", "14", "Seconds for the light to cross once. 0 keeps it still.", "Số giây để nắng đi hết một lượt. 0 là đứng yên."],
    ["children", "ReactNode", "", "Content laid over the wall.", "Nội dung đặt trên bức tường."],
  ],
}
export default body
