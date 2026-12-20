// Country flags for the stats page, from flag-icons (MIT, lipis), 4:3. Vite copies each SVG into
// the build as its own file (never inlined), so a flag loads only when a row shows it.
// Spain is its civil flag (red, yellow, red): the one with the arms is 80 KB and unreadable at 22 px.
const files = import.meta.glob<string>("/node_modules/flag-icons/flags/4x3/*.svg", { eager: true, query: "?no-inline", import: "default" })

const SPAIN = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480"><path fill="#AA151B" d="M0 0h640v480H0z"/><path fill="#F1BF00" d="M0 120h640v240H0z"/></svg>')

const byCode = new Map<string, string>()
for (const [path, url] of Object.entries(files)) {
  const m = /\/([a-z]{2})\.svg$/.exec(path)
  if (m) byCode.set(m[1].toUpperCase(), url)
}
byCode.set("ES", SPAIN)

/** The flag of an ISO alpha-2 code, or undefined ("?" and codes flag-icons does not have). */
export const flagOf = (code: string) => byCode.get(code.toUpperCase())
