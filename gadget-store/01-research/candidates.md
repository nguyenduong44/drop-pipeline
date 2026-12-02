# Candidates — `gadget-store` (Bước 1 mới — Chiến lược Native Ads)

- **Niche:** Everyday Carry (EDC) gadgets
- **Ngày quét:** `2026-11-25`
- **Công cụ đã dùng:** `tools/meta-ads-scraper` (quét 10 cụm từ khóa EDC trên Meta Ad Library US, tổng ~780 ads → lọc được **36 Native Ads Active ≥30 ngày, copy >1500 ký tự**) + **Scrapling MCP** (`make_request` đọc `/products.json` các store Shopify đối thủ, đọc landing advertorial, xác minh giá USD/sold/rating/link trực tiếp trên AliExpress). **Không dùng Firecrawl hay TrendTrack.**
- **Ghi chú minh bạch dữ liệu:**
  - TikTok Creative Center Top Ads yêu cầu đăng nhập khi truy cập HTTP (`No search results found`), nên toàn bộ Native Ads bên dưới đều được xác minh trực tiếp từ Meta Ad Library (không bịa số TikTok).
  - AliExpress wholesale search trả về đầy đủ giá USD, số lượng bán (`sold`), `rating` và link item sạch; riêng trang chi tiết `/item/*.html` bị AliExpress bật CAPTCHA (`x5secdata`) nên tên từng shop seller và cân nặng chưa công bố không tự bịa (cân nặng ghi từ `/products.json` của store Shopify đối thủ khi có, không có thì ghi `null`).
  - Đã **loại** 2 sản phẩm có Native Ads rất mạnh nhưng nặng >300g: *WildBear Offset Extension Wrench* (`94d`, `7,283ch`, `$109`, **775g**) và *MilitaryKart 19-in-1 Survival Kit* (`48d`, `4,788ch`, `$54.99`, **635g**).

---

## Bảng so sánh Top 5 ứng viên đạt chuẩn Native Ads (`markup ≥4x`, nhỏ nhẹ, `mass_desire`)

| ID | Sản phẩm | `ad_days` (Active) | `ad_copy_length` | Giá Shopify đối thủ | Giá AliExpress (USD) | **`markup_x`** | Sold / Rating AliExpress | Cân nặng | Đánh giá nhanh |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **`edc-01`** ⭐ | **2-in-1 Car Emergency Escape Tool (Window Breaker + Seatbelt Cutter)** | **45 ngày** | **8,330 ký tự** | **$39.99** *(Suppuro)* | **$2.59** | **15.44x** | 40,000+ / 4.9★ | **95g** | **#1 Khuyên chọn:** Không pin/điện (ship cực dễ), chuẩn Native Ad kể chuyện cảm xúc cực mạnh, SKU dropship rõ ràng (`CJYD303571001AZ`), markup 15.4x |
| **`edc-02`** ⭐ | **Ultra-Thin Smart Wallet Tracker Card (Apple Find My)** | **103 ngày** | **8,723 ký tự** | **$59.00** *(Ultra)* / $39.00 *(Spotminders)* | **$6.99** | **8.44x** *(5.58x bản thường)* | 5,000+ / 4.8★ | `null` *(cỡ thẻ ATM)* | **#2 Rất mạnh:** Native Ad 8,723 ký tự chạy liên tục 103 ngày, siêu mỏng nhẹ, dễ bán bundle 2–4 thẻ cho cả gia đình |
| **`edc-03`** | **Pocket Emergency Thermal Sleeping Bag (Mylar Bivvy Sack)** | **136 ngày** | **3,349 ký tự** | **$29.97** *(reg $49.00, Sierra Madre)* | **$3.39** | **8.84x** *(14.45x giá gốc)* | 10,000+ / 4.9★ | `null` *(gấp gọn lòng bàn tay)* | **Chạy cực bền:** 10+ biến thể Native Ads đang active 38–136 ngày, không pin, nhu cầu mùa đông/mất điện rõ |
| **`edc-04`** | **Compact High-Lumen Tactical Self-Defense EDC Flashlight** | **56 ngày** | **1,930 ký tự** | **$45.00** *(VitalTac)* / $31.99 *(2pk MilitaryKart)* | **$4.15** | **10.84x** | 70,000+ / 4.9★ | **136g** | 4 biến thể Native Ads chạy 45–56 ngày; lưu ý né wording "weapon/banned" khi chạy Meta Ads để tránh khóa tài khoản |
| **`edc-05`** | **Machined Titanium Click / Bolt-Action EDC Pen** | **211 ngày** | **2,604 ký tự** | **$100.00** *(Big Idea Design)* | **$4.79** *(mini)* / $11.05 *(bolt)* | **20.88x** *(9.05x bản bolt)* | 5,000+ / 4.9★ | **85g** | Chạy lâu nhất (**211 ngày**), không pin/cấm, cực nhẹ 85g; biên dày nhưng góc cảm xúc không cấp bách bằng nhóm an toàn/sinh tồn |

