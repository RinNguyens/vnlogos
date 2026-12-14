// Each Di sản drawing's place and fact, and each seal's lines: three quarters of pro.json, kept out
// of @/content/heritage (on every page, through the header's cart). Imported only by the components
// of /heritage/ and /heritage/<id>/, so only those pages download it.
import pro from "../../../extra/pro/pro.json"
import type { Edition, HeritageIcon, HeritageSeal } from "@/content/heritage"

export type HeritageIconDetail = HeritageIcon & { oldProvince: string; place: string; fact: string }
export type HeritageSealDetail = HeritageSeal & { top: string; bottom: string }
export type EditionDetail = Omit<Edition, "icons" | "seals"> & { icons: HeritageIconDetail[]; seals: HeritageSealDetail[] }

export const detailById = new Map((pro.editions as EditionDetail[]).map((e) => [e.id, e]))
