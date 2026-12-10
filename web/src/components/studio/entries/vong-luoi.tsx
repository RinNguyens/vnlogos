import { VongLuoi } from "@/bits/vong-luoi"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { _what: "non", color: "#2f8a63", sway: 10, period: 2.6, turn: 18, posts: true }

// A conical leaf hat (nón lá) lying on its side, with its ribs and chin strap.
function Non({ w }: { w: number }) {
  return (
    <svg width={w} height={w * 0.5} viewBox="0 0 100 50" aria-hidden="true" style={{ display: "block" }}>
      <path d="M2 40L50 3L98 40Q50 52 2 40Z" fill="#e9d49c" stroke="#a88a4e" strokeWidth="1.2" strokeLinejoin="round" />
      <g stroke="#b99a5c" strokeWidth=".7" opacity=".8">{[14, 26, 38, 50, 62, 74, 86].map((x) => <path key={x} d={`M50 3L${x} ${44 + 3 * Math.sin((x / 100) * Math.PI)}`} />)}</g>
      <path d="M12 41Q48 49 88 41" stroke="#c0392b" strokeWidth="1.6" fill="none" />
    </svg>
  )
}

const body: Body = {
  origin: ["The net hammock hangs in every Vietnamese porch, roadside café and back of a truck: strung between two posts for the noon nap, often with a child or a hat in it. Its slow swing suits a sign or a mascot that should feel at rest.", "Võng lưới có mặt ở hiên nhà, quán cà phê ven đường, cả thùng xe tải: mắc giữa hai cột để nằm ngủ trưa, lắm khi trong võng là đứa nhỏ hay cái nón. Nhịp đưa chậm rãi của nó hợp với một tấm biển hay một linh vật cần cảm giác thư thả."],
  defaults,
  controls: [
    { k: "_what", type: "chips", label: ["In the hammock", "Trong võng"], options: [["non", "A hat", "Cái nón"], ["chu", "A sign", "Tấm biển"]] },
    { k: "color", type: "color", label: ["Net", "Màu lưới"], options: ["#2f8a63", "#2a63b8", "#c0392b", "#d9822b"] },
    { k: "sway", type: "range", min: 0, max: 16, unit: "°", label: ["Idle sway", "Độ đưa nhẹ"] },
    { k: "turn", type: "range", min: 0, max: 45, unit: "°", label: ["Viewing angle", "Góc nhìn nghiêng"] },
    { k: "period", type: "range", min: 1.6, max: 4, step: 0.2, unit: " s", label: ["One swing", "Một nhịp đưa"] },
    { k: "posts", type: "check", label: ["Posts", "Cột mắc võng"] },
  ],
  Demo: ({ v, small }) => (
    <VongLuoi height={small ? 150 : 240} color={str(v.color)} sway={num(v.sway)} period={num(v.period)} turn={num(v.turn)} posts={v.posts === true} style={{ width: small ? 260 : "min(620px, 100%)" }}>
      {v._what === "non" ? <Non w={small ? 62 : 104} /> : (
        <div style={{ padding: small ? "4px 10px" : "6px 16px", borderRadius: 6, background: "#fffaf0", color: "#3b2a1f", font: `700 ${small ? 12 : 17}px/1.2 system-ui, sans-serif`, boxShadow: "0 2px 6px rgb(0 0 0 / .2)", whiteSpace: "nowrap" }}>Nghỉ trưa · 12h–13h30</div>
      )}
    </VongLuoi>
  ),
  stage: "bg-[#f4ead6] text-[#3b2a1f]",
  usage: (v) => code("VongLuoi", "vong-luoi", tag("VongLuoi", v, defaults, [], [], "<p>Nghỉ trưa · 12h–13h30</p>")),
  props: [
    ["children", "ReactNode", "", "What lies in the hammock.", "Thứ nằm trong võng."],
    ["height", "number", "220", "Height in px. The width follows the container.", "Chiều cao tính bằng px. Bề ngang theo khung chứa."],
    ["color", "string", '"#2f8a63"', "Colour of the net.", "Màu lưới."],
    ["rope", "string", '"#c9a36a"', "Colour of the ropes and the bindings at the ends.", "Màu dây mắc và chỗ buộc hai đầu võng."],
    ["post", "string", '"#6b4a32"', "Colour of the posts.", "Màu cột."],
    ["posts", "boolean", "true", "Draw the two wooden posts. Without them the ropes run to the edges.", "Vẽ hai cột gỗ. Tắt đi thì dây mắc chạy ra tận hai mép."],
    ["sway", "number", "10", "Degrees of the gentle sway it keeps on its own.", "Võng tự đưa nhẹ bao nhiêu độ."],
    ["turn", "number", "18", "Degrees the viewer stands off to one side. At 0 you face the net square on and the swing only shows as the belly rising and falling.", "Người xem đứng lệch sang một bên bao nhiêu độ. Đặt 0 là nhìn thẳng, lúc đó chỉ thấy lòng võng nhấp lên nhấp xuống."],
    ["period", "number", "2.6", "Seconds for one swing there and back.", "Số giây cho một nhịp đưa đi rồi về."],
    ["pushLabel", "string", '"Đẩy võng"', "Label of the push button keyboard users get.", "Chữ trên nút đẩy võng dành cho người dùng bàn phím."],
  ],
}
export default body
