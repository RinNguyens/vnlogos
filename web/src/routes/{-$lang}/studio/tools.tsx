// /studio/tools/: the visual editors and labs. Backgrounds from ornament, a seal maker, paper
// textures, interface sounds, the logo marquees and the stippled animals.
import { createFileRoute } from "@tanstack/react-router"
import { Animations } from "@/components/studio/animations"
import { Components } from "@/components/studio/components"
import { BackgroundStudio, SealMaker, TextureLab } from "@/components/studio/labs"
import { ToolIndex, type ToolId } from "@/components/studio/parts"
import { SoundLab } from "@/components/studio/sound"
import { useT } from "@/lib/i18n"
import { seo } from "@/lib/seo"

/** In the order the page shows them, which the index follows. */
const ORDER: ToolId[] = ["backgrounds", "seals", "textures", "sounds", "components", "animations"]

export const Route = createFileRoute("/{-$lang}/studio/tools")({
  head: ({ params }) => {
    const vi = params.lang === "vi"
    return seo({
      lang: vi ? "vi" : "en", path: "studio/tools/", noindex: true,
      title: vi ? "Công cụ · vnlogos Studio" : "Tools · vnlogos Studio",
      description: vi ? "Công cụ vẽ nền hoa văn, tạo con dấu, chất liệu giấy và âm thanh giao diện từ nhạc cụ Việt." : "Editors for ornament backgrounds, seals and paper textures, and interface sounds from Vietnamese instruments.",
    })
  },
  component: Tools,
})

function Tools() {
  const t = useT()
  return (
    <main id="main" className="min-w-0 [&>section:first-of-type]:border-t">
      <header className="px-4 pt-10 pb-8 sm:px-6 lg:px-10 lg:pt-14">
        <h1 className="text-[clamp(28px,4vw,42px)] leading-[1.05] font-[650] tracking-[-0.03em]">{t("Tools", "Công cụ")}</h1>
        <p className="mt-3 max-w-[40em] text-lg text-pretty text-muted-foreground">{t("Editors that draw in the browser and hand you the SVG, the CSS or the sound.", "Các công cụ vẽ ngay trên trình duyệt rồi trao cho bạn SVG, CSS hoặc âm thanh.")}</p>
        <ToolIndex ids={ORDER} />
      </header>
      <BackgroundStudio />
      <SealMaker />
      <TextureLab />
      <SoundLab />
      <Components />
      <Animations />
    </main>
  )
}
