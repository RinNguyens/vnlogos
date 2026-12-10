import { TrieuCuong } from "@/bits/trieu-cuong"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { value: 55, height: 180, color: "#8a6a45", gauge: true }

const body: Body = {
  origin: ["Several times a year the high tide on the Saigon river pushes water up through the drains, and low streets in Ho Chi Minh City go under for a few hours. People check the forecast peak, push stalled motorbikes home through brown water, and somewhere along the way a sandal floats off on its own. As a gauge it reads at once: the higher the water, the worse the news.", "Mỗi năm vài đợt, triều cường trên sông Sài Gòn đẩy nước trào ngược qua miệng cống, những con đường trũng ở Thành phố Hồ Chí Minh chìm trong nước vài tiếng đồng hồ. Người ta xem dự báo đỉnh triều, dắt chiếc xe chết máy lội về nhà giữa dòng nước đục, và kiểu gì cũng có một chiếc dép tuột chân trôi đi mất. Đem làm thước đo thì ai nhìn cũng hiểu ngay: nước càng cao, chuyện càng căng."],
  defaults,
  controls: [
    { k: "value", type: "range", min: 0, max: 100, step: 1, unit: " %", label: ["Water level", "Mực nước"] },
    { k: "height", type: "range", min: 120, max: 260, step: 10, unit: " px", label: ["Height", "Chiều cao"] },
    { k: "color", type: "color", label: ["Water", "Màu nước"], options: ["#8a6a45", "#6f6a4c", "#a07a4a", "#4f6f7a"] },
    { k: "gauge", type: "check", label: ["Staff gauge", "Thước đo mực nước"] },
  ],
  Demo: ({ v, small }) => (
    <TrieuCuong value={num(v.value)} height={small ? 124 : num(v.height)} color={str(v.color)} gauge={v.gauge === true} style={{ width: small ? 170 : 320, maxWidth: "100%" }}>
      <div className="flex h-full items-start justify-end p-3 font-semibold tabular-nums" style={{ fontSize: small ? 15 : 22 }}>{num(v.value)}%</div>
    </TrieuCuong>
  ),
  usage: (v) => code("TrieuCuong", "trieu-cuong", tag("TrieuCuong", v, defaults, ["value"])),
  props: [
    ["value", "number", "", "How high the water stands, from 0 to 100.", "Mực nước, từ 0 đến 100."],
    ["height", "number", "180", "Height of the box in px.", "Chiều cao khung, tính bằng px."],
    ["color", "string", '"#8a6a45"', "Colour of the water.", "Màu nước."],
    ["sandal", "string", '"#2f6fb5"', 'Colour of the sandal\'s strap. Pass "" for no sandal.', 'Màu quai dép. Để "" là không có dép.'],
    ["gauge", "boolean", "true", "Draw the staff gauge down the left side.", "Vẽ thước đo mực nước ở mép trái."],
    ["speed", "number", "1", "How fast the surface moves. 0 stills it.", "Mặt nước gợn nhanh hay chậm. 0 là đứng yên."],
    ["label", "string", '"Mực nước"', "What the gauge measures, for screen readers.", "Tên đại lượng đang đo, cho trình đọc màn hình."],
    ["children", "ReactNode", "", "Content shown in front of the water.", "Nội dung nằm phía trước mặt nước."],
  ],
}
export default body
