import { VanMay } from "@/bits/van-may"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 150, weight: 1.5, drift: 30 }

const body: Body = {
  origin: ["Cloud scrolls are carved on the beams and steles of temples and communal houses and embroidered on ceremonial robes, often around a dragon. The head curls in on itself and the tail trails away, so a row of them already looks like it is moving, which is why a slow drift is all the motion it needs.", "Vân mây được chạm trên kèo, trên bia ở đình chùa và thêu trên lễ phục, thường đi cùng rồng. Đầu mây xoắn vào trong, đuôi vuốt dài ra sau, nên chỉ cần xếp thành hàng là đã thấy như đang bay. Lên web chỉ cần cho trôi thật chậm là đủ."],
  defaults,
  controls: [
    { k: "size", type: "range", min: 90, max: 240, step: 10, unit: " px", label: ["Size of one repeat", "Cỡ một ô lặp"] },
    { k: "weight", type: "range", min: 1, max: 3, step: 0.5, unit: " px", label: ["Line", "Nét"] },
    { k: "drift", type: "range", min: 0, max: 60, step: 5, unit: " s", label: ["Seconds per repeat", "Số giây trôi hết một ô"] },
  ],
  stage: "bg-[#14213a] text-[#d9b56a]",
  fill: true,
  Demo: ({ v, small }) => <VanMay size={small ? 92 : num(v.size)} weight={small ? 1.2 : num(v.weight)} drift={num(v.drift)} style={{ position: "absolute", inset: 0 }} />,
  usage: (v) => code("VanMay", "van-may", tag("VanMay", v, defaults, [], ['className="min-h-96 text-amber-300"'], "<h1>Mây lành</h1>")),
  props: [
    ["color", "string", '"currentColor"', "Colour of the line.", "Màu nét vẽ."],
    ["size", "number", "150", "Width of one repeat in px. Two clouds fit in it.", "Bề ngang một ô lặp, tính bằng px. Mỗi ô có hai cụm mây."],
    ["weight", "number", "1.5", "Thickness of the line in px.", "Độ dày nét, tính bằng px."],
    ["drift", "number", "30", "Seconds for the sky to drift by one repeat. 0 keeps it still.", "Số giây để trời mây trôi hết một ô. 0 là đứng yên."],
    ["children", "ReactNode", "", "Content laid over the clouds.", "Nội dung đặt trên nền mây."],
    ["exported", "cloudScroll()", "", "Path data for one cloud, to draw it yourself.", "Dữ liệu path của một cụm mây, để bạn tự vẽ."],
  ],
}
export default body
