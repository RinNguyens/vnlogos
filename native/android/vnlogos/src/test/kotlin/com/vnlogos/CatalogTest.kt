package com.vnlogos

import java.io.File
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

/** Unit tests run in native/android/vnlogos, so the shared files are two folders up. */
class CatalogTest {
  private val native = File("../..").canonicalFile
  private val catalog = Catalog.parse(File(native, "assets/vnlogos.json").readText())
  private val fixtures = JSONObject(File(native, "fixtures/tokens.json").readText())

  @Test fun catalog() {
    assertEquals(fixtures.getString("version"), catalog.version)
    assertTrue(catalog.brands.size >= 180)
    assertTrue(catalog.banks.size >= 40)
    assertTrue(catalog.dishes.size >= 38)
    assertTrue(catalog.lines.size >= 497)
    assertEquals("#FFFFFF", catalog.brand("phuc-long")?.background)
    assertEquals("#0F5132", catalog.brand("phuc-long")?.foreground)
    assertEquals("Vietcombank", catalog.bank("vcb")?.name)
    assertEquals("Phở bò", catalog.dish("pho-bo")?.name)
    assertEquals(Region.Bac, catalog.line("khue-van-cac")?.region)
    assertNull(catalog.brand("nope"))
    assertTrue(catalog.techLogos.size >= 1000)
    assertEquals("Go", catalog.techLogo("golang")?.name)
    assertEquals(listOf("languages"), catalog.techLogo("python")?.categories)
    assertNull(catalog.techLogo("nope"))
    assertTrue(catalog.techCategories.isNotEmpty())
  }

  @Test fun tokensMatchJavaScript() {
    val cases = fixtures.getJSONArray("tokens")
    for (i in 0 until cases.length()) {
      val pair = cases.getJSONArray(i)
      val want = pair.getJSONArray(1).let { a -> List(a.length()) { a.getString(it) } }
      assertEquals(pair.getString(0), want, Catalog.tokens(pair.getString(0)))
    }
  }

  @Test fun everyFileIsThere() {
    val assets = File(native, "assets")
    val files = catalog.brands.mapNotNull { it.file } + catalog.banks.flatMap { listOfNotNull(it.file, it.monoFile) } +
      catalog.dishes.flatMap { listOf(it.iconFile, it.sealFile) } +
      catalog.techLogos.flatMap { listOfNotNull(it.iconFile, it.monoFile, it.darkFile) }
    for (f in files) assertTrue(f, File(assets, f).isFile)
    for (b in catalog.banks.filter { it.isOneColour }) assertNotNull(b.id, b.monoFile)
  }
}
