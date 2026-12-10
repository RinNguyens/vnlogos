# Chuyển động như vật thật

Một icon động có hồn khi nó chuyển động như chính vật đó ngoài đời. Đèn lồng đung đưa như quả lắc rồi dừng; chuông chùa bị đánh thì rung chứ không lắc; khói nhang mọc thẳng rồi mới uốn. Chuyển động sai vật lý đọc ra ngay, kể cả với người không gọi được tên lỗi.

Trước khi chọn công thức, xem **video thật** của vật (tìm "<tên vật> + video"), như điền dã trước khi vẽ (skill `vn-icon`, `references/dien-da.md`). Ghi ba điều: điểm tựa ở đâu, cái gì động và cái gì đứng yên, nhịp nhanh hay chậm.

## Bốn luật

1. **Điểm tựa thật.** Vật treo xoay quanh móc, vật mọc xoay quanh gốc, cánh cửa quanh bản lề, người chèo quanh mái chèo trên mạn thuyền. Xoay quanh tâm hình là lỗi phổ biến nhất.
2. **Lực có hướng.** Gió thổi một chiều thì mọi vật mềm nghiêng cùng chiều; khói và hơi đi lên rồi theo gió; nước chảy xuôi; người gánh bước thì thúng trước đung đưa trễ hơn bước chân.
3. **Tắt dần.** Vật thật mất năng lượng: mỗi nhịp nhỏ hơn nhịp trước (khoảng 0,6 lần với đèn lồng). Lặp đều biên độ là máy, không phải gió.
4. **Không đồng bộ.** Hai đèn lồng, ba cây tre, một hàng cờ không bao giờ động cùng lúc cùng biên độ. Lệch nhau 100–200 ms và biên độ khác nhau 10–20%.

## Vật Việt và cách nó động

| Vật | Công thức | Điểm tựa, nhịp | Ghi chú |
|---|---|---|---|
| Đèn lồng Hội An (vải, khung tre) | `dua` | móc trên đỉnh; chậm, 1,2–1,6 s | mỗi đèn một nhóm; tua dưới đáy theo thân đèn |
| Đèn ông sao, đèn kéo quân | `dua` (ông sao), quay chậm (kéo quân: ngoài năm công thức, tự viết `rotate` quanh trục giữa) | cán cầm tay ở dưới / trục giữa | đèn kéo quân quay đều do hơi nóng, không giật |
| Chuông chùa, chuông đồng | `rung` | quai treo; nhanh, 0,5–0,8 s | không đung đưa |
| Cồng, chiêng Tây Nguyên | `rung` | dây treo trên giá | người đánh giữ chiêng, nên rung rất nhỏ |
| Trống đồng, trống da | `rung` nhỏ, hoặc `hien` cho mặt trống | đặt trên giá, không treo | |
| Mõ, phách | `rung` | | |
| Nhang, trầm | `khoi` | đầu nén; 3–4 s một vòng | khói mảnh, lên thẳng rồi uốn; vật thờ |
| Hơi bát phở, nồi bánh chưng | `khoi` | mặt nước; 2,4–3 s | hơi ngắn, tan nhanh, nhiều sợi lệch nhịp |
| Bếp củi, gác bếp | `khoi` | miệng bếp; chậm | khói dày, lên chậm, tản rộng |
| Tre, lúa, cờ trên cột | `dua --truc <gốc>` | gốc; chậm, biên độ nhỏ ở gốc | ngọn đi trễ hơn thân |
| Võng | `dua` | hai đầu buộc (đung đưa ngang) | ngoài trục xoay đơn: dịch ngang nhẹ thay vì xoay |
| Nón lá rơi, lá bay | ngoài năm công thức | | rơi lượn chữ S, nghiêng theo hướng lượn |
| Thuyền, ghe trên sông | ngoài năm công thức | | dập dềnh: lên xuống 0,5 px và nghiêng 1–2° lệch pha nhau |

Vật ngoài bảng mà không có công thức hợp: đừng ép. Hỏi người dùng, hoặc viết keyframes riêng theo bốn luật trên và vẫn giữ hợp đồng đầu ra (`--kiem`).

## Những thứ không động

- Khuôn mặt tượng, tượng thờ, bàn thờ, ảnh người thật.
- Quốc kỳ, quốc huy.
- Logo thương hiệu có thật (không tự ý cho logo của người khác chuyển động).
- Chữ Hán, Nôm trên hoành phi.
