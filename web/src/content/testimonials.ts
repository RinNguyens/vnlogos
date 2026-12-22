// What people said when vnlogos launched: comments on the launch post in the Facebook group
// "Vibe Code kiếm cơm" (29–30 November 2026). Copied word for word, typos and all, each with the
// link to the comment itself. Only comments about the library: no questions asking for the link,
// no tags of friends, no ads, and none of Rin's own replies.

export const THREAD = "https://www.facebook.com/groups/1385451906420187/permalink/1686873869611321/"
export const THREAD_STATS = { reactions: "1.6K", comments: 309, shares: 187 }

/** `en` is our English translation of a Vietnamese comment, shown above the original on every page but
 * the Vietnamese one. `via` is where it was said (Facebook when left out); `handle` and `initial` are for posts on X,
 * where a name is not always Vietnamese and the avatar letter cannot be read off its last word. */
export type Testimonial = { name: string; quote: string; en?: string; url: string; via?: "x"; handle?: string; initial?: string }

// Posts on X about vnlogos (15–16 December 2026), word for word, linked to the post.
export const X_POSTS: Testimonial[] = [
  { name: "Kỳ Thanh", handle: "@kythanh", via: "x", quote: "ahhh check this out! really cool stuff 💯!", url: "https://x.com/kythanh/status/2132848820899991993" },
  { name: "Sean Laurence", handle: "@onwithsean", via: "x", initial: "S", quote: "TYVM! I think this might be helpful in my classroom. I teach English in Vietnam.", url: "https://x.com/onwithsean/status/2133063179634966692" },
]

const c = (id: string) => `https://www.facebook.com/groups/1385451906420187/posts/1686873869611321/?comment_id=${id}`

