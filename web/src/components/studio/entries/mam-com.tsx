import { MAM_COM, MamCom } from "@/bits/mam-com"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 260, _dishes: "6", rim: "#2d5da6" }

const body: Body = {
  origin: ["A family meal is laid out on one round tray, usually aluminium, with every dish shared and nobody at the head. Its shape makes a ready picker: turn it and the dish you want comes round to you.", "Bữa cơm nhà dọn trên một cái mâm tròn, thường là mâm nhôm, món nào cũng ăn chung và không ai ngồi đầu bàn. Hình tròn ấy sẵn là một bộ chọn: xoay mâm một cái là món mình muốn về ngay trước mặt."],
  defaults,
  controls: [
    { k: "size", type: "range", min: 180, max: 340, step: 10, unit: " px", label: ["Size", "Kích thước mâm"] },
    { k: "_dishes", type: "chips", label: ["Dishes", "Số món"], options: [["4", "4"], ["5", "5"], ["6", "6"]] },
    { k: "rim", type: "color", label: ["Line on the bowls", "Viền bát"], options: ["#2d5da6", "#b3261c", "#2f7d4f", "#3b3b3b"] },
  ],
  Demo: ({ v, small }) => <MamCom key={str(v._dishes)} items={MAM_COM.slice(0, Number(v._dishes))} size={small ? 150 : num(v.size)} rim={str(v.rim)} />,
  usage: (v) => code(v._dishes === "6" ? "MamCom" : "MamCom, MAM_COM", "mam-com", tag("MamCom", v, defaults, [], [...(v._dishes === "6" ? [] : [`items={MAM_COM.slice(0, ${str(v._dishes)})}`]), "onChange={(i, dish) => console.log(dish.label)}"])),
  props: [
    ["items", "MamComItem[]", "MAM_COM", "The dishes: { label, color }. Three to eight read best.", "Các món: { label, color }. Từ ba đến tám món là vừa mắt."],
    ["value", "number", "", "Index of the bowl at the front. Set it to turn the tray from outside.", "Vị trí của bát đang ở phía trước. Đổi số này để xoay mâm từ bên ngoài."],
    ["defaultValue", "number", "0", "The bowl at the front to begin with.", "Bát nằm phía trước lúc đầu."],
    ["onChange", "(index: number, item: MamComItem) => void", "", "Called when the tray settles on another bowl.", "Được gọi khi mâm dừng ở một bát khác."],
    ["size", "number", "260", "Diameter of the tray in px.", "Đường kính mâm tính bằng px."],
    ["rim", "string", '"#2d5da6"', "Colour of the line around each bowl's rim.", "Màu đường viền quanh miệng bát."],
    ["ariaLabel", "string", '"Mâm cơm"', "What a screen reader calls the tray.", "Tên mà trình đọc màn hình đọc cho cái mâm."],
  ],
}
export default body
