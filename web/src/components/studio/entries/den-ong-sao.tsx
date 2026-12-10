import { DenOngSao } from "@/bits/den-ong-sao"
import { code, num, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 140, speed: 1, lit: true }

const body: Body = {
  origin: ["On the full moon of the eighth lunar month children carry lanterns through the streets, and the star lantern is the one in the song every child learns. It is five bamboo sticks tied into a star, cellophane glued over the points and a ring around it. A hanging lantern never quite stops turning, so it makes a calm loader.", "Rằm tháng Tám, trẻ con rước đèn đi khắp xóm, và đèn ông sao là chiếc đèn có trong bài hát đứa trẻ nào cũng thuộc. Năm thanh tre buộc thành ngôi sao, dán giấy bóng kính lên các cánh, thêm một vòng tròn bao quanh. Đèn treo thì chẳng bao giờ đứng yên hẳn, nên lấy làm biểu tượng đang tải rất hợp."],
  defaults,
  controls: [
    { k: "size", type: "range", min: 60, max: 220, step: 10, unit: " px", label: ["Size", "Kích thước"] },
    { k: "speed", type: "range", min: 0, max: 3, step: 0.1, unit: "×", label: ["Speed", "Tốc độ xoay"] },
    { k: "lit", type: "check", label: ["Candle glow", "Thắp nến"] },
  ],
  stage: "bg-[#14101f] text-[#efe6d2]",
  Demo: ({ v, small }) => <DenOngSao size={small ? 96 : num(v.size)} speed={num(v.speed)} lit={v.lit as boolean} label="Đèn ông sao" />,
  usage: (v) => code("DenOngSao", "den-ong-sao", tag("DenOngSao", v, defaults, [], ['label="Đang tải"'])),
  props: [
    ["size", "number", "140", "Width in px. With its string and tassels it is about one and a half times as tall.", "Bề ngang tính bằng px. Tính cả dây treo và tua thì cao gấp rưỡi."],
    ["colors", "string[]", "red, yellow, green, blue, pink", "The five cellophane colours, from the top point clockwise.", "Năm màu giấy bóng kính, tính từ cánh trên cùng theo chiều kim đồng hồ."],
    ["frame", "string", '"#ecd28f"', "Colour of the bamboo frame.", "Màu khung tre."],
    ["tinsel", "string", '"#f2c94c"', "Colour of the tinsel ring and of the tassel strings.", "Màu vòng kim tuyến và dây tua."],
    ["speed", "number", "1", "How fast it twists. 0 hangs still.", "Tốc độ xoay. 0 là treo yên."],
    ["lit", "boolean", "true", "A candle glow in the middle.", "Có ánh nến ở giữa."],
    ["label", "string", "", "Say what it stands for and it is announced as an image. Without it the lantern is decoration.", "Ghi nó thay cho điều gì thì trình đọc màn hình sẽ đọc như một hình. Bỏ trống thì đèn chỉ là trang trí."],
  ],
}
export default body
