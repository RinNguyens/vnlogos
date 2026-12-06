import { XaHang } from "@/bits/xa-hang"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { title: "XẢ HÀNG", big: "−50%", note: "Nghỉ bán, thanh lý toàn bộ", width: 240, swing: 2.5 }

const body: Body = {
  origin: ["When a street shop clears its stock, nobody prints a banner. Someone cuts the side off a carton, writes \"XẢ HÀNG\" on it with a marker and hangs it out front, and people slow down to look. On a sale page it says the same thing a polished badge cannot: the price really is going down.", "Tiệm ven đường muốn xả hàng thì chẳng ai đi in băng rôn. Cắt một mặt thùng các-tông, lấy bút lông viết \"XẢ HÀNG\", treo ra trước cửa là người đi đường chạy chậm lại ngó. Đặt trên trang khuyến mãi, nó nói được điều mà cái nhãn bóng bẩy không nói nổi: giá giảm thật."],
  defaults,
  controls: [
    { k: "title", type: "text", label: ["First line", "Dòng trên"] },
    { k: "big", type: "chips", label: ["Big line", "Dòng lớn"], options: [["−50%", "−50%"], ["−70%", "−70%"], ["49K", "49K"], ["ĐỒNG GIÁ", "Flat price", "ĐỒNG GIÁ"]] },
    { k: "note", type: "text", label: ["Small line", "Dòng nhỏ"] },
    { k: "width", type: "range", min: 160, max: 340, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "swing", type: "range", min: 0, max: 6, step: 0.5, unit: "°", label: ["Swing", "Độ đung đưa"] },
  ],
  Demo: ({ v, small }) => <XaHang title={str(v.title)} big={str(v.big)} note={str(v.note)} width={small ? 150 : num(v.width)} swing={num(v.swing)} />,
  stage: "bg-[#2b2622] text-[#efe6d8]",
  usage: (v) => code("XaHang", "xa-hang", tag("XaHang", v, defaults, [])),
  props: [
    ["title", "string", '"XẢ HÀNG"', "The first line, in black marker.", "Dòng trên, viết bút lông đen."],
    ["big", "string", '"−50%"', "The big line, in red: the discount or the price.", "Dòng lớn màu đỏ: mức giảm hoặc giá."],
    ["note", "string", '"Nghỉ bán, thanh lý toàn bộ"', "The small line at the bottom.", "Dòng nhỏ phía dưới."],
    ["width", "number", "240", "Width in px.", "Bề ngang tính bằng px."],
    ["board", "string", '"#b98d5b"', "Colour of the cardboard.", "Màu bìa các-tông."],
    ["ink", "string", '"#1b1612"', "Colour of the black marker.", "Màu bút lông đen."],
    ["red", "string", '"#c81e1e"', "Colour of the red marker.", "Màu bút lông đỏ."],
    ["swing", "number", "2.5", "How far it swings to each side, in degrees. 0 keeps it still.", "Biển lắc sang mỗi bên bao nhiêu độ. Đặt 0 thì đứng yên."],
    ["seed", "number", "1", "A different seed cuts the cardboard and tilts the letters differently.", "Đổi seed thì miếng bìa cắt kiểu khác, chữ nghiêng kiểu khác."],
  ],
}
export default body
