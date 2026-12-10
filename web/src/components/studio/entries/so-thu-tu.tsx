import { useEffect, useState } from "react"
import { SoThuTu } from "@/bits/so-thu-tu"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { number: 45, counter: "3", history: 3, color: "#ff3b26", _auto: true }

// With "call next" on, the demo calls a new number every few seconds, the way a real board runs all morning.
function Live({ v, small }: { v: Vals; small?: boolean }) {
  const [step, setStep] = useState(0)
  const auto = v._auto === true
  useEffect(() => {
    if (!auto) return
    const id = setInterval(() => setStep((s) => s + 1), 3600)
    return () => clearInterval(id)
  }, [auto])
  const number = ((num(v.number) + step - 1) % 999) + 1
  const counter = step === 0 ? Number(v.counter) : ((Number(v.counter) + step * 3) % 6) + 1
  return <SoThuTu number={number} counter={counter} history={small ? 2 : num(v.history)} color={str(v.color)} width={small ? 210 : 340} />
}

const body: Body = {
  origin: ["You take a slip with a number at the door of a bank, a hospital or a ward office, then sit and watch the red board until a voice and the board call you to a counter. Anything with a turn order on a web page, from an order queue to a support line, can borrow it.", "Vào ngân hàng, bệnh viện hay phường, ai cũng bấm lấy một tờ phiếu có số rồi ngồi nhìn cái bảng đèn đỏ cho tới khi loa và bảng gọi mình đến quầy. Trang web nào có chuyện xếp lượt, từ hàng đợi đơn hàng đến tổng đài hỗ trợ, đều mượn được."],
  defaults,
  controls: [
    { k: "number", type: "range", min: 1, max: 999, label: ["Number called", "Số đang gọi"] },
    { k: "counter", type: "chips", label: ["Counter", "Quầy"], options: [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"]] },
    { k: "history", type: "range", min: 0, max: 4, label: ["Earlier calls shown", "Số lượt cũ hiện ra"] },
    { k: "color", type: "color", label: ["LED colour", "Màu đèn"], options: ["#ff3b26", "#ffb21e", "#41f07a", "#e8eef2"] },
    { k: "_auto", type: "check", label: ["Call next every few seconds", "Tự gọi số tiếp theo"] },
  ],
  Demo: ({ v, small }) => <Live v={v} small={small} />,
  usage: (v) => code("SoThuTu", "so-thu-tu", tag("SoThuTu", { ...v, counter: Number(v.counter) }, { ...defaults, counter: 3 }, ["number", "counter"])),
  props: [
    ["number", "number", "", "The number being called now.", "Số đang được gọi."],
    ["counter", "number | string", "", "The counter (quầy) or room it is called to.", "Quầy hoặc phòng mời đến."],
    ["digits", "number", "3", "Digits the number is padded to: 45 shows as 045.", "Số chữ số tối thiểu: 45 hiện thành 045."],
    ["history", "number", "3", "How many earlier calls are listed under the current one.", "Số lượt đã gọi hiện bên dưới số hiện tại."],
    ["recent", "{ number, counter }[]", "", "The earlier calls to start with, newest first. Leave it out and the board makes up the few before number.", "Các lượt đã gọi lúc đầu, mới nhất trước. Bỏ trống thì bảng tự điền mấy số liền trước."],
    ["numberLabel", "string", '"MỜI SỐ"', "Header over the number column.", "Tiêu đề cột số."],
    ["counterLabel", "string", '"ĐẾN QUẦY"', "Header over the counter column.", "Tiêu đề cột quầy."],
    ["message", "string", '"Xin mời khách hàng có số thứ tự {number} đến quầy số {counter}"', "The scrolling line under the board. {number} and {counter} are filled in. An empty string hides it.", "Dòng chữ chạy dưới bảng, {number} và {counter} được thay bằng số thật. Để chuỗi rỗng thì ẩn đi."],
    ["color", "string", '"#ff3b26"', "Colour of the LEDs.", "Màu đèn LED."],
    ["accent", "string", '"#1c3f8f"', "Colour of the header strip.", "Màu dải tiêu đề."],
    ["board", "string", '"#0c0b0a"', "Colour of the board behind the LEDs.", "Màu nền bảng sau đèn."],
    ["width", "number", "320", "The widest it grows, in px. It shrinks with its container.", "Bề ngang tối đa tính bằng px. Khung hẹp hơn thì co theo."],
  ],
}
export default body
