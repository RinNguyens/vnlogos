import { ThenCua } from "@/bits/then-cua"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { label: "Kéo then để mở", width: 280, wood: "#6a4228", bolt: "#b98a54" }

const body: Body = {
  origin: ["The double wooden doors of old houses and communal halls are held shut from the inside by a wooden bar that slides through brackets across both leaves. Drawing it back takes a whole arm movement, which is the kind of effort a slide-to-confirm control asks for.", "Cửa gỗ hai cánh của nhà xưa, của đình chùa được cài từ bên trong bằng một thanh then gỗ luồn qua mấy cái con bọ, bắc ngang cả hai cánh. Muốn mở phải đưa cả cánh tay rút then, đúng cái công mà một nút trượt để xác nhận đòi hỏi."],
  defaults,
  controls: [
    { k: "label", type: "text", label: ["Words on the door", "Chữ trên cửa"] },
    { k: "width", type: "range", min: 200, max: 420, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "wood", type: "color", label: ["Door", "Màu cửa"], options: ["#6a4228", "#4b2f22", "#7a2a20", "#3f4a3a"] },
    { k: "bolt", type: "color", label: ["Bolt", "Màu then"], options: ["#b98a54", "#d2b48c", "#8a5a34", "#2f2520"] },
  ],
  Demo: ({ v, small }) => <ThenCua label={str(v.label)} width={small ? 208 : num(v.width)} wood={str(v.wood)} bolt={str(v.bolt)} />,
  usage: (v) => code("ThenCua", "then-cua", tag("ThenCua", v, defaults, [], ["onUnlock={() => confirm()}"])),
  props: [
    ["onUnlock", "() => void", "", "Called when the bolt is drawn all the way back.", "Được gọi khi then đã rút hết."],
    ["onLock", "() => void", "", "Called when the bolt is pushed home again.", "Được gọi khi then được cài lại."],
    ["unlocked", "boolean", "", "Controlled state. Leave it out and the door keeps its own.", "Trạng thái do bạn giữ. Bỏ trống thì cửa tự nhớ."],
    ["defaultUnlocked", "boolean", "false", "Start with the bolt drawn.", "Rút then sẵn từ đầu."],
    ["width", "number", "280", "Width in px. It shrinks to fit a narrower container.", "Bề ngang tính bằng px. Chỗ hẹp hơn thì tự co lại."],
    ["label", "string", '"Kéo then để mở"', "The words on the door while it is locked.", "Chữ trên cửa lúc còn cài then."],
    ["doneLabel", "string", '"Cửa đã mở"', "The words on the door once it is open.", "Chữ trên cửa khi đã mở."],
    ["wood", "string", '"#6a4228"', "Colour of the door.", "Màu cánh cửa."],
    ["bolt", "string", '"#b98a54"', "Colour of the bolt.", "Màu thanh then."],
    ["light", "string", '"#f6cf7a"', "Colour of the light behind the door.", "Màu ánh sáng sau cánh cửa."],
  ],
}
export default body
