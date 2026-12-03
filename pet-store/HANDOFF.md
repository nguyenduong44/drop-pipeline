# HANDOFF — pet-store (PawHaven)

## Tiến độ hoàn thành 5 Tasks (wrd31s-rx.myshopify.com)

### TASK 1 — Lifestyle Photos (Real Dogs) cho 3 Hero + Homepage Hero Banner (DONE)
Tất cả 3 Hero vẫn giữ nguyên trạng thái `DRAFT`, giữ nguyên DSers variants & SKU, tất cả ảnh đều chuẩn `1:1` (`1000x1000` px) có wordmark `PawHaven` mờ góc dưới-phải (`16px` margin), không chữ Trung/logo đối thủ, đã đối chiếu từng ảnh với ảnh gốc sạch trước khi upload:

1. **`pet-04` (`3-in-1 Bungee Dog Car Seat Belt`, `DRAFT`, 2 variants) — 4 ảnh sạch `READY` (`1000x1000`):**
   - **#1 (NEW Lifestyle — Headrest mode):** `pawhaven-pet-04-life-01.jpg` (`47187235176744`) — Beagle thật ngồi ghế sau đeo đúng dây bungee phản quang đen vòng tựa đầu có nút khóa đỏ & móc xoay bạc.
   - **#2 (NEW Lifestyle — Seat Buckle mode):** `pawhaven-pet-04-life-02.jpg` (`47187235209512`) — Australian Shepherd thật ngồi ghế SUV với đầu khóa kim loại cắm đúng ổ dây an toàn.
   - **#3–#4 (Clean Studio):** `pawhaven-pet-04-01.jpg` (2-pack), `pawhaven-pet-04-02.jpg` (1-pack).
   - *(Đã loại 2 bản nháp `pet04_lifestyle_1` / `v3` do sai cấu trúc dây khi kiểm tra trực quan.)*

2. **`pet-05` (`Escape-Proof Breathable Mesh No-Pull Dog Harness`, `DRAFT`, 30 variants) — 4 ảnh sạch `READY` (`1000x1000`):**
   - **#1 (NEW Lifestyle — Yellow):** `pawhaven-pet-05-life-01.jpg` (`47187235373352`) — Corgi ngoài trời mặc bản Yellow (viền lưới navy, dây đỏ đô chỉ trắng, khóa đỏ, cánh trắng, không tem DINGKE).
   - **#2 (NEW Lifestyle — Light Blue):** `pawhaven-pet-05-life-02.jpg` (`47187235406120`) — Maltipoo mặc bản Light Blue (lưới xám 3D, dây xanh chỉ trắng, khóa xám, cánh hồng nhạt, không tem DINGKE).
   - **#3 (NEW Lifestyle — Black):** `pawhaven-pet-05-life-03.jpg` (`47187235438888`) — French Bulldog mặc bản Black (lưới đỏ 3D, dây đen chỉ đỏ, khóa đen, cánh đỏ, không tem DINGKE).
   - **#4 (Clean Studio):** `pawhaven-pet-05-01.jpg` (`47187109675304`).

3. **`pet-12` (`Self-Cooling Ice-Silk Dog and Cat Mat`, `DRAFT`, 36 variants) — 5 ảnh sạch `READY` (`1000x1000`):**
   - **#1 (NEW Lifestyle — Blue on Sofa):** `pawhaven-pet-12-life-01.jpg` (`47187235471656`) — Golden Retriever thật nằm ngủ trên thảm xanh chần chấm tròn trên sofa (thay hoàn toàn ảnh chó bông prop cũ `47187109708072`).
   - **#2 (NEW Lifestyle — Light Gray on Sofa):** `pawhaven-pet-12-life-02.jpg` (`47187235504424`) — Beagle thật nằm trên thảm xám nhạt chần chấm tròn trên sofa.
   - **#3–#5 (Clean Reference/Studio):** `pawhaven-pet-12-02.jpg` (Size Guide S–2XL), `pawhaven-pet-12-03.jpg` (3-Layer Detail), `pawhaven-pet-12-04.jpg` (Blue Studio).

