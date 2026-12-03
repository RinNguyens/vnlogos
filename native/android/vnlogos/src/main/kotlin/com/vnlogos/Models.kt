package com.vnlogos

/** A merchant brand as it shows up on Vietnamese card statements. */
data class Brand(
  val id: String,
  val name: String,
  /** Short letters drawn on the tile when there is no logo: "GS". */
  val mark: String,
  /** Tile colour, "#RRGGBB". */
  val background: String,
  /** Colour of the mark on the tile, "#RRGGBB". */
  val foreground: String,
  val category: String,
  /** Merchant category codes. */
  val mccs: List<String>,
  /** Spellings banks print: "CIRCLE K", "CIRCLEK". */
  val aliases: List<String>,
  internal val notWith: List<String>,
  /** The 512 px tile inside the library's assets. */
  val file: String?,
)

/** A Vietnamese bank that issues cards. */
data class Bank(
  val id: String,
  val name: String,
  /** Brand colour, "#RRGGBB". */
  val color: String,
  val accent: String,
  /** Whether the wordmark can be drawn in one colour (BankLogo's Mono). */
  val isOneColour: Boolean,
  /** The colour wordmark, 144 px high; null when there is no file yet (NCB). */
  val file: String?,
  /** The wordmark to tint for one colour. */
  val monoFile: String?,
  /** Width over height of the wordmark. */
  val aspect: Float?,
)

/** [CaNuoc] ("ca-nuoc") is a nationwide set of line icons, such as Tết; dishes are always Bac, Trung or Nam. */
enum class Region { Bac, Trung, Nam, CaNuoc }

/** A Vietnamese dish, drawn for vnlogos. */
data class Dish(
  val id: String,
  /** "Phở bò" */
  val name: String,
  /** "Beef noodle soup" */
  val english: String,
  val region: Region,
  /** The town it is famous from. */
  val place: String,
  val description: String,
  /** The region's tile colour. */
  val background: String,
  /** The seal's colour. */
  val color: String,
  val iconFile: String,
  val sealFile: String,
)

/** A group of tech logos: slug "languages", name "Languages". */
data class TechCategory(val slug: String, val name: String)

/** A tech logo: a programming language, framework, cloud or dev tool. */
data class Tech(
  val id: String,
  /** "Python", "Next.js" */
  val name: String,
  /** Other names people search for: "go" for golang. */
  val aliases: List<String>,
  /** Group slugs (see [Catalog.techCategories]), the main one first. */
  val categories: List<String>,
  /** Brand colour, "#RRGGBB", when the logo has one. */
  val hex: String?,
  val website: String?,
  /** The logo in colour, 160 px on its long side. */
  val iconFile: String,
  /** The one-colour logo, to tint; null when there is none. */
  val monoFile: String?,
  /** The logo made for dark backgrounds; null when the colour one works on both. */
  val darkFile: String?,
  /** Width over height of the logo. */
  val aspect: Float,
)

/** A line icon of a place or a piece of culture: 24 × 24, drawn with a 1.75 stroke. */
data class Line(
  val id: String,
  val name: String,
  /** Province id after 1 July 2025: "ha-noi". */
  val province: String,
  val provinceName: String,
  val region: Region,
  /** Province before the merger. */
  val oldProvince: String,
  val place: String?,
  /** The drawing, as SVG path data on the 24 × 24 grid. */
  val paths: List<Shape>,
) {
  /** One shape; a filled one (a dot) keeps its stroke too, as in the SVG. */
  data class Shape(val d: String, val isFilled: Boolean)
}
