// Studio · Sound Lab: small interface sounds built from Vietnamese instruments, made in the
// browser with the Web Audio API. Nothing is recorded or downloaded: each sound is a few
// oscillators and a burst of noise.
import { useRef, useState } from "react"
import { Piece, Range, Stage, Tool } from "@/components/studio/parts"
import { useT } from "@/lib/i18n"

type Ctx = AudioContext
type Play = (ac: Ctx, out: AudioNode, at: number, hz?: number) => void

const noise = (ac: Ctx, seconds: number) => {
  const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * seconds), ac.sampleRate), d = buf.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  const src = ac.createBufferSource()
  src.buffer = buf
  return src
}
const env = (ac: Ctx, out: AudioNode, at: number, peak: number, decay: number, attack = 0.002) => {
  const g = ac.createGain()
  g.gain.setValueAtTime(0.0001, at)
  g.gain.exponentialRampToValueAtTime(peak, at + attack)
  g.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay)
  g.connect(out)
  return g
}
const tone = (ac: Ctx, to: AudioNode, at: number, hz: number, stop: number, type: OscillatorType = "sine") => {
  const o = ac.createOscillator()
  o.type = type
  o.frequency.setValueAtTime(hz, at)
  o.connect(to)
  o.start(at)
  o.stop(at + stop)
  return o
}

/** Mõ: a hollow wooden block. Two close partials and a click of filtered noise. */
const mo: Play = (ac, out, at) => {
  tone(ac, env(ac, out, at, 0.7, 0.09), at, 820, 0.2)
  tone(ac, env(ac, out, at, 0.35, 0.06), at, 1240, 0.2)
  const n = noise(ac, 0.03), bp = ac.createBiquadFilter()
  bp.type = "bandpass"; bp.frequency.value = 2200; bp.Q.value = 2
  n.connect(bp).connect(env(ac, out, at, 0.5, 0.02)); n.start(at)
}
/** Trống: a skin drum. The pitch falls as the skin settles; noise for the stick. */
const trong: Play = (ac, out, at) => {
  const o = tone(ac, env(ac, out, at, 1, 0.45), at, 150, 0.6)
  o.frequency.exponentialRampToValueAtTime(52, at + 0.22)
  const n = noise(ac, 0.06), lp = ac.createBiquadFilter()
  lp.type = "lowpass"; lp.frequency.value = 900
  n.connect(lp).connect(env(ac, out, at, 0.45, 0.05)); n.start(at)
}
/** Đàn tranh: a plucked steel string (Karplus–Strong: a burst of noise run round a short loop that
 * averages it away). Worked out sample by sample, since a live feedback loop cannot be this short. */
const tranh: Play = (ac, out, at, hz = 440) => {
  const rate = ac.sampleRate, len = Math.round(rate / hz), buf = ac.createBuffer(1, Math.ceil(rate * 1.8), rate), d = buf.getChannelData(0)
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
  for (let i = len; i < d.length; i++) d[i] = (d[i - len] + d[i - len + 1]) * 0.498
  const src = ac.createBufferSource()
  src.buffer = buf
  src.connect(env(ac, out, at, 0.8, 1.7, 0.001))
  src.start(at)
}
/** Chuông: a temple bell. Partials that are not whole multiples, each dying at its own pace. */
const chuong: Play = (ac, out, at) => {
  ([[1, 0.5, 2.6], [2.01, 0.3, 1.9], [2.76, 0.22, 1.3], [4.07, 0.14, 0.8], [5.43, 0.08, 0.5]] as const)
    .forEach(([k, peak, decay]) => tone(ac, env(ac, out, at, peak, decay, 0.004), at, 392 * k, decay + 0.1))
}
/** Sênh tiền: coin clappers. A tight rattle of high, short hits. */
const senh: Play = (ac, out, at) => {
  [0, 0.045, 0.08].forEach((d, i) => {
    const n = noise(ac, 0.03), hp = ac.createBiquadFilter()
    hp.type = "highpass"; hp.frequency.value = 5200 + i * 600
    n.connect(hp).connect(env(ac, out, at + d, 0.4 - i * 0.08, 0.035)); n.start(at + d)
  })
}

