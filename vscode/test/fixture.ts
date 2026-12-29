import type { Meta } from "../src/catalog";

/** A few entries of each kind, shaped like dist/meta.json. */
export const META: Meta = {
  version: "0.7.0",
  banks: [
    { id: "vcb", name: "Vietcombank", color: "#00502C", logos: { color: { file: "banks/vcb.svg", format: "svg" } } },
    { id: "tcb", name: "Techcombank", color: "#ED1C24", logos: { color: { file: "banks/tcb.svg", format: "svg" } } },
    { id: "nologo", name: "No Logo Bank", logos: {} },
  ],
  brands: [
    { id: "phuc-long", name: "Phúc Long", category: "Coffee", background: "#0F5132", aliases: ["phuc long coffee"], logo: { file: "brands/phuc-long.png", format: "png" } },
  ],
  dishes: [
    {
      id: "pho-bo",
      name: "Phở bò",
      english: "Beef noodle soup",
      place: "Hà Nội",
      color: "#1C2541",
      logos: { icon: { file: "dishes/pho-bo.svg", format: "svg" }, seal: { file: "dishes/pho-bo-seal.svg", format: "svg" } },
    },
  ],
  lines: [
    { id: "khue-van-cac", name: "Khuê Văn Các", provinceName: "Hà Nội", place: "Văn Miếu", logo: { file: "lines/khue-van-cac.svg", format: "svg" } },
  ],
  techCategories: [{ slug: "languages", name: "Languages" }],
  tech: [
    { id: "python", name: "Python", categories: ["languages"], hex: "#3776AB", logos: { icon: { file: "tech/python.svg", format: "svg" }, mono: { file: "tech/python-mono.svg", format: "svg" } } },
  ],
  flags: [
    {
      id: "flag-vn",
      code: "vn",
      name: "Vietnam",
      names: { vi: "Việt Nam", fr: "Viêt Nam" },
      capital: "Hanoi",
      logos: { icon: { file: "flags/vn.svg", format: "svg" }, round: { file: "flags/vn-round.svg", format: "svg" } },
    },
  ],
};
