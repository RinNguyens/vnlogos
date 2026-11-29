// /404 is prerendered to /404.html, which Cloudflare and GitHub Pages serve for any missing path.
import { createFileRoute } from "@tanstack/react-router"
import { NotFound } from "@/components/site/not-found"
import { seo } from "@/lib/seo"

export const Route = createFileRoute("/404")({
  head: () => seo({ lang: "en", path: "404.html", title: "Page not found · vnlogos", description: "This page does not exist.", noindex: true }),
  component: NotFound,
})