---

## Chi tiết Top 5 ứng viên (đầy đủ nguồn kiểm chứng)

### 1. `edc-01` — 2-in-1 Car Emergency Escape Tool (Window Breaker + Seatbelt Cutter) *(Đề xuất #1)*
- **Mass desire:** Thoát hiểm khỏi ô tô khi tai nạn, cháy xe hoặc ngập nước làm khóa cửa điện tê liệt và kẹt dây an toàn — nỗi sợ sống còn của mọi tài xế & phụ huynh có con lái xe.
- **Native Ad (Meta — Active):**
  - `ad_first_seen`: `2026-10-11` → `ad_last_seen`: `2026-11-25` | **`ad_days`: `45 ngày`** | **`ad_copy_length`: `8,330 ký tự`** | `is_native_ad: true`
  - Góc kể chuyện: Người cha kể câu chuyện đau lòng con trai 18 tuổi bị mắc kẹt trong xe sau buổi tập bóng rổ, kêu gọi phụ huynh gắn sẵn búa thoát hiểm trên móc khóa/hộc xe.
  - Link nguồn ads: [Meta Ad ID 1123063213512696](https://www.facebook.com/ads/library/?id=1123063213512696)
- **Store Shopify đằng sau ads:**
  - **Suppuro (`suppuro.com`)** — *SentryOne™ Emergency Escape Tool* — **$39.99 USD** *(compare at $59.99, SKU `CJYD303571001AZ`, cân nặng `95g`)* — [Link sản phẩm Shopify](https://suppuro.com/products/sentryone%E2%84%A2-emergency-escape-tool)
- **Xác minh AliExpress:**
  - Giá nhập: **$2.59 USD** | Đã bán: **40,000+ sold** | Đánh giá: **4.9★** | Seller: *AliExpress Choice / Dollar Express (kiểm tra tên shop trực tiếp trên link do CAPTCHA trang chi tiết)* | Cân nặng: **95g** *(nguồn `suppuro.com/products.json`)*
  - **`markup_x`:** `$39.99 / $2.59` = **15.44x**
  - Link nguồn AliExpress: [AliExpress 3256810042501839](https://www.aliexpress.com/item/3256810042501839.html) *(lựa chọn phụ chất lượng cao hơn $5.25 — 10K+ sold, 4.9★ tại [3256806808442372](https://www.aliexpress.com/item/3256806808442372.html) vẫn đạt markup **7.62x**)*

---

### 2. `edc-02` — Ultra-Thin Smart Wallet Tracker Card (Apple Find My) *(Đề xuất #2)*
- **Mass desire:** Không bao giờ mất ví, hộ chiếu hay vali khi đi du lịch hoặc di chuyển hằng ngày — giải quyết bất tiện của AirTag tròn quá dày không nhét được vào ví.
- **Native Ad (Meta — Active):**
  - `ad_first_seen`: `2026-08-14` → `ad_last_seen`: `2026-11-25` | **`ad_days`: `103 ngày`** | **`ad_copy_length`: `8,723 ký tự`** | `is_native_ad: true`
  - Góc kể chuyện: Nữ tiếp viên hàng không 81 tuổi (51 năm bay Pan Am) tiết lộ bí mật nhỏ tổ bay luôn mang trong ví/hộ chiếu để không bao giờ thất lạc hành lý hay giấy tờ.
  - Link nguồn ads: [Meta Ad ID 1583803093299338](https://www.facebook.com/ads/library/?id=1583803093299338)
- **Store Shopify đằng sau ads:**
  - **Spotminders (`www.spotminders.com`)** — *Spotminders Tracking Card Ultra* (**$59.00 USD**, [link](https://www.spotminders.com/products/spotminders-tracking-card-ultra)) & *Spotminders Tracking Card* (**$39.00 USD**, [link](https://www.spotminders.com/products/spotminders-tracking-cards))
- **Xác minh AliExpress:**
  - Giá nhập: **$6.99 USD** | Đã bán: **5,000+ sold** | Đánh giá: **4.8★** | Seller: *AliExpress Choice / Dollar Express* | Cân nặng: `null` *(chưa có số gram công bố từ nguồn; kích thước mỏng như thẻ tín dụng)*
  - **`markup_x`:** `$59.00 / $6.99` = **8.44x** *(so với bản thường $39.00 vẫn đạt **5.58x**)*
  - Link nguồn AliExpress: [AliExpress 3256810072423686](https://www.aliexpress.com/item/3256810072423686.html)

---

### 3. `edc-03` — Pocket Emergency Thermal Sleeping Bag (Mylar Bivvy Sack)
- **Mass desire:** Giữ ấm và sống sót trong 72 giờ đầu khi mất điện mùa đông, bão tuyết, kẹt xe giữa đêm — đặc biệt đánh mạnh tâm lý con cái lo cho bố mẹ già sống một mình.
- **Native Ad (Meta — Active):**
  - `ad_first_seen`: `2026-07-12` → `ad_last_seen`: `2026-11-25` | **`ad_days`: `136 ngày`** | **`ad_copy_length`: `3,349 ký tự`** *(cùng 10+ biến thể khác 1,781–2,086 ký tự chạy 38–112 ngày)* | `is_native_ad: true`
  - Góc kể chuyện: Con lén nhét chiếc túi cam nhỏ xíu vào hộc xe & hộp thuốc của bố mẹ lớn tuổi trước khi bão đánh sập lưới điện.
  - Link nguồn ads: [Meta Ad ID 1700514911027955](https://www.facebook.com/ads/library/?id=1700514911027955) · [Meta Ad ID 1979693829412794](https://www.facebook.com/ads/library/?id=1979693829412794)
- **Store Shopify đằng sau ads:**
  - **Sierra Madre Research (`sierramadreresearch.com`)** — Funnel offer: **$29.97 USD** *(giá gốc niêm yết $49.00)* — [Link funnel](https://offer.sierramadreresearch.com/emergency-sleeping-bag-special-offer)
- **Xác minh AliExpress:**
  - Giá nhập: **$3.39 USD** | Đã bán: **10,000+ sold** | Đánh giá: **4.9★** | Seller: *AliExpress Choice / Dollar Express* | Cân nặng: `null` *(trang chi tiết dính CAPTCHA; dạng túi Mylar gấp gọn cỡ lòng bàn tay)*
  - **`markup_x`:** `$29.97 / $3.39` = **8.84x** *(so với giá gốc $49.00 = **14.45x**)*
  - Link nguồn AliExpress: [AliExpress 3256807619347493](https://www.aliexpress.com/item/3256807619347493.html)

---

### 4. `edc-04` — Compact High-Lumen USB-C Tactical Self-Defense EDC Flashlight
- **Mass desire:** Tự vệ cá nhân phi tiếp xúc & chiếu sáng khẩn cấp khi đi làm ca đêm, ra bãi xe tối hoặc cúp điện đột xuất (gọn trong túi xách/túi quần).
- **Native Ad (Meta — Active):**
  - `ad_first_seen`: `2026-09-30` → `ad_last_seen`: `2026-11-25` | **`ad_days`: `56 ngày`** | **`ad_copy_length`: `1,930 ký tự`** *(4 biến thể active 45–56 ngày: 1,930ch, 1,810ch, 1,761ch, 1,637ch)* | `is_native_ad: true`
  - Góc kể chuyện: Advertorial tò mò *"đèn pin bị gỡ khỏi Amazon vì quá sáng"* + câu chuyện nữ y tá ca đêm ở Pittsburgh dùng đèn nhấp nháy tự vệ tại hầm gửi xe.
  - Link nguồn ads: [Meta Ad ID 3291735441014668](https://www.facebook.com/ads/library/?id=3291735441014668) · [Meta Ad ID 1574477013752967](https://www.facebook.com/ads/library/?id=1574477013752967)
- **Store / Shopify đối thủ:**
  - **VitalTac (`getvitaltac.com/news/v2`)** — **$45.00 USD** *(gốc $90.00)* — [Link advertorial](https://getvitaltac.com/news/v2)
  - **MilitaryKart (`militarykart.com`)** — *2 Pack High-Lumen Zoomable Tactical Torch* — **$31.99 USD** *(272g/2 cái = 136g/chiếc)* — [Link Shopify](https://militarykart.com/products/high-lumen-led-flashlight-5-modes-zoomable-waterproof-tactical-torch)
- **Xác minh AliExpress:**
  - Giá nhập: **$4.15 USD** *(tránh lấy giá Welcome Deal $0.33)* | Đã bán: **70,000+ sold** | Đánh giá: **4.9★** | Seller: *AliExpress Choice / Dollar Express* | Cân nặng: **136g** *(tham chiếu từ `militarykart.com/products.json`)*
  - **`markup_x`:** `$45.00 / $4.15` = **10.84x**
  - Link nguồn AliExpress: [AliExpress 3256806598296432](https://www.aliexpress.com/item/3256806598296432.html)

---

### 5. `edc-05` — Machined Titanium Click / Bolt-Action EDC Pen
- **Mass desire:** Cây bút kim loại Titanium "mua một lần dùng cả đời", lắp vừa hầu hết ruột bút phổ thông, thay thế bút nhựa ọp ẹp — đồng thời là quà tặng EDC sang cho nam giới.
- **Native Ad (Meta — Active):**
  - `ad_first_seen`: `2026-04-28` → `ad_last_seen`: `2026-11-25` | **`ad_days`: `211 ngày`** | **`ad_copy_length`: `2,604 ký tự`** | `is_native_ad: true`
  - Góc kể chuyện: Bài phân tích dài về cơ chế bấm hợp kim Titanium + đầu kẹp tự chỉnh lắp được 100+ loại ruột bút không rung ngòi.
  - Link nguồn ads: [Meta Ad ID 992695936624939](https://www.facebook.com/ads/library/?id=992695936624939)
- **Store Shopify đằng sau ads:**
  - **Big Idea Design (`bigidesign.com`)** — *Click EDC Pen (Titanium)* — **$100.00 USD** *(cân nặng `85g` trong JSON Shopify)* — [Link sản phẩm Shopify](https://bigidesign.com/products/ti-click-edc-pen)
- **Xác minh AliExpress:**
  - Giá nhập: **$4.79 USD** *(bản mini Titanium)* | Đã bán: **5,000+ sold** | Đánh giá: **4.9★** | Seller: *AliExpress Choice / Dollar Express* | Cân nặng: **85g** *(nguồn `bigidesign.com/products/ti-click-edc-pen.json`)*
  - **`markup_x`:** `$100.00 / $4.79` = **20.88x** *(nếu nhập bản bolt-action full-size [3256807432684568](https://www.aliexpress.com/item/3256807432684568.html) giá $11.05 vẫn đạt **9.05x**)*
  - Link nguồn AliExpress: [AliExpress 3256807911488877](https://www.aliexpress.com/item/3256807911488877.html)

---

## GATE 1 — Chờ bạn duyệt

Vui lòng chọn **1 sản phẩm** (`edc-01` đến `edc-05`) để cập nhật `chosen_product` và đổi `status` thành `approved` trong `gadget-store/STATUS.json` trước khi sang Bước 2 (`02-content`).
*(Khuyến nghị hàng đầu cho chiến lược Native Ads + Dropship Shopify: **`edc-01` — 2-in-1 Car Emergency Escape Tool** [15.44x markup, 95g, không pin, mass desire cực mạnh] hoặc **`edc-02` — Ultra-Thin Smart Wallet Tracker Card** [8.44x markup, Native Ad 8,723 ký tự chạy 103 ngày]).*
