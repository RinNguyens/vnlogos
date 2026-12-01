package com.vnlogos

import android.content.Context
import java.text.Normalizer
import java.util.Locale
import org.json.JSONArray
import org.json.JSONObject

/**
 * Everything in vnlogos: brands, banks, dishes and line icons, with brand matching.
 *
 *     val logos = VNLogos.catalog(context)
 *     logos.brand("gs25")?.background        // "#0A8FD1"
 *     logos.matchBrand("POS GS25 HCM")?.id    // "gs25"
 */
class Catalog internal constructor(
  /** The vnlogos version the data comes from. */
  val version: String,
  val brands: List<Brand>,
  val banks: List<Bank>,
  val dishes: List<Dish>,
  val lines: List<Line>,
) {
  private val brandById = brands.associateBy { it.id }
  private val bankById = banks.associateBy { it.id }
  private val dishById = dishes.associateBy { it.id }
  private val lineById = lines.associateBy { it.id }

  /** Brand by id: `brand("phuc-long")`. */
  fun brand(id: String): Brand? = brandById[id]
  /** Bank by its short code: `bank("vcb")`. */
  fun bank(id: String): Bank? = bankById[id]
  /** Dish by id: `dish("pho-bo")`. */
  fun dish(id: String): Dish? = dishById[id]
  /** Line icon by id: `line("khue-van-cac")`. */
  fun line(id: String): Line? = lineById[id]

  private class Entry(val brand: Brand, val aliases: List<List<String>>, val notWith: List<List<String>>)

  private val index: List<Entry> by lazy {
    brands.map { brand ->
      val seen = HashSet<String>()
      val aliases = (listOf(brand.name) + brand.aliases).map(::tokens).filter { it.isNotEmpty() && seen.add(it.joinToString(" ")) }
      Entry(brand, aliases, brand.notWith.map(::tokens))
    }
  }

  /**
   * The brand a merchant name on a statement belongs to: "MINISTOP Q.3" → Ministop.
   * A name or alias must appear as whole words; the earliest match wins, then the longest.
   */
  fun matchBrand(merchant: String): Brand? {
    val words = tokens(merchant)
    if (words.isEmpty()) return null
    val compact = words.joinToString("")
    var best: Brand? = null
    var bestStart = 0
    var bestLength = 0
    for (entry in index) {
      if (entry.notWith.any { firstIndex(it, words) != null }) continue
      for (alias in entry.aliases) {
        val joined = alias.joinToString("")
        val start = when {
          joined.length <= 2 -> if (words == alias) 0 else null
          compact == joined -> 0
          else -> firstIndex(alias, words)
        } ?: continue
        val length = joined.length
        if (best != null && (start > bestStart || (start == bestStart && length <= bestLength))) continue
        best = entry.brand
        bestStart = start
        bestLength = length
      }
    }
    return best
  }

  companion object {
    private val separators = Regex("[^\\p{L}\\p{N}]+")

    /** Words without accents, in lower case: "Phở Thìn Lò Đúc" → [pho, thin, lo, duc]. */
    @JvmStatic
    fun tokens(text: String): List<String> {
      val plain = StringBuilder()
      for (c in Normalizer.normalize(text, Normalizer.Form.NFD)) if (c.code !in 0x300..0x36F) plain.append(c)
      return plain.toString().lowercase(Locale.ROOT).replace('đ', 'd').split(separators).filter { it.isNotEmpty() }
    }

    private fun firstIndex(needle: List<String>, words: List<String>): Int? {
      // As in JavaScript, an empty needle is found at the start.
      for (start in 0..words.size - needle.size) {
        if (needle.indices.all { words[start + it] == needle[it] }) return start
      }
      return null
    }

    /** Reads assets/vnlogos.json. */
    @JvmStatic
    fun parse(json: String): Catalog {
      val root = JSONObject(json)
      fun JSONObject.str(k: String) = optString(k, "")
      fun JSONObject.strOrNull(k: String) = if (has(k)) getString(k) else null
      fun JSONObject.list(k: String): List<String> = optJSONArray(k)?.let { a -> List(a.length()) { a.getString(it) } } ?: emptyList()
      fun <T> JSONArray.map(f: (JSONObject) -> T): List<T> = List(length()) { f(getJSONObject(it)) }
      fun region(s: String) = Region.entries.first { it.name.lowercase() == s.replace("-", "") }
      return Catalog(
        version = root.getString("version"),
        brands = root.getJSONArray("brands").map {
          Brand(it.str("id"), it.str("name"), it.str("mark"), it.str("background"), it.str("foreground"), it.str("category"),
            it.list("mccs"), it.list("aliases"), it.list("notWith"), it.strOrNull("file"))
        },
        banks = root.getJSONArray("banks").map {
          Bank(it.str("id"), it.str("name"), it.str("color"), it.str("accent"), it.optBoolean("oneColour"),
            it.strOrNull("file"), it.strOrNull("mono"), if (it.has("aspect")) it.getDouble("aspect").toFloat() else null)
        },
        dishes = root.getJSONArray("dishes").map {
          Dish(it.str("id"), it.str("name"), it.str("english"), region(it.str("region")), it.str("place"), it.str("description"),
            it.str("background"), it.str("color"), it.str("icon"), it.str("seal"))
        },
        lines = root.getJSONArray("lines").map { l ->
          Line(l.str("id"), l.str("name"), l.str("province"), l.str("provinceName"), region(l.str("region")), l.str("oldProvince"),
            l.strOrNull("place"), l.getJSONArray("paths").map { Line.Shape(it.getString("d"), it.optBoolean("fill")) })
        },
      )
    }
  }
}

/** Entry point: `VNLogos.catalog(context)`. The data is read once, on first use. */
object VNLogos {
  @Volatile private var catalog: Catalog? = null

  @JvmStatic
  fun catalog(context: Context): Catalog =
    catalog ?: synchronized(this) {
      catalog ?: Catalog.parse(context.assets.open("vnlogos.json").bufferedReader().use { it.readText() }).also { catalog = it }
    }
}
