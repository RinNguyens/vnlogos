// Ways to give money to vnlogos, shown on /sponsor/ (web/src/content/text-pages.ts). Only the ways
// filled in here appear; with none, the page lists the free ways to help and says money is coming.
//
// github: the GitHub user with a live Sponsors profile (sign up at https://github.com/sponsors).
//         Also uncomment the github line in .github/FUNDING.yml.
// qr:     a VietQR image exported from your bank app, saved under web/public/ (e.g.
//         web/public/sponsor/vietqr.png → "/sponsor/vietqr.png"). It is published as is, so it
//         shows whatever the bank prints on it: the account name and number.
// qrNote: the line under the QR, such as the bank and account name, in both languages.
export const SPONSOR: {
  github: string
  qr: string
  qrNote: { en: string; vi: string }
} = {
  github: "",
  qr: "",
  qrNote: { en: "", vi: "" },
}

export const sponsorUrl = (user: string) => `https://github.com/sponsors/${user}`
export const hasMoney = () => Boolean(SPONSOR.github || SPONSOR.qr)
