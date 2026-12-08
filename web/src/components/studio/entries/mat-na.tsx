import { MatNa, type MatNaCharacter } from "@/bits/mat-na"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { seed: 7, size: 96, _character: "auto", _ground: false }
const role = (v: Vals) => (v._character === "auto" ? undefined : (str(v._character) as MatNaCharacter))

const body: Body = {
  origin: ["In hát bội, the classical opera of central and southern Vietnam, the audience reads a character from the painted face before a word is sung: red for the loyal, white for the cunning, black for the upright and hot-tempered. An avatar does the same job: one look, and you know who it is.", "Trong hát bội, khán giả nhìn mặt là biết vai trước khi nghe câu hát nào: mặt đỏ là người trung, mặt trắng là kẻ gian, mặt đen là người cương trực, nóng nảy. Avatar cũng làm đúng việc đó: nhìn một cái là biết ai."],
  defaults,
  controls: [
    { k: "seed", type: "range", min: 1, max: 60, step: 1, label: ["Seed", "Hạt giống"] },
    { k: "_character", type: "chips", label: ["Role", "Vai"], options: [["auto", "By seed", "Theo hạt giống"], ["loyal", "Loyal", "Trung"], ["cunning", "Cunning", "Gian"], ["upright", "Upright", "Cương trực"]] },
    { k: "size", type: "range", min: 48, max: 180, step: 4, unit: " px", label: ["Size", "Kích thước"] },
    { k: "_ground", type: "check", label: ["Round ground", "Nền tròn"] },
  ],
  Demo: ({ v, small }) => {
    const s = num(v.seed), ground = v._ground === true ? "#e7c98a" : undefined
    if (small) return <div className="flex items-center gap-2">{[s, s + 1, s + 2].map((n) => <MatNa key={n} seed={n} size={62} ground={ground} />)}</div>
    return (
      <div className="flex flex-wrap items-end justify-center gap-4">
        <MatNa seed={s} character={role(v)} size={num(v.size)} ground={ground} />
        {[s + 1, s + 2, s + 3].map((n) => <MatNa key={n} seed={n} character={role(v)} size={Math.round(num(v.size) * 0.5)} ground={ground} />)}
      </div>
    )
  },
  stage: "bg-[#2a211b] text-[#e8dcc6]",
  usage: (v) => code("MatNa", "mat-na", tag("MatNa", v, defaults, ["seed"], [...(v._character === "auto" ? [] : [`character="${str(v._character)}"`]), ...(v._ground === true ? ['ground="#e7c98a"'] : [])]) + '\n<MatNa seed="lan@example.com" size={40} />'),
  props: [
    ["seed", "number | string", "1", "A number, or any text such as a name: the same seed always gives the same face.", "Một con số, hoặc chữ bất kỳ như tên người: cùng hạt giống thì luôn ra cùng một mặt."],
    ["character", '"loyal" | "cunning" | "upright"', "", "The role. Leave it out and the seed chooses.", "Vai diễn. Bỏ trống thì hạt giống tự chọn."],
    ["size", "number", "96", "Width and height in px.", "Bề ngang và chiều cao, tính bằng px."],
    ["ground", "string", "", "Colour of a round ground behind the face.", "Màu nền tròn phía sau gương mặt."],
    ["label", "string", "", "What a screen reader says. Defaults to the name of the role.", "Câu trình đọc màn hình đọc. Mặc định là tên vai."],
  ],
}
export default body
