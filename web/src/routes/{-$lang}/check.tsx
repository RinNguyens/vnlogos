// Logo check: drop in a logo file from anywhere and see which logo it is, what happened to it (stretched,
// recoloured, blown up, left on a box) and take the library's clean file instead. Nothing is uploaded:
// the reading is lib/logo-print.ts and lib/logo-check.ts, in the browser.
import { useCallback, useEffect, useRef, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { UploadIcon } from "lucide-react"
import { NOTE, PAGE, PILL, PILL_INK, PageTop, SectionTop, TRAY, CARD } from "@/components/site/page-kit"
import { SiteLink } from "@/components/site/site-link"
import { FileCheck } from "@/components/tools/file-check"
import { bankById, bankFiles, brands, techCount } from "@/lib/data"
import { tFor, toLang, useT } from "@/lib/i18n"
import { canvasOf, libraryBlob, loadPrints, openPicture, toBlob } from "@/lib/logo-library"
import { seo } from "@/lib/seo"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/{-$lang}/check")({
  head: ({ params }) => {
    const t = tFor(toLang(params.lang))
    return seo({
      lang: toLang(params.lang), path: "check/",
      title: t("Logo check: is this logo file stretched, blurry or off colour? · vnlogos", "Kiểm tra file logo: méo, mờ, sai màu? · vnlogos"),
      description: t("Drop in a logo file and see which logo it is, whether it was stretched, recoloured or blown up, and take a clean SVG or PNG instead. The file stays in your browser.", "Thả file logo vào để biết đó là logo nào, có bị kéo méo, sai màu hay phóng to không, rồi lấy bản SVG, PNG sạch để thay. File không rời khỏi trình duyệt."),
    })
  },
  component: Check,
})

/** The most files read at once. */
const MOST = 24
type Entry = { key: number; file: File }

/** A Vietcombank logo as it often arrives: 120 px wide, saved as a JPEG, then stretched to fill a slide. */
async function badExample(): Promise<File> {
  const b = bankById.get("vcb")!, pic = await openPicture(await libraryBlob(`/logos/${b.logos.color!.file}`))
  const [small, x] = canvasOf(150, 72)
  x.fillStyle = "#fff"; x.fillRect(0, 0, 150, 72)
  x.drawImage(pic.img, 15, 15, 120, 120 * (pic.h / pic.w))
  const jpeg = await new Promise<Blob>((ok, no) => small.toBlob((f) => (f ? ok(f) : no(new Error("no JPEG"))), "image/jpeg", 0.8))
  const [big, y] = canvasOf(1050, 390)
  y.drawImage((await openPicture(jpeg)).img, 0, 0, 1050, 390)
  return new File([await toBlob(big)], "logo-vcb-final(2).png", { type: "image/png" })
}

