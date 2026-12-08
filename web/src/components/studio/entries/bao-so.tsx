import { BaoSo } from "@/bits/bao-so"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { label: "Bão số 3", duration: 9, size: 24, grid: true, accent: "#e2472f" }

const body: Body = {
  origin: ["Storms that enter the East Sea are numbered from one each year, and every evening in the season the forecast shows the same picture: a red swirl, a line of points, a cone. The track here is a generic list of points, with no map, so it can stand for a launch, a delivery or anything else that is on its way.", "Bão vào Biển Đông được đánh số từ một mỗi năm, và cứ tới mùa là tối nào bản tin dự báo cũng hiện đúng một hình ấy: xoáy đỏ, hàng điểm, vùng dự báo. Đường đi ở đây chỉ là một dãy điểm, không có bản đồ, nên dùng được cho một đợt ra mắt, một chuyến hàng, hay bất cứ thứ gì đang trên đường tới."],
  defaults,
  controls: [
    { k: "label", type: "text", label: ["Label", "Tên bão"] },
    { k: "duration", type: "range", min: 3, max: 30, step: 1, unit: " s", label: ["Time along the track", "Thời gian đi hết đường"] },
    { k: "size", type: "range", min: 12, max: 44, step: 1, unit: " px", label: ["Size of the spiral", "Cỡ xoáy bão"] },
    { k: "grid", type: "check", label: ["Grid", "Lưới toạ độ"] },
    { k: "accent", type: "color", label: ["Colour of the storm", "Màu bão"], options: ["#e2472f", "#d9328a", "#f08c1a", "#3d7fe0"] },
  ],
  Demo: ({ v, small }) => (
    <div style={{ width: "100%", maxWidth: small ? undefined : 720 }}>
      <BaoSo label={str(v.label)} duration={num(v.duration)} size={small ? 15 : num(v.size)} height={small ? 180 : 300} grid={!!v.grid} accent={str(v.accent)} />
    </div>
  ),
  usage: (v) => code("BaoSo", "bao-so", tag("BaoSo", v, defaults, [], ["path={[[0.9, 0.8], [0.6, 0.55], [0.35, 0.4], [0.1, 0.25]]}"])),
  props: [
    ["path", "[x, y][]", "", "The track: points as shares of the box, in the order the storm passes them.", "Đường đi: các điểm tính theo tỉ lệ của khung, theo thứ tự bão đi qua."],
    ["label", "string", '"Bão số 3"', "The name beside the storm.", "Tên hiện bên cạnh xoáy bão."],
    ["duration", "number", "9", "Seconds the storm takes to travel the whole track.", "Số giây bão đi hết đường."],
    ["at", "number", "0.45", "Where it stands on first paint and when motion is off, 0 to 1.", "Vị trí lúc mới hiện và khi tắt chuyển động, từ 0 đến 1."],
    ["height", "number", "260", "Height in px. The width follows the container.", "Chiều cao tính bằng px. Bề ngang theo khung chứa."],
    ["size", "number", "24", "Radius of the spiral in px.", "Bán kính xoáy bão, tính bằng px."],
    ["color", "string", "currentColor", "Colour of the grid, the points and the forecast line.", "Màu lưới, các điểm và đường dự báo."],
    ["accent", "string", '"#e2472f"', "Colour of the storm, its wake and its cone.", "Màu xoáy bão, đường đã đi và vùng dự báo."],
    ["grid", "boolean", "true", "Draw the faint grid behind.", "Vẽ lưới mờ phía sau."],
    ["along()", "(points, u) => [x, y]", "", "The point a share u of the way along a line of points.", "Điểm nằm ở tỉ lệ u dọc theo một đường gấp khúc."],
  ],
}
export default body
