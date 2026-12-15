// /studio/installation/: how a Studio component gets into a project (the shadcn CLI or a copied
// file), what it needs, and how the logos and icons it is often paired with are installed.
import { createFileRoute } from "@tanstack/react-router"
import { CodeBlock, PmTabs, RUN } from "@/components/site/code"
import { SiteLink } from "@/components/site/site-link"
import { registryUrl } from "@/components/studio/catalog"
import { Tool } from "@/components/studio/parts"
import { AiReady, Stack } from "@/components/studio/stack"
import { useT } from "@/lib/i18n"
import { seo } from "@/lib/seo"

export const Route = createFileRoute("/{-$lang}/studio/installation")({
  head: ({ params }) => {
    const vi = params.lang === "vi"
    return seo({
      lang: vi ? "vi" : "en", path: "studio/installation/", noindex: true,
      title: vi ? "Cài đặt · vnlogos Studio" : "Installation · vnlogos Studio",
      description: vi ? "Thêm một component của vnlogos Studio vào dự án bằng shadcn CLI hoặc chép một file. Chỉ cần React 19." : "Add a vnlogos Studio component to a project with the shadcn CLI or by copying one file. It needs React 19 and nothing else.",
    })
  },
  component: Installation,
})

// The steps are h3s inside the first Tool, so the way in leads the page at the same weight as the
// two sections after it.
const H3 = "mb-2 text-[15px] font-semibold"

function Installation() {
  const t = useT()
  const sample = { id: "telex-text", name: "TelexText" }
  return (
    <main id="main" className="min-w-0">
      <header className="px-4 pt-10 pb-8 sm:px-6 lg:px-10 lg:pt-14">
        <h1 className="text-[clamp(28px,4vw,42px)] leading-[1.05] font-[650] tracking-[-0.03em]">{t("Installation", "Cài đặt")}</h1>
        <p className="mt-3 max-w-[40em] text-lg text-pretty text-muted-foreground">{t("There is no package to depend on. Each component is one file that lands in your project and is yours to change.", "Không có gói nào để phụ thuộc. Mỗi component là một file nằm trong dự án của bạn, muốn sửa gì thì sửa.")}</p>
      </header>
      <Tool id="add" title={t("One file, two ways to bring it in", "Một file, hai cách đưa vào")}
        lead={t("The shadcn CLI writes the file for you; by hand, you copy it from the component's page.", "shadcn CLI ghi file giúp bạn; chép tay thì bạn lấy nó từ trang của component.")}>
        <div className="grid max-w-[860px] grid-cols-1 gap-9">
          <div>
            <h3 className={H3}>{t("With the shadcn CLI", "Dùng shadcn CLI")}</h3>
            <p className="mb-3 text-muted-foreground">{t("Every component page shows its own command. This one adds", "Trang của mỗi component có lệnh riêng. Lệnh này thêm")} <SiteLink to={`studio/${sample.id}/`} className="text-foreground underline underline-offset-3 hover:text-gold">{sample.name}</SiteLink>.</p>
            <PmTabs cmd={(p) => `${RUN[p]} shadcn@latest add ${registryUrl(sample.id)}`} foot={<>{t("Writes", "Ghi ra")} <code>components/vnlogos/{sample.id}.tsx</code>.</>} />
          </div>
          <div>
            <h3 className={H3}>{t("By hand", "Chép tay")}</h3>
            <p className="mb-3 text-muted-foreground">{t("Open a component, copy the source at the bottom of its page into a file, and import it.", "Mở một component, chép phần mã nguồn ở cuối trang vào một file, rồi import.")}</p>
            <CodeBlock title="app.tsx" code={`import { TelexText } from "@/components/vnlogos/telex-text";\n\n<TelexText text="Xin chào, mình là người Việt Nam" />`} />
          </div>
          <div>
            <h3 className={H3}>{t("What it needs", "Cần những gì")}</h3>
            <ul className="grid list-disc gap-1.5 pl-5 text-muted-foreground">
              <li>{t("React 19. The files are TypeScript; delete the types if you write JavaScript.", "React 19. File viết bằng TypeScript; xoá phần kiểu nếu bạn dùng JavaScript.")}</li>
              <li>{t("No Tailwind, no animation library, no other dependency.", "Không cần Tailwind, không cần thư viện animation, không phụ thuộc gì khác.")}</li>
              <li>{t("Components that animate run in the browser: in Next.js, import them from a client component.", "Component có chuyển động chạy ở phía trình duyệt: với Next.js, hãy import chúng từ một client component.")}</li>
              <li>{t("Every one stands still for readers who ask for less motion.", "Component nào cũng đứng yên với người bật giảm chuyển động.")}</li>
            </ul>
          </div>
        </div>
      </Tool>
      <Stack />
      <AiReady />
    </main>
  )
}