// The đàn tranh's five-note scale (điệu Bắc): hò xự xang xê cống, then liu an octave up.
const SCALE: [string, number][] = [["Hò", 293.66], ["Xự", 329.63], ["Xang", 392], ["Xê", 440], ["Cống", 493.88], ["Liu", 587.33]]

export function SoundLab() {
  const t = useT()
  const [volume, setVolume] = useState(60)
  const [last, setLast] = useState("")
  const audio = useRef<{ ac: Ctx; out: GainNode } | null>(null)
  const ring = (name: string, play: Play, hz?: number, again = 0) => {
    const Ctor = window.AudioContext
    if (!audio.current) { const ac = new Ctor(), out = ac.createGain(); out.connect(ac.destination); audio.current = { ac, out } }
    const { ac, out } = audio.current
    void ac.resume()
    out.gain.value = (volume / 100) * 0.6
    play(ac, out, ac.currentTime + 0.01, hz)
    for (let i = 1; i <= again; i++) play(ac, out, ac.currentTime + 0.01 + i * 0.16, hz)
    setLast(name)
  }
  const sounds: [string, string, string, Play, number][] = [
    ["mo", "Mõ", t("A tap, a tick, a toggle", "Chạm, tick, bật tắt"), mo, 0],
    ["trong", "Trống", t("Done, sent, paid", "Xong, đã gửi, đã thanh toán"), trong, 0],
    ["chuong", "Chuông", t("A notice that deserves a pause", "Thông báo đáng dừng lại một nhịp"), chuong, 0],
    ["senh", "Sênh tiền", t("Money in: a coin sound for a payment", "Tiền về: tiếng xu cho một khoản thanh toán"), senh, 1],
  ]
  const btn = "rounded-xl border border-input bg-popover text-left transition-[border-color,transform] hover:border-gold active:scale-[0.98]"
  return (
    <Tool id="sounds" n="06 · Sound Lab" title={t("Interface sounds from Vietnamese instruments", "Tiếng giao diện từ nhạc cụ Việt")}
      lead={t("A wooden mõ for a tap, a drum for “done”, a temple bell for a notice, a plucked đàn tranh for a scale. Made in the browser, so there is no audio file to load.", "Tiếng mõ cho một cú chạm, tiếng trống cho “xong”, chuông chùa cho thông báo, đàn tranh cho thang âm. Tạo ngay trong trình duyệt nên không phải tải file âm thanh nào.")}>
      <div className="grid gap-8 lg:grid-cols-2">
        <Piece title={t("Signals", "Tín hiệu")} note={t("Press to hear each one.", "Bấm để nghe từng tiếng.")}>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {sounds.map(([id, name, use, play, again]) => (
              <button key={id} type="button" className={`${btn} px-4 py-3.5`} onClick={() => ring(name, play, undefined, again)}>
                <span className="block text-[15px] font-semibold">{name}</span>
                <span className="mt-0.5 block text-[13px] text-muted-foreground">{use}</span>
              </button>
            ))}
          </div>
        </Piece>
        <Piece title="Đàn tranh" note={t("Six strings of the northern five-note scale. Good for a rising chime: play them left to right.", "Sáu dây theo thang năm cung điệu Bắc. Hợp làm chuỗi âm đi lên: bấm từ trái sang phải.")}>
          <Stage className="flex items-end gap-1.5 p-4">
            {SCALE.map(([name, hz], i) => (
              <button key={name} type="button" className={`${btn} flex flex-1 flex-col items-center justify-end pb-3 text-center`} style={{ height: 150 - i * 12 }} onClick={() => ring(name, tranh, hz)}>
                <span className="text-sm font-semibold">{name}</span>
                <span className="font-mono text-[11px] text-muted-foreground">{Math.round(hz)} Hz</span>
              </button>
            ))}
          </Stage>
        </Piece>
      </div>
      <div className="mt-6 flex flex-wrap items-end gap-6">
        <div className="w-56"><Range label={t("Volume", "Âm lượng")} value={volume} min={0} max={100} step={5} unit="%" onChange={setVolume} /></div>
        <p className="text-sm text-muted-foreground" aria-live="polite">{last ? t(`Played: ${last}`, `Vừa phát: ${last}`) : t("Nothing plays until you press a sound.", "Chưa phát gì cho tới khi bạn bấm.")}</p>
      </div>
    </Tool>
  )
}
