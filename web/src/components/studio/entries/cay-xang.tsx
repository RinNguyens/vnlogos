import { CayXang } from "@/bits/cay-xang"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { amount: "50000", price: 21500, fuel: "XĂNG RON 95-III", _screen: "lcd", width: 300 }

// The windows people know: the greenish LCD of newer pumps and the red or green LED of older ones.
const SCREENS: Record<string, { ink: string; screen: string }> = {
  lcd: { ink: "#17200f", screen: "#c9d4a2" },
  led: { ink: "#ff4b2b", screen: "#1a0806" },
  green: { ink: "#62f27e", screen: "#06150b" },
}
// Petrol grades get a red or green strip at most stations, diesel an amber one.
const accentOf = (fuel: string) => (fuel.startsWith("DẦU") ? "#d08a12" : fuel.includes("E5") ? "#1f7a3a" : "#c8201a")

const body: Body = {
  origin: ["At a Vietnamese petrol station most customers are on motorbikes and ask for an amount, not a volume: \"đổ 50 nghìn\". Everyone waits watching the two counters climb, which makes the display a natural progress indicator for a payment or a top-up.", "Ở cây xăng Việt Nam, phần lớn khách đi xe máy và gọi theo tiền chứ không theo lít: \"đổ 50 nghìn\". Ai cũng đứng nhìn hai dãy số chạy lên, nên cái màn hình này hợp làm thanh tiến trình cho một lần thanh toán hay nạp tiền."],
  defaults,
  controls: [
    { k: "amount", type: "chips", label: ["Amount asked for", "Khách gọi"], options: [["20000", "20k"], ["50000", "50k"], ["100000", "100k"], ["150000", "150k"]] },
    { k: "price", type: "range", min: 18000, max: 26000, step: 10, unit: " đ/lít", label: ["Price per litre", "Đơn giá"] },
    { k: "fuel", type: "chips", label: ["Grade", "Loại xăng"], options: [["XĂNG RON 95-III", "RON 95"], ["XĂNG E5 RON 92", "E5 RON 92"], ["DẦU DO 0,05S", "Dầu DO"]] },
    { k: "_screen", type: "chips", label: ["Screen", "Màn hình"], options: [["lcd", "LCD"], ["led", "Red LED", "LED đỏ"], ["green", "Green LED", "LED xanh"]] },
    { k: "width", type: "range", min: 240, max: 380, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
  ],
  Demo: ({ v, small }) => {
    const s = SCREENS[str(v._screen)]
    return <CayXang amount={Number(v.amount)} price={num(v.price)} fuel={str(v.fuel)} accent={accentOf(str(v.fuel))} ink={s.ink} screen={s.screen} width={small ? 190 : num(v.width)} />
  },
  usage: (v) => {
    const s = SCREENS[str(v._screen)]
    const accent = accentOf(str(v.fuel))
    const extra = [...(accent === "#c8201a" ? [] : [`accent="${accent}"`]), ...(str(v._screen) === "lcd" ? [] : [`ink="${s.ink}"`, `screen="${s.screen}"`])]
    return code("CayXang", "cay-xang", tag("CayXang", { ...v, amount: Number(v.amount) }, { ...defaults, amount: 50000 }, [], extra))
  },
  props: [
    ["amount", "number", "50000", "The amount asked for, in đồng. The pump stops when the money counter reaches it.", "Số tiền khách gọi, tính bằng đồng. Bơm dừng khi số tiền chạm con số này."],
    ["liters", "number", "", "Fill by volume instead: the litres to stop at. Wins over amount.", "Đổ theo lít thay vì theo tiền. Có giá trị này thì bỏ qua amount."],
    ["price", "number", "21500", "Price per litre, in đồng.", "Đơn giá một lít, tính bằng đồng."],
    ["flow", "number", "0.6", "Litres per second once the nozzle is fully open.", "Số lít mỗi giây khi vòi mở hết cỡ."],
    ["fuel", "string", '"XĂNG RON 95-III"', "The grade printed on the strip above the display.", "Loại nhiên liệu in trên dải màu phía trên màn hình."],
    ["accent", "string", '"#c8201a"', "Colour of the strip with the grade.", "Màu dải ghi loại xăng."],
    ["ink", "string", '"#17200f"', "Colour of the lit segments.", "Màu các nét số đang sáng."],
    ["screen", "string", '"#c9d4a2"', "Colour of the screen behind the segments.", "Màu nền màn hình sau các nét số."],
    ["width", "number", "300", "The widest it grows, in px. It shrinks with its container.", "Bề ngang tối đa tính bằng px. Khung hẹp hơn thì co theo."],
    ["onDone", "() => void", "", "Called once the counters stop.", "Được gọi khi hai dãy số dừng lại."],
  ],
}
export default body
