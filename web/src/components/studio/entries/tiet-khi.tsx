import { TietKhi } from "@/bits/tiet-khi"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 320, names: true, _day: "now" }
// A day in the middle of one term of each season, to look around the ring.
const DAYS: Record<string, [number, number]> = { xuan: [1, 10], ha: [5, 28], thu: [8, 15], dong: [11, 28] }

const body: Body = {
  origin: ["The lunar months drift against the seasons, so farmers kept a second, solar count: the year cut into 24 terms, each 15 degrees of the sun's path. They still tell people when to sow, when the drizzle comes and when to visit the graves at Thanh minh, and wall calendars print them next to the lunar date.", "Tháng âm lệch dần so với thời tiết, nên nhà nông giữ thêm một cách tính theo mặt trời: chia năm làm 24 tiết, mỗi tiết ứng với 15 độ trên đường đi của mặt trời. Đến giờ người ta vẫn nhìn tiết khí để biết lúc nào gieo mạ, lúc nào mưa phùn, lúc nào đi tảo mộ Thanh minh, và lịch treo tường vẫn in nó bên cạnh ngày âm."],
  defaults,
  controls: [
    { k: "_day", type: "chips", label: ["Day", "Ngày"], options: [["now", "Today", "Hôm nay"], ["xuan", "10 Feb", "10/2"], ["ha", "28 Jun", "28/6"], ["thu", "15 Sep", "15/9"], ["dong", "28 Dec", "28/12"]] },
    { k: "size", type: "range", min: 240, max: 420, step: 10, unit: " px", label: ["Size", "Đường kính"] },
    { k: "names", type: "check", label: ["Names on the ring", "Ghi tên trên vòng"] },
  ],
  Demo: ({ v, small }) => {
    const day = DAYS[String(v._day)] as [number, number] | undefined
    return <TietKhi date={day ? new Date(2026, day[0], day[1], 12) : undefined} size={small ? 164 : num(v.size)} names={small ? false : v.names === true} />
  },
  usage: (v) => code("TietKhi", "tiet-khi", tag("TietKhi", v, defaults, [])),
  props: [
    ["date", "Date", "", "The day to mark. Defaults to today.", "Ngày cần đánh dấu. Mặc định là hôm nay."],
    ["size", "number", "320", "Diameter in px.", "Đường kính tính bằng px."],
    ["colors", "[string, string, string, string]", "", "Four colours: spring, summer, autumn, winter.", "Bốn màu: xuân, hạ, thu, đông."],
    ["color", "string", '"currentColor"', "Colour of the names and the lines.", "Màu chữ và nét vẽ."],
    ["names", "boolean", "true", "Write the 24 names on the ring. Turn it off below about 240 px.", "Ghi 24 tên lên vòng. Dưới khoảng 240 px thì nên tắt vì chữ quá nhỏ."],
  ],
}
export default body
