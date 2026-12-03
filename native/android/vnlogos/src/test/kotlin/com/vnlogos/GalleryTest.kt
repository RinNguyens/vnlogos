package com.vnlogos

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.LocalContentColor
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import app.cash.paparazzi.DeviceConfig
import app.cash.paparazzi.Paparazzi
import org.junit.Rule
import org.junit.Test

/** Draws every composable on the JVM (Paparazzi), into build/reports/paparazzi. */
class GalleryTest {
  @get:Rule val paparazzi = Paparazzi(deviceConfig = DeviceConfig.PIXEL_5, showSystemUi = false)

  @Test fun gallery() {
    paparazzi.snapshot {
      CompositionLocalProvider(LocalContentColor provides Color(0xFF3C2E24)) {
        Column(Modifier.background(Color.White).padding(16.dp), verticalArrangement = Arrangement.spacedBy(14.dp)) {
          Row(horizontalArrangement = Arrangement.spacedBy(10.dp), verticalAlignment = Alignment.CenterVertically) {
            BrandTile("gs25")
            BrandTile("highlands", size = 56.dp)
            BrandTile("phuc-long", radius = 22.dp)
            BrandTile("7-eleven")
            BrandTile("nope")
          }
          Row(horizontalArrangement = Arrangement.spacedBy(12.dp), verticalAlignment = Alignment.CenterVertically) {
            BankLogo("vcb")
            BankLogo("acb", height = 28.dp)
            BankLogo("hsbc", Modifier.background(Color(0xFF12202F)).padding(4.dp), variant = BankLogoVariant.Mono, tint = Color.White)
            BankLogo("acb", variant = BankLogoVariant.Mono, tint = Color.Red)
            BankLogo("ncb")
          }
          Row(horizontalArrangement = Arrangement.spacedBy(12.dp), verticalAlignment = Alignment.CenterVertically) {
            DishLogo("pho-bo", tile = true)
            DishLogo("bun-bo-hue", size = 64.dp)
            DishLogo("pho-bo", size = 96.dp, variant = DishLogoVariant.Seal)
          }
          Row(horizontalArrangement = Arrangement.spacedBy(12.dp), verticalAlignment = Alignment.CenterVertically) {
            TechLogo("python")
            TechLogo("golang", size = 40.dp)
            TechLogo("github", variant = TechLogoVariant.Mono, color = Color(0xFF6E40C9))
          }
          Row(horizontalArrangement = Arrangement.spacedBy(12.dp), verticalAlignment = Alignment.CenterVertically) {
            LineIcon("khue-van-cac", size = 32.dp)
            LineIcon("chua-mot-cot", size = 32.dp, color = Color(0xFFF08A24))
            LineIcon("chieng-muong-hoa-binh", size = 48.dp, strokeWidth = 1.25f, color = Color.Blue)
            LineIcon("cho-noi-cai-rang", size = 96.dp)
          }
        }
      }
    }
  }
}
