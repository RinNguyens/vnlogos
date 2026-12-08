import { DanTrung } from "@/bits/dan-trung"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { tube: 30, taper: 0.4, accent: "#e8c34a", _count: 5 }
const TABS = ["Tổng quan", "Nhạc cụ", "Lễ hội", "Nghệ nhân", "Liên hệ", "Thư viện"]

const body: Body = {
  origin: ["The t'rưng of the Central Highlands is a row of bamboo tubes cut to graded lengths and strung on two cords like a rope ladder; the longer the tube, the lower the note. A set of tabs is the same picture: a row of bars, and you strike one.", "Đàn t'rưng Tây Nguyên là một dãy ống nứa cắt dài ngắn khác nhau, xâu trên hai sợi dây như chiếc thang dây; ống càng dài tiếng càng trầm. Một dãy tab cũng y như vậy: một hàng thanh, và bạn gõ vào một thanh."],
  defaults,
  controls: [
    { k: "_count", type: "range", min: 3, max: 6, step: 1, label: ["Tubes", "Số ống"] },
    { k: "tube", type: "range", min: 24, max: 40, step: 2, unit: " px", label: ["Tube height", "Độ dày ống"] },
    { k: "taper", type: "range", min: 0, max: 0.6, step: 0.05, label: ["Taper", "Độ thuôn"] },
    { k: "accent", type: "color", label: ["Chosen tube", "Màu ống đang chọn"], options: ["#e8c34a", "#f0e2b6", "#9fbf5a", "#e08a3c"] },
  ],
  Demo: ({ v, small }) => (
    <div className="w-full" style={{ maxWidth: small ? 190 : 300 }}>
      <DanTrung key={num(v._count)} tabs={TABS.slice(0, small ? 4 : num(v._count))} tube={small ? 22 : num(v.tube)} taper={num(v.taper)} accent={str(v.accent)} />
    </div>
  ),
  usage: (v) => code("DanTrung", "dan-trung", tag("DanTrung", v, defaults, [], ['tabs={["Tổng quan", "Nhạc cụ", "Lễ hội"]}', "value={tab}", "onChange={setTab}"])),
  props: [
    ["tabs", "string[]", "", "The labels, from the longest tube to the shortest.", "Nhãn các tab, từ ống dài nhất tới ống ngắn nhất."],
    ["value", "number", "", "Controlled index of the chosen tab.", "Vị trí tab đang chọn, do bạn giữ."],
    ["defaultValue", "number", "0", "Index chosen at the start when uncontrolled.", "Tab được chọn lúc đầu khi để tự nhớ."],
    ["onChange", "(index: number) => void", "", "Called with the index of the tube that was knocked.", "Được gọi với vị trí của ống vừa bị gõ."],
    ["tube", "number", "30", "Height of a tube in px.", "Độ dày một ống, tính bằng px."],
    ["color", "string", '"#c9a55c"', "Colour of dry bamboo.", "Màu nứa khô."],
    ["accent", "string", '"#e8c34a"', "Colour of the chosen tube.", "Màu ống đang chọn."],
    ["taper", "number", "0.4", "How much shorter the last tube is than the first, 0 to 0.6.", "Ống cuối ngắn hơn ống đầu bao nhiêu phần, từ 0 đến 0.6."],
    ["ariaLabel", "string", '"Đàn t\'rưng"', "What a screen reader calls the set of tabs.", "Tên trình đọc màn hình đọc cho dãy tab."],
  ],
}
export default body
