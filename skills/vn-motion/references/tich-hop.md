# Đưa vào ứng dụng

File ra là một SVG có `<style>` bên trong. Không script, không thư viện, không bước build.

## Inline hay `<img>`

| Cách | Màu | Chuyển động | Phát lại |
|---|---|---|---|
| Inline `<svg>` trong HTML hay component | theo `currentColor` (đặt `color` ở thẻ cha) | chạy | đổi `key` (React) hay gỡ ra gắn lại |
| `<img src="x.svg">` | luôn đen (ảnh không nhận `color` của trang) | chạy, và tôn trọng `prefers-reduced-motion` ở trình duyệt hiện nay | đổi `src` (thêm `?r=` mới) |
| CSS `mask` (kiểu `<LineIcon>` của vnlogos) | theo `background-color` | chạy trong đa số trình duyệt, nhưng khó kiểm | khó |

Line icon nên inline. Một trang có hai bản inline cùng một icon động: `<style>` trong SVG inline là style **của cả trang**, nên hai bản dùng chung luật, không sao; hai icon khác nhau thì `--id` phải khác nhau (mặc định lấy tên file, đủ khác).

## React

```tsx
import { useState } from "react";
import Den from "./den-long-dua.svg?react"; // vite-plugin-svgr, hoặc dán SVG thành JSX

export function DenLong() {
  const [lan, setLan] = useState(0);
  // đổi key để phát lại khi rê chuột
  return <span style={{ color: "var(--ink)" }} onMouseEnter={() => setLan((n) => n + 1)}><Den key={lan} width={32} height={32} /></span>;
}
```

Không có svgr: chép nội dung SVG vào một component, đổi `class` thành `className`, `stroke-width` thành `strokeWidth`…, và đặt chuỗi CSS trong `<style>{"…"}</style>`.

## HTML thuần

```html
<span style="color:#7a3e1d">
  <!-- dán nội dung den-long-dua.svg ở đây -->
</span>
```

Phát lại khi rê chuột, không cần JS: không có. Cần phát lại thì một dòng JS ở trang (không ở trong SVG): `el.replaceWith(el.cloneNode(true))`.

## Giảm chuyển động

Mỗi file có sẵn:

```css
@media (prefers-reduced-motion: reduce) { .nd-<id> * { animation: none !important } }
```

Vì tư thế gốc là tư thế cuối, người bật giảm chuyển động thấy icon tĩnh đầy đủ. Đừng xoá khối này. Ứng dụng có công tắc chuyển động riêng thì thêm một luật cùng kiểu cho `[data-motion="reduced"] .nd-<id> *`.

## Kiểm trước khi giao

```bash
node <skill>/scripts/dong.mjs --kiem ra/*.svg
```

Rồi mở `khung.png` (từ `--khung`) và xem: khung 0% không lộ chấm thừa, khung giữa không có nét nhảy, khung cuối khớp bản tĩnh, bản "giảm chuyển động" đầy đủ, cả nền sáng và nền tối.
