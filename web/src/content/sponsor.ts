// Ways to give money to vnlogos, shown on /sponsor/ (web/src/content/text-pages.ts). Only the ways
// filled in here appear; with none, the page lists the free ways to help and says money is coming.
//
// github: the GitHub user with a live Sponsors profile (sign up at https://github.com/sponsors).
//         Also uncomment the github line in .github/FUNDING.yml.
// qr:     a VietQR image exported from the bank app, under web/public/, with its size in pixels.
//         It is published as is, with the account name and number printed on it.
// qrNote: an optional line under the QR, in both languages.
export const SPONSOR: {
  github: string
  qr: { src: string; width: number; height: number } | null
  qrNote: { en: string; vi: string }
} = {
  github: "",
  // Techcombank, cropped from the app's "share QR" screen.
  qr: { src: "/sponsor/vietqr.png", width: 680, height: 1035 },
  qrNote: { en: "Techcombank · VietQR · Napas 247", vi: "Techcombank · VietQR · Napas 247" },
}

export const sponsorUrl = (user: string) => `https://github.com/sponsors/${user}`
export const hasMoney = () => Boolean(SPONSOR.github || SPONSOR.qr)
