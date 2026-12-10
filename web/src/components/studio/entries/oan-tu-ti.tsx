import { OanTuTi, type OanTuTiHand } from "@/bits/oan-tu-ti"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { size: 120, _pick: "random", color: "#f0c9a0", caption: true }

const body: Body = {
  origin: ["Before any game, Vietnamese children settle who goes first with oẳn tù tì: three shakes of the fist on the three beats, then búa, bao or kéo. It is a random choice people already know how to read, so it suits a small draw, a tie-break, or a button that picks for you.", "Trước trò nào cũng vậy, muốn biết ai đi trước thì oẳn tù tì: lắc nắm tay ba nhịp theo ba tiếng hô rồi ra búa, bao hoặc kéo. Đây là kiểu chọn ngẫu nhiên ai nhìn cũng hiểu, nên hợp với một lượt rút thăm nhỏ, một lần phân định hòa, hay một nút chọn giùm."],
  defaults,
  controls: [
    { k: "_pick", type: "chips", label: ["Hand", "Ra gì"], options: [["random", "Random", "Ngẫu nhiên"], ["rock", "Rock", "Búa"], ["paper", "Paper", "Bao"], ["scissors", "Scissors", "Kéo"]] },
    { k: "size", type: "range", min: 70, max: 180, step: 10, unit: " px", label: ["Size", "Kích thước"] },
    { k: "color", type: "color", label: ["Skin", "Màu da"], options: ["#f0c9a0", "#e0ac7e", "#c68a5b", "#f6dcc0"] },
    { k: "caption", type: "check", label: ["Show the chant", "Hiện câu hô"] },
  ],
  Demo: ({ v, small }) => <OanTuTi size={small ? 84 : num(v.size)} pick={v._pick === "random" ? undefined : (str(v._pick) as OanTuTiHand)} color={str(v.color)} caption={v.caption === true} />,
  usage: (v) => code("OanTuTi", "oan-tu-ti", tag("OanTuTi", v, defaults, [], [...(v._pick === "random" ? [] : [`pick="${str(v._pick)}"`]), "onResult={(hand) => console.log(hand)}"])),
  props: [
    ["size", "number", "120", "Width in px.", "Bề ngang tính bằng px."],
    ["pick", '"rock" | "paper" | "scissors"', "", "Always throw this hand. Left out, each round is drawn at random.", "Luôn ra đúng kiểu này. Bỏ trống thì mỗi lượt ra ngẫu nhiên."],
    ["onResult", "(hand: OanTuTiHand) => void", "", "Called with the hand when it opens.", "Được gọi với kiểu tay vừa ra."],
    ["color", "string", '"#f0c9a0"', "Colour of the skin.", "Màu da."],
    ["sleeve", "string", '"#c8201a"', "Colour of the cuff.", "Màu cổ tay áo."],
    ["chant", "[string, string, string]", '["Oẳn", "tù", "tì"]', "The three beats of the chant.", "Ba tiếng hô."],
    ["names", "[string, string, string]", '["Búa", "Bao", "Kéo"]', "What each hand is called, in the order rock, paper, scissors.", "Tên từng kiểu tay, theo thứ tự búa, bao, kéo."],
    ["caption", "boolean", "true", "Show the chant and the name of the hand under it.", "Hiện câu hô và tên kiểu tay bên dưới."],
  ],
}
export default body
