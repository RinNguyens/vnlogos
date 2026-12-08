import { DaCau } from "@/bits/da-cau"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { height: 200, speed: 1, color: "#e2457a" }

const body: Body = {
  origin: ["Đá cầu is played in schoolyards and parks all over Vietnam: a few feathers tied into a stack of rubber discs, kept in the air with the feet for as long as you can. The idle bounce makes a loader, and a click turns the wait into a game.", "Đá cầu có ở mọi sân trường, mọi công viên: mấy cọng lông cắm vào chồng đế cao su, tâng bằng chân sao cho càng lâu rơi càng tốt. Lúc để yên, quả cầu nảy đều như một biểu tượng đang tải; bấm vào thì lúc chờ thành một trò chơi."],
  defaults,
  controls: [
    { k: "height", type: "range", min: 140, max: 280, step: 10, unit: " px", label: ["Height", "Chiều cao"] },
    { k: "speed", type: "range", min: 0.6, max: 1.6, step: 0.1, label: ["Speed", "Tốc độ"] },
    { k: "color", type: "color", label: ["Feathers", "Màu lông"], options: ["#e2457a", "#2f9e6e", "#f2b632", "#2b7fc4"] },
  ],
  Demo: ({ v, small }) => <DaCau width={small ? 96 : 150} height={small ? 160 : num(v.height)} speed={num(v.speed)} color={str(v.color)} />,
  usage: (v) => code("DaCau", "da-cau", tag("DaCau", v, defaults, [], ["onStreak={(n) => console.log(n)}"])),
  props: [
    ["width", "number", "130", "Width in px.", "Bề ngang tính bằng px."],
    ["height", "number", "200", "Height in px: the room the shuttlecock has to fly.", "Chiều cao tính bằng px: khoảng trời cho quả cầu bay."],
    ["color", "string", '"#e2457a"', "Colour of the dyed feathers.", "Màu lông nhuộm."],
    ["speed", "number", "1", "How fast everything happens.", "Mọi thứ diễn ra nhanh hay chậm."],
    ["label", "string", '"Bấm để đá cầu"', "Shown while nobody is kicking. Also what a screen reader says.", "Dòng chữ hiện khi chưa ai đá, cũng là câu trình đọc màn hình đọc."],
    ["onStreak", "(streak: number) => void", "", "Called with the streak after every kick, and with 0 when the shuttlecock lands.", "Được gọi với số lần tâng sau mỗi cú đá, và với 0 khi cầu rơi."],
  ],
}
export default body