export const TESTIMONIALS: Testimonial[] = [
  { name: "Nguyễn Tri Long", quote: "Công đức vô lượng. Mỗi lần đi tìm icon cực điên.", en: "Endless good karma for this. Hunting for icons drives me crazy every single time.", url: c("1686896809609027") },
  { name: "Minh Lộc", quote: "Kho này gom sẵn 39 ngân hàng với 179 thương hiệu thì tiện thật, mình làm app trước giờ toàn phải đi lượm từng logo một, mất cả buổi.", en: "Having 39 banks and 179 brands collected in one place is really handy. Until now, building apps meant picking up logos one by one, and it ate half a day.", url: c("1686902876275087") },
  { name: "Trung", quote: "Cuối cùng cũng có người đăng thứ gì hữu ích\nTuy không khó nhưng nếu tự làm rất tốn thời gian", en: "Finally someone posts something useful\nIt isn't hard, but doing it yourself takes a lot of time", url: c("1686945846270790") },
  { name: "Nguyễn Hiếu Thanh", quote: "Cảm ơn anh. Sản phẩm vibe code tuyệt vời nhất mà em thấy", en: "Thank you. The best vibe-coded product I've seen", url: c("1686974976267877") },
  { name: "Phạm Hoan", quote: "Kho này đúng thứ mình hay thiếu khi làm app Việt, trước toàn phải đi xin từng logo ngân hàng lẻ tẻ. Nhưng như bác Huy Huy nói thì xài logo thương hiệu cũng phải để ý bản quyền, nhất là app thương mại, cứ ghi rõ nguồn với dùng đúng chỗ thì đỡ rắc rối.", en: "This is exactly what I'm always missing when I build Vietnamese apps; I used to have to ask around for bank logos one at a time. But as Huy Huy said, using brand logos means minding the copyright too, especially in commercial apps. Credit the source and use them in the right place and you'll save yourself trouble.", url: c("1686970309601677") },
  { name: "Jimmy Tran", quote: "Cần gì tính năng cao siêu, thiết thực như vầy thật hữu ích. vote 5*", en: "Who needs fancy features? Something this practical is truly useful. vote 5*", url: c("1687869332845108") },
  { name: "Nguyễn Ngọc Bảo", quote: "công đức vô lượng. Tìm mấy cái icon của nợ này mất tgian điên", en: "endless good karma. Finding these damn icons takes a crazy amount of time", url: c("1686967312935310") },
  { name: "Tuấn Chi", quote: "À. Kể ra dự án này b phát triển thành dự án cộng đồng mở thì cũng tiềm năng đấy. Anh em gửi contribute logo mình có hoặc mình vectorize thành công lên trang.\nCó cơ chế duyệt sản phẩm, là hub để cung cấp stock logo và material Việt ngon cho anh em xài.", en: "Ah. This project could have real potential as an open community project. People could contribute logos they have, or ones they've managed to vectorize, to the site.\nWith a review process, it'd be a hub of good Vietnamese stock logos and material for everyone to use.", url: c("1687081792923862") },
  { name: "Lê Đặng Hải Nam", quote: "Quá tuyệt. Sản phẩm thật sự hữu ích", en: "Excellent. A genuinely useful product", url: c("1687112009587507") },
  { name: "Nguyễn Lâm Gia Bảo", quote: "đấy, cứ dự án như này có phải ok k, suốt ngày toàn mấy ông vibecode công bố dự án tỷ đô, đang làm nửa chừng hết token :))", en: "see, projects like this are the way to go. All day long it's vibe coders announcing billion-dollar projects, then running out of tokens halfway :))", url: c("1687215646243810") },
  { name: "Vo Thi Linh Chi", quote: "công đức vô lượng, mỗi lần cần lại phải đi tìm, có nhiều logo kco flaticon lại còn phải xoá nền, cảm ơn bác", en: "endless good karma. Every time I need one I have to go looking, lots of logos aren't on flaticon, and then I still have to remove the background. thank you", url: c("1688452386120136") },
  { name: "Home Base", quote: "Cảm ơn bạn. Repo rất ý nghĩa.", en: "Thank you. A really meaningful repo.", url: c("1686989226266452") },
  { name: "Nguyễn Mai Minh Khôi", quote: "Công đức vô lượng, mãi mới thấy gì hay trong nhóm", en: "Endless good karma. It's been ages since I saw something good in this group", url: c("1687260766239298") },
  { name: "Minh Tâm", quote: "Bác làm quả này phước 3 đời dùng k hết", en: "Making this earned you more blessings than three lifetimes could use up", url: c("1687300526235322") },
  { name: "Nguyễn Tuan Anh", quote: "Thanks bro. Nên có mục cập nhật logo cho mọi người thêm vào", en: "Thanks bro. There should be a section where people can add new logos", url: c("1686886386276736") },
  { name: "Nguyễn Châu", quote: "thôi thì không biết cảm ơn thế nào, xin nhận của tại hạ một lạy", en: "well, I don't know how to thank you, so please accept a humble bow from me", url: c("1688034919495216") },
  { name: "Quang Vinh", quote: "Công đức vô lượng bác ơi, mong bác ra bản pro để ủng hộ", en: "Endless good karma, man. Hope you release a pro version so we can support you", url: c("1689400276025347") },
  { name: "Steven Nguyen", quote: "chuẩn thứ cần :))", en: "exactly what I needed :))", url: c("1686944679604240") },
  { name: "Minh Minh", quote: "cám ơn bạn, đã 1 star git, nếu đc thì 5*", en: "thank you, I've given it 1 star on git, would make it 5* if I could", url: c("1686933452938696") },
  { name: "Linh Hồng Nguyễn", quote: "quá ngon bác ơi, thanks bác nhiều", en: "so good, man, thanks a lot", url: c("1687864076178967") },
  { name: "Lam Ho", quote: "ngại ngùng gì mà ko sao các bác ơi, quá dữ", en: "no need to be shy about it, folks, this is awesome", url: c("1687772652854776") },
  { name: "Emma So Sleepy", quote: "hữu ích qúa, công đức vô lượng ạ", en: "so useful, endless good karma to you", url: c("1688210132811028") },
]
