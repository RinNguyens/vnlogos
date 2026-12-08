import { BauCua } from "@/bits/bau-cua"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { width: 240, glaze: "#2b5fad", caption: true }

const body: Body = {
  origin: ["Bầu cua is played at home in the days of Tết: a paper mat with six pictures, three dice with the same pictures, a plate and a bowl to shake them under. Everyone knows the six faces, so it reads faster than numbered dice for a lucky draw or a small game.", "Bầu cua là trò chơi trong nhà mấy ngày Tết: một tờ giấy in sáu hình, ba viên xúc xắc cũng sáu hình ấy, một cái đĩa và một cái bát để xóc. Sáu mặt ai nhìn cũng biết, nên dùng cho bốc thăm hay trò chơi nhỏ thì dễ hiểu hơn xúc xắc số."],
  defaults,
  controls: [
    { k: "width", type: "range", min: 160, max: 320, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "glaze", type: "color", label: ["Glaze", "Màu men vẽ"], options: ["#2b5fad", "#1f6f54", "#b3211a", "#3b3b3b"] },
    { k: "caption", type: "check", label: ["Names under the plate", "Hiện tên ba mặt"] },
  ],
  Demo: ({ v, small }) => <BauCua width={small ? 170 : num(v.width)} glaze={str(v.glaze)} caption={v.caption as boolean} />,
  usage: (v) => code("BauCua", "bau-cua", tag("BauCua", v, defaults, [], ["onRoll={(faces) => console.log(faces)}"])),
  props: [
    ["onRoll", "(faces: BauCuaFace[]) => void", "", "Called with the three faces once the bowl has lifted.", "Được gọi kèm ba mặt sau khi mở bát."],
    ["defaultFaces", "BauCuaFace[]", '["bau", "cua", "ca"]', "The faces shown before the first throw.", "Ba mặt hiện lúc chưa xóc."],
    ["width", "number", "240", "Width in px.", "Bề ngang tính bằng px."],
    ["glaze", "string", '"#2b5fad"', "Colour of the lines painted on the bowl and the plate.", "Màu nét vẽ trên bát và đĩa."],
    ["caption", "boolean", "true", "Print the names of the three faces under the plate.", "Ghi tên ba mặt bên dưới đĩa."],
    ["ariaLabel", "string", '"Xóc bầu cua"', "What a screen reader says for the button.", "Câu trình đọc màn hình đọc cho nút."],
    ["throwBauCua", "(random?: () => number) => BauCuaFace[]", "", "Exported helper: three faces at random. Also exported: BAU_CUA_FACES, BAU_CUA_NAMES.", "Hàm xuất kèm: gieo ngẫu nhiên ba mặt. Xuất kèm cả BAU_CUA_FACES và BAU_CUA_NAMES."],
  ],
}
export default body
