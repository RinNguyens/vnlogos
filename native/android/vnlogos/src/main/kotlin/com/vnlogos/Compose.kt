package com.vnlogos

import android.content.Context
import android.graphics.BitmapFactory
import android.util.LruCache
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.material3.LocalContentColor
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ColorFilter
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.scale
import androidx.compose.ui.graphics.vector.PathParser
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlin.math.roundToInt

enum class BankLogoVariant { Color, Mono }

enum class DishLogoVariant { Icon, Seal }

enum class TechLogoVariant { Icon, Mono, Dark }

@Composable
private fun catalog(): Catalog {
  val context = LocalContext.current
  return remember(context) { VNLogos.catalog(context) }
}

/** PNGs from the library's assets, kept while they fit in 24 MB. */
private object Bitmaps {
  private val cache = object : LruCache<String, ImageBitmap>(24 * 1024 * 1024) {
    override fun sizeOf(key: String, value: ImageBitmap) = value.width * value.height * 4
  }

  fun get(context: Context, file: String?): ImageBitmap? {
    if (file == null) return null
    cache.get(file)?.let { return it }
    val bitmap = runCatching { context.assets.open(file).use { BitmapFactory.decodeStream(it) } }.getOrNull() ?: return null
    return bitmap.asImageBitmap().also { cache.put(file, it) }
  }
}

@Composable
private fun bitmap(file: String?): ImageBitmap? {
  val context = LocalContext.current
  return remember(file) { Bitmaps.get(context, file) }
}

private fun hex(s: String): Color = Color(0xFF000000 or (s.removePrefix("#").toLongOrNull(16) ?: 0L))

private fun Modifier.described(name: String) = semantics {
  contentDescription = name
  role = Role.Image
}

/**
 * Square brand tile: the brand's logo on its colour, or its short mark when there is no logo.
 *
 *     BrandTile("gs25")
 *     BrandTile("highlands", size = 56.dp, radius = 12.dp)
 */
@Composable
fun BrandTile(id: String, modifier: Modifier = Modifier, size: Dp = 44.dp, radius: Dp? = null) {
  val brand = catalog().brand(id) ?: return
  val shape = RoundedCornerShape(radius ?: (size.value * 0.24f).roundToInt().dp)
  val background = hex(brand.background)
  val dark = background.let { 0.299f * it.red + 0.587f * it.green + 0.114f * it.blue } < 0.16f
  val image = bitmap(brand.file)
  Box(
    modifier
      .size(size)
      .clip(shape)
      .background(background)
      .then(if (dark) Modifier.border(1.dp, Color.White.copy(alpha = 0.14f), shape) else Modifier)
      .described(brand.name),
    contentAlignment = Alignment.Center,
  ) {
    if (image != null) {
      Image(image, contentDescription = null, contentScale = ContentScale.Crop, modifier = Modifier.size(size))
    } else {
      val factor = if (brand.mark.length > 2) 0.28f else 0.4f
      BasicText(brand.mark, style = TextStyle(color = hex(brand.foreground), fontSize = (size.value * factor).roundToInt().sp, fontWeight = FontWeight.Bold))
    }
  }
}

/**
 * Bank wordmark at a fixed height. [BankLogoVariant.Mono] draws it in one colour: [tint], or
 * the content colour. Banks without a logo file (NCB) show the name.
 *
 *     BankLogo("vcb")
 *     BankLogo("hsbc", height = 20.dp, variant = BankLogoVariant.Mono, tint = Color.White)
 */
@Composable
fun BankLogo(
  id: String,
  modifier: Modifier = Modifier,
  height: Dp = 24.dp,
  variant: BankLogoVariant = BankLogoVariant.Color,
  tint: Color = Color.Unspecified,
) {
  val bank = catalog().bank(id) ?: return
  val mono = variant == BankLogoVariant.Mono && bank.monoFile != null
  val image = bitmap(if (mono) bank.monoFile else bank.file)
  if (image == null) {
    val color = if (tint.isSpecified()) tint else hex(bank.color)
    BasicText(
      bank.name,
      modifier.described(bank.name),
      style = TextStyle(color = color, fontSize = (height.value * 0.7f).roundToInt().sp, fontWeight = FontWeight.Bold),
      softWrap = false,
      maxLines = 1,
    )
    return
  }
  val colour = if (tint.isSpecified()) tint else LocalContentColor.current
  Image(
    image,
    contentDescription = bank.name,
    modifier = modifier.height(height).aspectRatio(bank.aspect ?: (image.width.toFloat() / image.height)),
    contentScale = ContentScale.Fit,
    colorFilter = if (mono) ColorFilter.tint(colour) else null,
  )
}

