import { QuanCo } from "@/bits/quan-co"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { label: "Tướng", side: "red", size: 76, wood: "#e9cf9c" }

const body: Body = {
  origin: ["A cờ tướng piece is a flat wooden disc with its name cut into the face inside a ring and inked red for one army, black for the other. In cờ úp the pieces start face down and are turned over as the game goes. The same disc makes an avatar or a badge that can hide something on its back.", "Quân cờ tướng là một miếng gỗ tròn dẹt, tên quân khắc chìm trong một vòng tròn, tô đỏ cho bên này và đen cho bên kia. Chơi cờ úp thì quân nằm sấp từ đầu, đi tới đâu lật tới đó. Cũng miếng gỗ ấy làm được avatar hay huy hiệu, mặt sau còn giấu được một thứ gì đó."],
  defaults,
  controls: [
    { k: "label", type: "chips", label: ["Piece", "Quân"], options: [["Tướng", "Tướng"], ["Sĩ", "Sĩ"], ["Tượng", "Tượng"], ["Xe", "Xe"], ["Pháo", "Pháo"], ["Mã", "Mã"], ["Tốt", "Tốt"]] },
    { k: "side", type: "chips", label: ["Side", "Bên"], options: [["red", "Red", "Đỏ"], ["black", "Black", "Đen"]] },
    { k: "size", type: "range", min: 36, max: 128, step: 4, unit: " px", label: ["Size", "Kích thước"] },
    { k: "wood", type: "color", label: ["Wood", "Màu gỗ"], options: ["#e9cf9c", "#f1e3c2", "#d8b47a", "#c9925a"] },
  ],
  Demo: ({ v, small }) => {
    const size = small ? 58 : num(v.size), wood = str(v.wood), side = v.side === "black" ? "black" : "red"
    return (
      <div style={{ display: "flex", alignItems: "center", gap: size * 0.22 }}>
        <QuanCo label={str(v.label)} side={side} size={size} wood={wood} />
        <QuanCo label="Mã" side={side === "red" ? "black" : "red"} size={size} wood={wood} />
        {!small && <QuanCo label="Xe" side={side} size={size} wood={wood} defaultFlipped ariaLabel="Quân úp" />}
      </div>
    )
  },
  usage: (v) => code("QuanCo", "quan-co", tag("QuanCo", v, defaults, ["label"])),
  props: [
    ["label", "string", '"Tướng"', "The word engraved on the front.", "Chữ khắc trên mặt quân."],
    ["side", '"red" | "black"', '"red"', "Which army it belongs to: red ink or black.", "Quân của bên nào: mực đỏ hay mực đen."],
    ["size", "number", "76", "Diameter in px.", "Đường kính tính bằng px."],
    ["wood", "string", '"#e9cf9c"', "Colour of the wood.", "Màu gỗ."],
    ["back", "ReactNode", "", "What the back shows. Left out, it is plain wood with the ring.", "Thứ hiện ở mặt sau. Bỏ trống thì là gỗ trơn với một vòng khắc."],
    ["flipped", "boolean", "", "Controlled state: true shows the back.", "Trạng thái do bạn giữ: true là quân đang úp."],
    ["defaultFlipped", "boolean", "false", "Start face down.", "Úp sẵn từ đầu."],
    ["onFlip", "(flipped: boolean) => void", "", "Called when it is turned over.", "Được gọi khi quân bị lật."],
    ["ariaLabel", "string", "the label", "What a screen reader says.", "Câu trình đọc màn hình đọc."],
  ],
}
export default body
