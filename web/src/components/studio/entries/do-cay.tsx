import { DoCay } from "@/bits/do-cay"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { defaultValue: 2, max: 5, size: 34, _labels: true }

const body: Body = {
  origin: ["At a street stall the question is always how hot you want it, and the answer is counted in chilies: none, a little, or the whole saucer. A row of chilies reads at a glance where a 1 to 5 number does not.", "Ra quán là bị hỏi ăn cay không, và độ cay được đếm bằng ớt: không ớt, chút xíu, hay cả chén. Một hàng trái ớt nhìn là hiểu, dễ hơn hẳn con số từ 1 đến 5."],
  defaults,
  controls: [
    { k: "defaultValue", type: "range", min: 0, max: 5, step: 1, label: ["Starting level", "Độ cay ban đầu"] },
    { k: "max", type: "range", min: 3, max: 7, step: 1, label: ["Chilies", "Số trái ớt"] },
    { k: "size", type: "range", min: 22, max: 52, step: 2, unit: " px", label: ["Chili size", "Cỡ trái ớt"] },
    { k: "_labels", type: "check", label: ["Name the level", "Ghi tên độ cay"] },
  ],
  Demo: ({ v, small }) => {
    const max = num(v.max), start = Math.min(max, num(v.defaultValue))
    // A new starting level or a new row length starts the picker afresh.
    return <DoCay key={`${start}/${max}`} defaultValue={small ? 3 : start} max={small ? 5 : max} size={small ? 26 : num(v.size)} labels={v._labels === false ? [] : undefined} />
  },
  usage: (v) => code("DoCay", "do-cay", tag("DoCay", v, defaults, [], [...(v._labels === false ? ["labels={[]}"] : []), "onChange={(level) => setSpice(level)}"])),
  props: [
    ["value", "number", "", "Controlled level, 0 to max.", "Độ cay khi bạn tự giữ, từ 0 đến max."],
    ["defaultValue", "number", "2", "The level it starts at.", "Độ cay lúc đầu."],
    ["onChange", "(level: number) => void", "", "Called with the new level. Pressing the hottest lit chili takes one away.", "Được gọi với độ cay mới. Bấm lại trái ớt cuối đang đỏ thì bớt một nấc."],
    ["max", "number", "5", "How many chilies.", "Số trái ớt."],
    ["size", "number", "34", "Size of one chili in px.", "Cỡ một trái ớt tính bằng px."],
    ["labels", "string[]", '["Không cay", "Hơi cay", "Cay vừa", "Cay", "Rất cay", "Cay xé lưỡi"]', "A name for each level from 0 up, shown under the row. An empty array hides it.", "Tên từng mức từ 0 trở lên, hiện dưới hàng ớt. Truyền mảng rỗng để ẩn."],
    ["ariaLabel", "string", '"Độ cay"', "What a screen reader calls the group.", "Tên trình đọc màn hình đọc cho cả nhóm."],
  ],
}
export default body
