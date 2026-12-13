# Publishing the mini app

The steps only the owner can do, in order. Nothing here has been done yet: there is no Official Account, Mini App ID, deploy or review for vnlogos on Zalo. Steps follow the Zalo Mini App docs as of December 2026 ([getting started](https://docs.zaloplatforms.com/docs/MA/intro/getting-started), [review policy](https://miniapp.zaloplatforms.com/documents/zalo-mini-app-censorship-policy/)).

## 1. A Zalo Official Account (OA)

Make an OA for vnlogos at [oa.zalo.me](https://oa.zalo.me) and get it verified (xác thực). A verified OA is the faster of the two ways to verify the mini app in step 6 (about 3 working days); the other is sending business papers (KYB), about 3 to 5 working days. Check which ownership type fits vnlogos (cá nhân or doanh nghiệp) before you start, because the Mini App's ownership type can only be changed later through a support ticket.

## 2. A Zalo App

At [developers.zalo.me](https://developers.zalo.me), log in and create an app (or reuse one). Required: display name, contact phone, contact email, Mini App category, description. In **Cài đặt**, choose **Kích hoạt ứng dụng** so people outside the team can open it.

## 3. The Mini App and its ID

At [mini.zalo.me/developers](https://mini.zalo.me/developers): **Quản lý ứng dụng**, pick the Zalo App, **Tạo Mini App**, fill it in, **Tạo mới**. Name, description, logo, banner, category and ownership type can only be changed later through a support ticket, so check them first:

- **Name**: something like "vnlogos: QR và lì xì".
- **Logo**: the vnlogos mark. Not a bank's logo, no QR code in it, and not on a transparent background (all three fail review).
- **Category**: a utilities category (Tiện ích). The app makes pictures; it moves no money, so it is not a payments or banking app.
- **Description**: "Tạo bảng QR chuyển khoản cho quán và thiệp lì xì có mã VietQR. Số tài khoản chỉ nằm trên điện thoại của bạn."

You get the **Mini App ID**.

## 4. Put the ID in the project

zmp-cli reads the ID from `zalo/.env`:

```bash
cd zalo
echo "APP_ID=<your Mini App ID>" > .env
```

`zmp login` later writes the login token (`ZMP_TOKEN`) into the same file. `.env` is in `zalo/.gitignore`: never commit it.

## 5. Ask for the two permissions

In the Mini App Center, **Quyền Mini App**, request these (Zalo approves them with the first review):

| Permission | Why the app needs it |
| --- | --- |
| Lưu ảnh vào điện thoại (`saveImageToGallery`) | "Lưu ảnh bảng QR" and "Lưu ảnh vào máy" save the card to the person's photo library. |
| Sử dụng native storage (`nativeStorage`) | Keeps what was typed on the phone, so the card is still there next time. Mini apps get no localStorage. |

Sharing with friends (`openShareSheet`) needs no request. Add a screenshot of each screen to the request.

## 6. Deploy a test version

```bash
npm install -g zmp-cli
cd zalo
npm install
zmp login            # scan the QR with Zalo
npm run deploy       # builds, then zmp deploy: pick "Testing", add a note like "0.1.0"
```

Open the test version on a phone from the QR in the Mini App Center (or run `zmp start -D` during development) and check these on a real phone, Android and iPhone. None of them can be checked in a desktop browser:

- [ ] **Gửi thiệp qua Zalo** shows the card in the share sheet. Zalo documents `openShareSheet` with image URLs; the app passes the picture as a `data:image/png;base64` URL, because uploading it for a URL would send the account number to a server. If Zalo does not accept that, the app falls back to saving the picture and tells the person to send it from the chat's photo button. If it fails, decide whether that is good enough or make "Lưu ảnh vào máy" the only button.
- [ ] **Lưu ảnh** puts a sharp PNG in the photo library (stand 2100 × 2960, card 1080 × 1920).
- [ ] The typed fields come back after closing and opening the mini app (nativeStorage).
- [ ] Two or three bank apps scan the stand and the card, and show the right bank, account and name.
- [ ] Vietnamese text on the card renders in the phone's font with no missing accents.
- [ ] Dark mode in Zalo: the screens stay readable.

## 7. Verify the mini app

Required before publishing: in the Mini App Center, verify through the verified OA from step 1 (phương thức A) or by sending documents (phương thức B).

## 8. Send it for review

**Quản lý phiên bản** > **Danh sách phiên bản**, pick the Testing version, **Gửi xét duyệt**. Review takes about 3 working days. Once it is **Đã duyệt**, choose **Publish**.

Points to explain in the review note, since they touch the policy:

- **No payment, so no Checkout SDK.** Mini apps that take payments must use Zalo's Checkout SDK. This one sells nothing and takes no money: it draws a VietQR code for the person's own bank account, the same code their bank app makes. The optional amount is theirs to set, not a price.
- **Bank logos.** They let a person mark their own bank on their own card, as on vnlogos.com (see `TRADEMARKS.md`). The app says so on both screens. Reviewers check third-party IP, so expect a question here.
- **No external links.** "vnlogos.com" on the card and in the app is plain text, not a link (the policy forbids links out of the mini app).
- **Personal data.** The account number and name stay on the phone; nothing is collected or sent.

## After launch

Zalo may limit a mini app with fewer than 10 visits a month, or one that is not verified, after 3 months. Each new version goes through `npm run deploy` (Testing) and the same review.
