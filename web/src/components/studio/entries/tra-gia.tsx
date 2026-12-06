import { TraGia } from "@/bits/tra-gia"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { asking: 150000, step: "1000", dealLabel: "Chốt", accent: "#d9482b" }

const body: Body = {
  origin: ["At a market without price tags the first number is only where the talk starts. The buyer names a lower one, the seller complains she is losing money, and they meet somewhere in between. A discount picked this way feels earned, which a coupon field never does.", "Chợ không niêm yết giá thì con số đầu tiên chỉ là chỗ bắt đầu câu chuyện. Người mua trả xuống, người bán than lỗ vốn, rồi hai bên gặp nhau ở khoảng giữa. Giảm giá kiểu này người ta thấy như mình giành được, điều mà ô nhập mã không bao giờ làm nổi."],
  defaults,
  controls: [
    { k: "asking", type: "range", min: 50000, max: 500000, step: 10000, unit: " đ", label: ["Asking price", "Giá nói thách"] },
    { k: "step", type: "chips", label: ["Step", "Mỗi nấc"], options: [["1000", "1.000 đ"], ["5000", "5.000 đ"], ["10000", "10.000 đ"]] },
    { k: "dealLabel", type: "text", label: ["Word on the stamp", "Chữ khi chốt"] },
    { k: "accent", type: "color", label: ["Accent", "Màu nhấn"], options: ["#d9482b", "#1f7ac2", "#2e9a57", "#b7791f"] },
  ],
  Demo: ({ v, small }) => <TraGia key={`${v.asking}-${v.step}`} asking={num(v.asking)} step={Number(v.step)} dealLabel={str(v.dealLabel)} accent={str(v.accent)} style={{ maxWidth: small ? 230 : 320 }} />,
  usage: (v) => code("TraGia", "tra-gia", tag("TraGia", { ...v, step: Number(v.step) }, { ...defaults, step: 1000 }, ["asking"], ["onDeal={(price) => console.log(price)}"])),
  props: [
    ["asking", "number", "150000", "The price the seller asks for. The slider starts here.", "Giá người bán đưa ra. Thanh trượt bắt đầu từ đây."],
    ["min", "number", "", "The lowest offer the slider allows. Defaults to 30% of the asking price.", "Mức trả thấp nhất kéo được. Mặc định là 30% giá nói thách."],
    ["floor", "number", "", "The lowest price the seller takes: let go below it and the price comes back up to it. Defaults to 60% of asking.", "Giá chót của người bán: buông tay ở dưới mức này thì giá bật lại lên đúng mức đó. Mặc định là 60% giá nói thách."],
    ["step", "number", "1000", "How much one step of the slider is.", "Mỗi nấc trượt là bao nhiêu tiền."],
    ["value", "number", "", "The current offer, if you keep it yourself.", "Giá đang trả, nếu bạn tự giữ."],
    ["onChange", "(price: number) => void", "", "Called while the price is dragged.", "Được gọi trong lúc kéo."],
    ["onDeal", "(price: number) => void", "", "Called with the agreed price when the slider is let go.", "Được gọi với giá đã chốt khi buông tay."],
    ["says", "string[]", "", "What the seller says, from the worst offer to the full price.", "Câu người bán nói, từ lúc bị trả rẻ nhất đến lúc được giá."],
    ["dealLabel", "string", '"Chốt"', "The word on the stamp when the deal is struck.", "Chữ đóng lên khi hai bên chốt giá."],
    ["accent", "string", '"#d9482b"', "Colour of the slider and the stamp.", "Màu thanh trượt và con dấu chốt."],
    ["ariaLabel", "string", '"Trả giá"', "Label of the slider for screen readers.", "Nhãn của thanh trượt cho trình đọc màn hình."],
  ],
}
export default body
