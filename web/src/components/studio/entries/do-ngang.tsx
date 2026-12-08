import { DoNgang } from "@/bits/do-ngang"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { defaultChecked: false, width: 120, water: "#3f8f9c", _labels: "bo" }
const LABELS: Record<string, [string, string]> = { bo: ["Bên này", "Bên kia"], thang: ["Theo tháng", "Theo năm"], ngay: ["Ngày", "Đêm"] }

const body: Body = {
  origin: ["A đò ngang is the small boat that takes people straight across a river where there is no bridge, back and forth between the same two landings all day. A toggle does the same job between two options, so the choice rides the ferry.", "Đò ngang là con đò nhỏ chở khách qua sông ở những khúc chưa có cầu, cả ngày qua lại giữa đúng hai bến. Một công tắc cũng chỉ qua lại giữa hai lựa chọn như thế, nên lựa chọn của bạn được cho lên đò."],
  defaults,
  controls: [
    { k: "_labels", type: "chips", label: ["The two banks", "Hai bờ"], options: [["bo", "Bên này / Bên kia"], ["thang", "Theo tháng / Theo năm"], ["ngay", "Ngày / Đêm"]] },
    { k: "defaultChecked", type: "check", label: ["Start on the far bank", "Bắt đầu ở bờ bên kia"] },
    { k: "width", type: "range", min: 80, max: 200, step: 10, unit: " px", label: ["Width of the river", "Bề ngang sông"] },
    { k: "water", type: "color", label: ["Water", "Màu nước"], options: ["#3f8f9c", "#8a7a4f", "#3f6fb0", "#4f9a6a"] },
  ],
  Demo: ({ v, small }) => (
    <DoNgang key={String(v.defaultChecked)} defaultChecked={v.defaultChecked === true} labels={LABELS[str(v._labels)]} width={small ? 84 : num(v.width)} water={str(v.water)} style={{ fontSize: small ? 11 : 14 }} />
  ),
  usage: (v) => code("DoNgang", "do-ngang", tag("DoNgang", v, defaults, [], [...(v._labels === "bo" ? [] : [`labels={${JSON.stringify(LABELS[str(v._labels)])}}`]), "onChange={setYearly}"])),
  props: [
    ["checked", "boolean", "", "Whether the ferry is at the far bank. Leave it out and the switch keeps its own.", "Đò đang ở bờ bên kia hay chưa. Bỏ trống thì công tắc tự nhớ."],
    ["defaultChecked", "boolean", "false", "Start at the far bank.", "Bắt đầu ở bờ bên kia."],
    ["onChange", "(checked: boolean) => void", "", "Called with the new state when the ferry sets off.", "Được gọi kèm trạng thái mới khi đò rời bến."],
    ["labels", "[string, string]", '["Bên này", "Bên kia"]', "The names of the two banks: the near one (off) and the far one (on).", "Tên hai bờ: bờ bên này (tắt) và bờ bên kia (bật)."],
    ["width", "number", "120", "Width of the river in px.", "Bề ngang sông tính bằng px."],
    ["boat", "string", '"#8a5a33"', "Colour of the boat.", "Màu con đò."],
    ["water", "string", '"#3f8f9c"', "Colour of the water.", "Màu nước."],
    ["color", "string", '"currentColor"', "Colour of the banks, the rower and the names.", "Màu hai bờ, người chèo và chữ."],
    ["ariaLabel", "string", "", "What a screen reader calls the switch. Defaults to the name of the far bank.", "Tên trình đọc màn hình gọi công tắc. Mặc định là tên bờ bên kia."],
  ],
}
export default body
