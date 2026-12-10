import { BangGia, type BangGiaItem } from "@/bits/bang-gia"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { look: "paint", title: "Hôm nay có", width: 280, _soldOut: true }

const items = (soldOut: boolean): BangGiaItem[] => [
  { name: "Phở bò", price: 45000 },
  { name: "Bún chả", price: 40000 },
  { name: "Cơm tấm sườn", price: 35000 },
  { name: "Bánh cuốn", price: 30000, soldOut },
  { name: "Trà đá", price: 5000 },
]

const body: Body = {
  origin: ["Small eateries hang their menu on the wall: a tin sign painted by hand, or a blackboard rewritten when prices change. Prices are written in thousands with a \"k\", and a dish that has run out for the day is simply crossed off.", "Quán nhỏ treo thực đơn lên tường: tấm bảng tôn sơn tay, hoặc tấm bảng đen viết phấn, giá đổi thì xoá viết lại. Giá ghi theo nghìn với chữ \"k\", món nào hôm đó hết thì gạch đi là xong."],
  defaults,
  controls: [
    { k: "look", type: "chips", label: ["Board", "Kiểu bảng"], options: [["paint", "Painted tin", "Bảng tôn sơn"], ["chalk", "Blackboard", "Bảng phấn"]] },
    { k: "title", type: "text", label: ["Heading", "Tiêu đề"] },
    { k: "width", type: "range", min: 220, max: 380, step: 10, unit: " px", label: ["Width", "Bề ngang"] },
    { k: "_soldOut", type: "check", label: ["Bánh cuốn sold out", "Bánh cuốn đã hết"] },
  ],
  Demo: ({ v, small }) => {
    const list = items(v._soldOut === true)
    return <BangGia items={small ? list.slice(1, 5) : list} title={str(v.title)} look={str(v.look) === "chalk" ? "chalk" : "paint"} width={small ? 168 : num(v.width)} />
  },
  usage: (v) => code("BangGia", "bang-gia", tag("BangGia", v, defaults, [], ["items={items}"]), `\nconst items = [\n  { name: "Phở bò", price: 45000 },\n  { name: "Bún chả", price: 40000 },\n  { name: "Cơm tấm sườn", price: 35000 },\n  { name: "Bánh cuốn", price: 30000${v._soldOut === true ? ", soldOut: true" : ""} },\n  { name: "Trà đá", price: 5000 },\n];\n`),
  props: [
    ["items", "{ name: string; price: number; soldOut?: boolean }[]", "", "The dishes. Prices are in đồng and shown in thousands: 35000 is \"35k\", 12500 is \"12,5k\".", "Các món. Giá tính bằng đồng, hiện theo nghìn: 35000 là \"35k\", 12500 là \"12,5k\"."],
    ["title", "string", '"Hôm nay có"', "The heading of the board.", "Dòng tiêu đề trên bảng."],
    ["look", '"paint" | "chalk"', '"paint"', "A painted tin sign or a blackboard in a wooden frame.", "Bảng tôn sơn tay hoặc bảng đen viết phấn có khung gỗ."],
    ["width", "number", "280", "Width in px. It never grows wider than its container.", "Bề ngang tính bằng px. Không bao giờ rộng hơn khung chứa."],
    ["soldOutLabel", "string", '"hết"', "The word written beside a sold-out dish.", "Chữ ghi cạnh món đã hết."],
    ["board", "string", "", "Colour of the board. Each look has its own default.", "Màu bảng. Mỗi kiểu có màu mặc định riêng."],
    ["ink", "string", "", "Colour of the dish names.", "Màu tên món."],
    ["accent", "string", "", "Colour of the heading, the prices and the strike.", "Màu tiêu đề, giá tiền và nét gạch."],
    ["font", "string", "", "Font stack for the lettering.", "Font chữ cho bảng."],
  ],
}
export default body
