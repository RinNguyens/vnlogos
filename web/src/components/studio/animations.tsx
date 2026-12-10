// Studio · Animals: the stippled animals moving the way each animal does (the engine is
// components/site/muon-loai.ts). LineDraw and SealStamp, which started here, are components of
// their own now (src/bits/).
import { MuonLoai } from "@/components/site/footer"
import { Piece, Tool } from "@/components/studio/parts"
import { useT } from "@/lib/i18n"

export function Animations() {
  const t = useT()
  return (
    <Tool id="animations" n="02 · Muôn loài" title={t("Drawn by hand, moving like the real thing", "Vẽ tay, chuyển động như thật")}
      lead={t("Each stippled animal is a few thousand dots, and each moves the way that animal does: the elephant swings its trunk, the crane rows on slow wingbeats, the squid jets.", "Mỗi con vật vẽ chấm gồm vài nghìn chấm, và con nào chuyển động theo cách của con đó: voi đung đưa vòi, sếu sải cánh chậm, mực phụt nước mà lao đi.")}>
      <div className="grid gap-10">
        <Piece title={t("Muôn loài, in dots", "Muôn loài bằng chấm")} note={t("Twenty-two animals, forest to sea and sky. Drag to look around.", "Hai mươi hai loài, từ rừng ra biển, lên trời. Kéo để xoay xem.")}>
          <div className="overflow-hidden rounded-xl border [&_.nb]:h-[440px] [&_.nb]:border-b-0"><MuonLoai /></div>
        </Piece>
      </div>
    </Tool>
  )
}