4. **Homepage Hero Banner (`3000x1400`, không chữ, không cartoon):**
   - Đã tạo, crop chuẩn **`3000x1400`** (`READY`), upload lên Shopify Files (`gid://shopify/MediaImage/47187235537192`, `shopify://shop_images/pawhaven-hero-banner-3000x1400.jpg`) và gắn vào section `hero_G7CAX9` (`image_1`) trong Dwell Draft `#192455835944`.

### TASK 2 — 5 Trang Policy (US English) & Gắn vào Footer Dwell Draft (DONE)
Đã tạo/cập nhật và publish đủ 5 trang trong Shopify Admin (chỉ dùng thông tin thật: `PawHaven`, `wrd31s-rx.myshopify.com`, `nguyenduong1477@gmail.com`, xử lý `1–3` ngày làm việc, giao US có tracking `7–12` ngày, hoàn tiền `5–10` ngày, phản hồi `24–48` giờ làm việc, địa chỉ `"Contact us by email"`, không bịa địa chỉ/số điện thoại):
- **Privacy Policy:** `/pages/privacy-policy` (`gid://shopify/Page/166887850280`, `isPublished: true`)
- **Terms of Service:** `/pages/terms-of-service` (`gid://shopify/Page/166887883048`, `isPublished: true`)
- **Shipping Policy:** `/pages/shipping-policy` (`gid://shopify/Page/166887915816`, `isPublished: true`)
- **Return & Refund Policy:** `/pages/return-refund-policy` (`gid://shopify/Page/166887948584`, `isPublished: true`)
- **Contact Us:** `/pages/contact` (`gid://shopify/Page/166788301096`, `isPublished: true`)
- **Footer Dwell (`sections/footer-group.json`):** Đã gắn link cả 5 trang Policy (cột `Customer Care` + `Policies`) và 5 Collection (cột `Shop`), `shopify theme check` **0 errors**, đã push lên Dwell Draft `#192455835944` (`unpublished`). *(Lưu ý: Shopify MCP token hiện chưa có scope `read_legal_policies`/`write_legal_policies` hoặc `read_online_store_navigation` để ghi thẳng vào Settings > Policies / Navigation Menu, nên các trang đã được tạo chuẩn tại Online Store > Pages và gắn link trực tiếp trên Footer Dwell.)*

### TASK 3 — Automatic Discounts Mix & Match (BLOCKED BY SHOPIFY APP SCOPE)
- Khi kiểm tra `automaticDiscountNodes`, Shopify Admin API trả về `ACCESS_DENIED`: token MCP hiện tại chỉ có 10 scopes (`read/write_products`, `read/write_content`, `read/write_themes`, `read/write_files`, `read/write_metaobjects`) và **thiếu `read_discounts` + `write_discounts`** (đồng thời Task 5 cũng cần `read_publications` + `write_publications` để publish sản phẩm ra kênh Online Store).
- Do không được phép bypass quyền truy cập, Task 3 được ghi nhận **BLOCKED** để user cấp thêm scope cho Custom App hoặc tạo 2 Automatic Discounts trực tiếp trong Shopify Admin -> Discounts:
  - Tier 1: Amount off order/products — Minimum quantity **2** -> **15% off**, applies to all PawHaven products, **no combinations/stacking**.
  - Tier 2: Amount off order/products — Minimum quantity **3** -> **20% off**, applies to all PawHaven products, **no combinations/stacking** (higher tier applies automatically at 3+).

## Tiếp theo
- TASK 4: Clean media cho 7 sản phẩm còn lại (`pet-02`, `pet-03`, `pet-06`, `pet-09`, `pet-13`, `pet-16`, `pet-18`) + sửa copy `pet-13` (flannel paw-print blanket, bỏ "Leaf Shape").
- TASK 5: Dừng kiểm tra theo quy định nếu thiếu Automatic Discounts Active (hoặc sau khi user tạo xong 2 discounts & cấp scope `write_publications`).

## Đang kẹt gì
Không có.
