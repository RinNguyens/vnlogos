// A made-up year for the "Try a made-up year" button on /wrapped/: a few hundred invented
// statement lines, written as a CSV in the shape of a bank export so they go through the same
// reader as a real file. Same lines every time (a seeded random), no real person or account.

const LINES: [string[], number, number, number][] = [
  // descriptions, how many a year, smallest and largest amount (thousands of đồng)
  [["HIGHLANDS COFFEE NGUY HCM VN", "HIGHLANDS COFFEE-VINCO HA NOI", "HIGHLANDSCOFFEE Q1 HCM"], 70, 39, 75],
  [["PHUC LONG COFFEE & TEA HA NOI VN", "PHUC LONG HERITAGE HO"], 34, 45, 85],
  [["KATINAT SAIGON KAFE Q1 HCM"], 22, 45, 79],
  [["THE COFFEE HOUSE 123 HCM VN", "THECOFFEEHOUSE HCM VN"], 18, 39, 69],
  [["STARBUCKS VN-REX HO CHI MINH VN"], 6, 85, 140],
  [["POS 4210XXXX1234 GS25 NGUYEN TRAI HCM", "GS25 VIETNAM HO CHI MINH VN"], 48, 18, 120],
  [["CIRCLE K VIETNAM HCM VN", "CIRCLEK 2345 HA NOI VN"], 30, 15, 90],
  [["GRAB* A-8KZ2QW3 SINGAPORE SG", "GRABCAR HCM VN", "Grab* A-2XYCRT4 Ho Chi Minh VN"], 96, 28, 160],
  [["GRAB*GRABFOOD HO CHI MINH VN"], 26, 65, 240],
  [["SHOPEEPAY*SHOPEE HCM VN", "SHOPEE VN HO CHI MINH VN"], 38, 60, 900],
  [["TIKI.VN HO CHI MINH VN"], 7, 120, 1800],
  [["LAZADA VIETNAM HO CHI MINH VN"], 5, 90, 700],
  [["NETFLIX.COM LOS GATOS NL"], 12, 260, 260],
  [["Spotify P2A1B3C4D5 Stockholm SE"], 12, 59, 59],
  [["CGV VINCOM DONG KHOI HCM", "CGV*ONLINE HCM VN"], 9, 110, 320],
  [["PETROLIMEX CHXD SO 12 HN", "CHXD PETROLIMEX 05 HCM"], 20, 60, 120],
  [["VIETJET AIR VN"], 3, 1200, 3400],
  [["KFC VIETNAM HCM", "LOTTERIA NGUYEN TRAI HCM"], 10, 80, 250],
  [["NHA THUOC LONG CHAU 123", "PHARMACITY 123 HCM"], 6, 40, 400],
  [["WINMART+ HN 1234 HA NOI VN", "BACH HOA XANH 1234 HCM"], 24, 80, 650],
  [["MBVCB.1234567.012345.CT tu 0000000000 NGUYEN VAN A toi 0000000001 TRAN THI B", "MBVCB.7654321.054321.CT tu 0000000000 NGUYEN VAN A toi 0000000002 LE VAN C"], 40, 100, 3000],
  [["ATM RUT TIEN VCB 1234"], 10, 500, 3000],
]

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let x = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296
  }
}

const q = (s: string) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s)
const money = (n: number) => n.toLocaleString("en-US")

/** The made-up year as CSV text, in the shape of a Vietcombank export. */
export function sampleCsv(year: number): string {
  const r = rng(year)
  const rows: [string, string, number, boolean][] = []
  const day = () => {
    const d = new Date(Date.UTC(year, 0, 1) + Math.floor(r() * 365) * 864e5)
    return d.toISOString().slice(0, 10)
  }
  for (const [texts, n, lo, hi] of LINES) for (let i = 0; i < n; i++) {
    rows.push([day(), texts[Math.floor(r() * texts.length)], Math.round(lo + r() * (hi - lo)) * 1000, false])
  }
  for (let m = 0; m < 12; m++) rows.push([`${year}-${String(m + 1).padStart(2, "0")}-05`, "LUONG THANG CONG TY TNHH MAU", 18_000_000, true])
  rows.sort((a, b) => a[0].localeCompare(b[0]))
  let balance = 40_000_000
  const out = [
    "NGAN HANG TMCP NGOAI THUONG VIET NAM (VIETCOMBANK) - DU LIEU GIA LAP",
    "SAO KE TAI KHOAN - mot nam gia lap tren vnlogos.com, khong phai du lieu that",
    "",
    "STT,Ngày giao dịch,Số tham chiếu,Số tiền ghi nợ,Số tiền ghi có,Số dư,Mô tả",
  ]
  rows.forEach(([date, text, amount, isIn], i) => {
    balance += isIn ? amount : -amount
    const [y, m, d] = date.split("-")
    out.push([String(i + 1), `${d}/${m}/${y}`, `5${String(i).padStart(4, "0")}`, isIn ? "" : q(money(amount)), isIn ? q(money(amount)) : "", q(money(balance)), q(text)].join(","))
  })
  return out.join("\n")
}
