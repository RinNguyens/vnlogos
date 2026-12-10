import { BanDoCham } from "@/bits/ban-do-cham"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { active: "Đà Nẵng", height: 380, dot: 7, grain: 0.3, accent: "#e0352b" }

const body: Body = {
  origin: ["Vietnamese children learn to draw the country as a letter S, and a map of Vietnam always shows the Hoàng Sa and Trường Sa archipelagos. A faint grid of dots draws that S, and cities sit on it by their coordinates, which makes a light map for store locations, delivery areas or an office list.", "Học trò Việt Nam nào cũng tập vẽ đất nước thành hình chữ S, và bản đồ Việt Nam thì luôn có quần đảo Hoàng Sa, Trường Sa. Một lưới chấm mờ vẽ nên chữ S ấy, các thành phố nằm lên đó đúng toạ độ, đủ làm một tấm bản đồ gọn nhẹ cho hệ thống cửa hàng, vùng giao hàng hay danh sách văn phòng."],
  defaults,
  controls: [
    { k: "active", type: "chips", label: ["Highlighted", "Điểm nổi bật"], options: [["Hà Nội", "Hà Nội"], ["Đà Nẵng", "Đà Nẵng"], ["TP. Hồ Chí Minh", "TP. Hồ Chí Minh"], ["Trường Sa", "Trường Sa"]] },
    { k: "height", type: "range", min: 240, max: 480, step: 10, unit: " px", label: ["Height", "Chiều cao"] },
    { k: "dot", type: "range", min: 4, max: 12, step: 1, unit: " px", label: ["Dot size", "Cỡ chấm"] },
    { k: "grain", type: "range", min: 0, max: 0.6, step: 0.05, label: ["Land dot spacing", "Mật độ chấm đất liền"] },
    { k: "accent", type: "color", label: ["Highlight colour", "Màu điểm nổi bật"], options: ["#e0352b", "#f2b01e", "#2f8fd0", "#3aa66b"] },
  ],
  Demo: ({ v, small }) => <BanDoCham active={str(v.active)} height={small ? 176 : num(v.height)} dot={small ? 4 : num(v.dot)} labels={!small} grain={small ? 0.42 : num(v.grain)} accent={str(v.accent)} />,
  usage: (v) => code("BanDoCham", "ban-do-cham", tag("BanDoCham", v, defaults, ["active"], ["onSelect={setCity}"])),
  props: [
    ["points", "Diem[]", "VIET_NAM", "The points to plot: { name, lat, lon }. Hoàng Sa and Trường Sa are added if the list leaves them out.", "Các điểm cần đặt: { name, lat, lon }. Nếu danh sách thiếu Hoàng Sa, Trường Sa thì component tự thêm vào."],
    ["active", "string", "", "Name of the highlighted point. Clicking another dot moves the highlight.", "Tên điểm được làm nổi. Bấm vào chấm khác thì điểm nổi chuyển sang đó."],
    ["onSelect", "(name: string) => void", "", "Called with the name when a dot is picked.", "Được gọi kèm tên điểm khi người dùng bấm vào một chấm."],
    ["height", "number", "380", "Height in px. The width follows from the shape of the country.", "Chiều cao tính bằng px. Bề ngang tự tính theo dáng đất nước."],
    ["dot", "number", "7", "Diameter of a dot in px.", "Đường kính mỗi chấm, tính bằng px."],
    ["grain", "number", "0.3", "Spacing of the faint land dots in degrees of latitude; 0 hides the land.", "Khoảng cách giữa các chấm mờ vẽ đất liền, tính bằng độ vĩ; đặt 0 để ẩn."],
    ["land", "number", "0.26", "Opacity of the land dots.", "Độ đậm của các chấm đất liền."],
    ["labels", "boolean", "true", "Show the names of the archipelagos and of the highlighted point.", "Hiện tên hai quần đảo và tên điểm đang nổi."],
    ["color", "string", '"currentColor"', "Colour of the dots.", "Màu các chấm."],
    ["accent", "string", '"#e0352b"', "Colour of the highlighted point.", "Màu điểm nổi bật."],
    ["ariaLabel", "string", '"Bản đồ Việt Nam"', "What a screen reader calls the map.", "Tên trình đọc màn hình gọi tấm bản đồ."],
  ],
}
export default body