function Check() {
  const t = useT()
  const [list, setList] = useState<Entry[]>([])
  const [over, setOver] = useState(false)
  const [note, setNote] = useState("")
  const next = useRef(0), input = useRef<HTMLInputElement>(null)

  const add = useCallback((files: Iterable<File>) => {
    const good = [...files].filter((f) => f.type.startsWith("image/") || /\.(svg|png|jpe?g|webp|gif|avif)$/i.test(f.name))
    setNote(good.length ? "" : t("Those aren't pictures. Use PNG, JPG, WebP or SVG.", "Đó không phải file ảnh. Hãy dùng PNG, JPG, WebP hoặc SVG."))
    setList((had) => [...good.map((file) => ({ key: next.current++, file })), ...had].slice(0, MOST))
  }, [t])

  useEffect(() => {
    const paste = (e: ClipboardEvent) => { const f = e.clipboardData?.files; if (f?.length) { e.preventDefault(); add(f) } }
    // A file let go anywhere on the page is taken; without this the browser would leave the page to open it.
    const drag = (e: DragEvent) => { if (e.dataTransfer?.types.includes("Files")) { e.preventDefault(); setOver(true) } }
    const leave = (e: DragEvent) => { if (!e.relatedTarget) setOver(false) }
    const drop = (e: DragEvent) => { if (!e.dataTransfer?.files.length) return; e.preventDefault(); setOver(false); add(e.dataTransfer.files) }
    document.addEventListener("paste", paste); document.addEventListener("dragover", drag); document.addEventListener("dragleave", leave); document.addEventListener("drop", drop)
    return () => { document.removeEventListener("paste", paste); document.removeEventListener("dragover", drag); document.removeEventListener("dragleave", leave); document.removeEventListener("drop", drop) }
  }, [add])

  const count = brands.length + bankFiles + techCount
  return (
    <main id="main" className={PAGE}>
      <PageTop id="h-check" label={t("For decks, banners and partner rows", "Cho slide, banner và dải logo đối tác")} title={t("Check a logo file before you use it", "Kiểm tra file logo trước khi dùng")}
        lead={<p>{t("Drop in the logo someone sent you. You will see which logo it is, whether it was stretched, recoloured or blown up, and get a clean file that fits the same place.", "Thả file logo người ta gửi cho bạn vào đây. Bạn sẽ biết đó là logo nào, có bị kéo méo, sai màu hay phóng to không, và lấy được file sạch vừa đúng chỗ cũ.")}</p>} />

      <section aria-label={t("Files to check", "File cần kiểm tra")} className="mt-10 grid gap-4 max-md:mt-8">
        <div className={TRAY}>
          <div className={cn(CARD, "flex flex-col items-center px-6 py-14 text-center transition-[box-shadow] max-md:py-10", over && "shadow-[inset_0_0_0_2px_var(--foreground)]")}>
            <UploadIcon className="size-7 text-muted-foreground" aria-hidden="true" />
            <p className="mt-4 text-xl leading-7 font-bold tracking-[-.4px] text-balance">{t("Drop logo files here, or paste one", "Thả file logo vào đây, hoặc dán ảnh")}</p>
            <p className="mt-1.5 text-[15px] leading-6 text-pretty text-muted-foreground">{t(`PNG, JPG, WebP or SVG, up to ${MOST} at a time. They are read in this browser and never uploaded.`, `PNG, JPG, WebP hoặc SVG, tối đa ${MOST} file một lượt. File được đọc ngay trong trình duyệt, không tải lên đâu cả.`)}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <button type="button" className={PILL_INK} onPointerEnter={() => { loadPrints().catch(() => {}) }} onClick={() => input.current?.click()}>{t("Choose files", "Chọn file")}</button>
              <button type="button" className={PILL} onClick={() => { badExample().then((f) => add([f]), () => {}) }}>{t("Try a bad one", "Thử một file hỏng")}</button>
            </div>
            <input ref={input} type="file" multiple accept="image/*,.svg" className="hidden" aria-label={t("Logo files", "File logo")} onChange={(e) => { if (e.target.files) add(e.target.files); e.target.value = "" }} />
            <p role="status" className="mt-3 min-h-5 text-[13.5px] leading-5 text-muted-foreground">{note}</p>
          </div>
        </div>
        {list.map(({ key, file }) => <FileCheck key={key} file={file} onRemove={() => setList((l) => l.filter((x) => x.key !== key))} />)}
      </section>

      <section aria-labelledby="h-how">
        <SectionTop id="h-how" title={t("What it looks at", "Kiểm tra những gì")} />
        <div className={cn(TRAY, "grid gap-2 md:grid-cols-2 lg:grid-cols-4")}>
          {([
            [t("Which logo", "Logo nào"), t(`The shape is compared with ${count.toLocaleString("en")} files: Vietnamese banks and brands, and tech logos. A stretched or grey copy is still found.`, `Hình được so với ${count.toLocaleString("vi")} file: ngân hàng, thương hiệu Việt và logo công nghệ. Bản méo hay xám vẫn nhận ra.`)],
            [t("Shape", "Tỉ lệ"), t("Width against height, measured on the logo itself, not on the empty space around it.", "Chiều rộng so với chiều cao, đo trên chính logo chứ không tính khoảng trống xung quanh.")],
            [t("Colour", "Màu"), t("Every main colour against the library's. The small shifts a JPEG makes are let through.", "Từng màu chính so với màu trong thư viện. Lệch nhẹ do nén JPEG thì bỏ qua.")],
            [t("Real detail", "Chi tiết thật"), t("How soft the edges are gives away a small picture that was enlarged, whatever size the file says.", "Độ mờ ở mép cho biết ảnh nhỏ bị phóng to, dù file ghi kích thước bao nhiêu.")],
          ] as const).map(([h, p]) => <div key={h} className={cn(CARD, "p-6")}><h3 className="text-[17px] leading-6 font-bold tracking-[-.3px]">{h}</h3><p className="mt-1.5 text-[14.5px] leading-6 text-pretty text-muted-foreground">{p}</p></div>)}
        </div>
        <p className={cn(NOTE, "mt-4 max-w-[72ch]")}>
          {t(<>The check compares with vnlogos' files, not with a brand's own guidelines: when a company gives you a file, theirs wins. Logos belong to their owners. <SiteLink to="legal/#trademarks">Trademark notes</SiteLink>.</>,
            <>Công cụ so với file của vnlogos, không phải bộ quy chuẩn của hãng: nếu công ty gửi file cho bạn thì file của họ là chuẩn. Logo thuộc về chủ sở hữu. <SiteLink to="legal/#trademarks">Ghi chú về nhãn hiệu</SiteLink>.</>)}
        </p>
      </section>
    </main>
  )
}