/**
 * A Vietnamese dish, square. [DishLogoVariant.Icon] is the drawing ([tile] sets it on its
 * region's colour); [DishLogoVariant.Seal] is the round stamp with the dish's name.
 *
 *     DishLogo("pho-bo", tile = true)
 *     DishLogo("bun-bo-hue", size = 96.dp, variant = DishLogoVariant.Seal)
 */
@Composable
fun DishLogo(id: String, modifier: Modifier = Modifier, size: Dp = 48.dp, variant: DishLogoVariant = DishLogoVariant.Icon, tile: Boolean = false) {
  val dish = catalog().dish(id) ?: return
  val image = bitmap(if (variant == DishLogoVariant.Seal) dish.sealFile else dish.iconFile) ?: return
  val onTile = tile && variant == DishLogoVariant.Icon
  Image(
    image,
    contentDescription = dish.name,
    modifier = modifier
      .size(size)
      .then(if (onTile) Modifier.background(hex(dish.background), RoundedCornerShape((size.value * 0.24f).roundToInt().dp)) else Modifier),
  )
}

/**
 * A tech logo (language, framework, cloud, dev tool) fitted in a [size] square.
 * [TechLogoVariant.Mono] tints the one-colour version with [color] (or the content colour);
 * [TechLogoVariant.Dark] is the version for dark backgrounds. A version the logo doesn't have
 * falls back to the colour one.
 *
 *     TechLogo("python", size = 32.dp)
 *     TechLogo("github", variant = TechLogoVariant.Mono, color = Color.White)
 */
@Composable
fun TechLogo(id: String, modifier: Modifier = Modifier, size: Dp = 48.dp, variant: TechLogoVariant = TechLogoVariant.Icon, color: Color = Color.Unspecified) {
  val tech = catalog().techLogo(id) ?: return
  val mono = variant == TechLogoVariant.Mono && tech.monoFile != null
  val file = when {
    mono -> tech.monoFile
    variant == TechLogoVariant.Dark && tech.darkFile != null -> tech.darkFile
    else -> tech.iconFile
  }
  val image = bitmap(file) ?: return
  val colour = if (color.isSpecified()) color else LocalContentColor.current
  Image(
    image,
    contentDescription = tech.name,
    modifier = modifier.size(size),
    contentScale = ContentScale.Fit,
    colorFilter = if (mono) ColorFilter.tint(colour) else null,
  )
}

/**
 * A line icon, drawn as vector strokes in one colour: [color], or the content colour.
 * [strokeWidth] is on the 24 px grid, so it grows with [size] the way the SVG does.
 *
 *     LineIcon("khue-van-cac")
 *     LineIcon("cho-noi-cai-rang", size = 32.dp, strokeWidth = 1.5f, color = Color(0xFFA8541F))
 */
@Composable
fun LineIcon(id: String, modifier: Modifier = Modifier, size: Dp = 24.dp, strokeWidth: Float = 1.75f, color: Color = Color.Unspecified) {
  val line = catalog().line(id) ?: return
  val paths = remember(line.id) { LinePaths.of(line) }
  val colour = if (color.isSpecified()) color else LocalContentColor.current
  Canvas(modifier.size(size).described(line.name)) {
    val s = this.size.minDimension / 24f
    scale(s, s, pivot = androidx.compose.ui.geometry.Offset.Zero) {
      val stroke = Stroke(width = strokeWidth, cap = StrokeCap.Round, join = StrokeJoin.Round)
      for (p in paths.stroked) drawPath(p, colour, style = stroke)
      for (p in paths.filled) drawPath(p, colour)
    }
  }
}

private fun Color.isSpecified() = this != Color.Unspecified

/** A line icon's paths, parsed once. */
class LinePaths private constructor(val stroked: List<Path>, val filled: List<Path>) {
  companion object {
    private val cache = HashMap<String, LinePaths>()

    /** Every shape is stroked; dots are filled too, as in the SVG. */
    @JvmStatic
    fun of(line: Line): LinePaths = synchronized(cache) {
      cache.getOrPut(line.id) {
        val all = line.paths.map { it to PathParser().parsePathString(it.d).toPath() }
        LinePaths(all.map { it.second }, all.filter { it.first.isFilled }.map { it.second })
      }
    }
  }
}
