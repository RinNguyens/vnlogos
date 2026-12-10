import { NomAm } from "@/bits/nom-am"
import { code, num, str, tag, type Body, type Vals } from "@/components/studio/kit"

const defaults: Vals = { density: 0.86, brush: 46, refog: 5, drips: true, color: "#e6ecee" }

const body: Body = {
  origin: ["In late winter and spring the north gets nồm: warm, wet air meets walls and floors still cold from winter, and water condenses on everything. Tiles turn slippery, mirrors and windows mist over, and you wipe them only to watch them fog again.", "Cuối đông sang xuân, miền Bắc có những đợt nồm: không khí nóng ẩm gặp tường và nền nhà còn lạnh, hơi nước đọng lại trên mọi thứ. Nền gạch trơn, gương và cửa kính mờ đi, lau xong chưa kịp quay lưng đã mờ lại."],
  defaults,
  stage: "bg-[#1b2226] text-[#eef3f4]",
  controls: [
    { k: "density", type: "range", min: 0.4, max: 1, step: 0.02, label: ["Thickness of the fog", "Độ dày hơi nước"] },
    { k: "brush", type: "range", min: 20, max: 100, step: 2, unit: " px", label: ["Width of the wipe", "Bề rộng vệt lau"] },
    { k: "refog", type: "range", min: 1.5, max: 14, step: 0.5, unit: " s", label: ["Seconds to fog again", "Bao lâu thì mờ lại"] },
    { k: "drips", type: "check", label: ["Drops run down", "Có giọt nước chảy"] },
    { k: "color", type: "color", label: ["Fog", "Màu hơi nước"], options: ["#e6ecee", "#dfe6dc", "#f0ebe2", "#c9d4d8"] },
  ],
  Demo: ({ v, small }) => (
    <NomAm density={num(v.density)} brush={small ? 30 : num(v.brush)} refog={num(v.refog)} drips={!!v.drips} color={str(v.color)}
      style={{ width: small ? 220 : 440, maxWidth: "100%", borderRadius: 12 }}>
      <div style={{ height: small ? 130 : 260, padding: small ? 14 : 28, display: "flex", flexDirection: "column", justifyContent: "flex-end", background: "linear-gradient(160deg, #7fb2c9 0%, #3f6f8a 45%, #c9785a 100%)", color: "#fff" }}>
        <div style={{ fontSize: small ? 11 : 14, opacity: 0.85 }}>Hà Nội, tháng Hai</div>
        <div style={{ fontSize: small ? 30 : 60, fontWeight: 800, letterSpacing: "-.03em", lineHeight: 1 }}>Trời nồm</div>
        <div style={{ fontSize: small ? 11 : 15, marginTop: 6 }}>Độ ẩm 98%, sàn nhà đổ mồ hôi.</div>
      </div>
    </NomAm>
  ),
  usage: (v) => code("NomAm", "nom-am", tag("NomAm", v, defaults, [], [], "<img src=\"/window.jpg\" alt=\"Cửa sổ ngày nồm\" />")),
  props: [
    ["children", "ReactNode", "", "What gets fogged over. It stays in the page for screen readers and for search.", "Thứ bị phủ mờ. Nó vẫn nằm trong trang cho trình đọc màn hình và công cụ tìm kiếm."],
    ["density", "number", "0.86", "How thick the fog is, 0 to 1.", "Hơi nước dày cỡ nào, từ 0 đến 1."],
    ["color", "string", '"#e6ecee"', "Colour of the fog.", "Màu lớp hơi nước."],
    ["brush", "number", "46", "Width of the streak the pointer wipes, in px.", "Bề rộng vệt con trỏ lau, tính bằng px."],
    ["refog", "number", "5", "Seconds for a wiped streak to fog over again.", "Bao nhiêu giây thì vệt đã lau mờ lại."],
    ["drips", "boolean", "true", "Let drops run down from where it was wiped.", "Cho giọt nước chảy xuống từ chỗ vừa lau."],
    ["hint", "boolean", "true", "Wipe one short streak by itself on arrival, so people see that it can be wiped.", "Tự lau một vệt ngắn lúc mới hiện ra, để người xem biết là lau được."],
  ],
}
export default body
