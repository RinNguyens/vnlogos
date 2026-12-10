import { HoaDao } from "@/bits/hoa-dao"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { kind: "dao", corner: "top-left", seed: 7, petals: 14, size: 0.8 }

const body: Body = {
  origin: ["Before Tết a house in the North brings in a branch of peach blossom and a house in the South a pot of yellow mai, and both are timed to open in the first days of the year. One prop switches between them, so the same page can greet both halves of the country.", "Giáp Tết, nhà ngoài Bắc mang về một cành đào, nhà trong Nam chưng một chậu mai, và ai cũng canh cho hoa nở đúng mấy ngày đầu năm. Chỉ đổi một prop là trang của bạn chào được cả hai miền."],
  defaults,
  controls: [
    { k: "kind", type: "chips", label: ["Flower", "Loại hoa"], options: [["dao", "Peach (North)", "Đào (Bắc)"], ["mai", "Mai (South)", "Mai (Nam)"]] },
    { k: "corner", type: "chips", label: ["Corner", "Góc"], options: [["top-left", "Top left", "Trên trái"], ["top-right", "Top right", "Trên phải"], ["bottom-left", "Bottom left", "Dưới trái"], ["bottom-right", "Bottom right", "Dưới phải"]] },
    { k: "seed", type: "range", min: 1, max: 40, step: 1, label: ["Seed", "Dáng cành"] },
    { k: "petals", type: "range", min: 0, max: 40, step: 1, label: ["Falling petals", "Cánh hoa rơi"] },
    { k: "size", type: "range", min: 0.4, max: 1.2, step: 0.05, label: ["Reach", "Độ vươn"] },
  ],
  stage: "bg-[#f4e9d8] text-[#3a2a22]",
  fill: true,
  Demo: ({ v, small }) => (
    <HoaDao kind={str(v.kind) as "dao" | "mai"} corner={str(v.corner) as "top-left"} seed={num(v.seed)} petals={small ? Math.min(8, num(v.petals)) : num(v.petals)} size={num(v.size)} style={{ position: "absolute", inset: 0 }} />
  ),
  usage: (v) => code("HoaDao", "hoa-dao", tag("HoaDao", v, defaults, [], ['className="min-h-96"'], "<h1>Chúc mừng năm mới</h1>")),
  props: [
    ["kind", '"dao" | "mai"', '"dao"', "Pink peach blossom of the North, or yellow apricot blossom of the South.", "Đào hồng của miền Bắc hay mai vàng của miền Nam."],
    ["corner", '"top-left" | "top-right" | "bottom-left" | "bottom-right"', '"top-left"', "The corner the branch grows from.", "Góc mà cành hoa vươn ra."],
    ["seed", "number", "7", "A different seed grows a different branch.", "Đổi số là đổi dáng cành."],
    ["size", "number", "0.8", "How far the branch reaches, as a share of the box.", "Cành vươn xa tới đâu so với khung."],
    ["petals", "number", "14", "How many petals are in the air at once. 0 for none.", "Số cánh hoa đang rơi cùng lúc. 0 là không rơi."],
    ["duration", "number", "4", "Seconds the branch takes to grow and flower.", "Số giây để cành mọc và nở hết hoa."],
    ["branch", "string", '"#4a3329"', "Colour of the wood.", "Màu thân cành."],
    ["children", "ReactNode", "", "Content shown in front of the branch.", "Nội dung nằm phía trước cành hoa."],
    ["hoaDaoBranch", "(seed: number) => { twigs, blooms, span }", "", "Exported helper: the branch and its flowers as plain data.", "Hàm xuất kèm: cành và hoa dưới dạng dữ liệu thuần."],
  ],
}
export default body
