# HANDOFF — pet-store (PawHaven)

## Đã làm xong (Bước 3B + Clean Media 3 Hero Products — Gate 3 Ready)

1. **Cập nhật 10 Draft + 102 variants + 5 Collections trên `wrd31s-rx.myshopify.com` (giữ nguyên `DRAFT` & DSers SKU):**
   - Đã cập nhật `title`, `descriptionHtml`, SEO, `tags`, `vendor: "PawHaven"`, `productType`, và metafields (`pawhaven.faq_json`, `pawhaven.benefit_grid_json`, `pawhaven.bullets_json`) cho đủ 10 sản phẩm theo `02-content/products/<id>.json`.
   - Đã cập nhật giá `price` + `compareAtPrice` (USD) cho toàn bộ **102 variants** qua `productVariantsBulkUpdate` — giữ nguyên toàn bộ DSers SKU, options và trạng thái `DRAFT` (không tạo mới sản phẩm, không đổi sang `ACTIVE`).
   - Đã tạo và gán đủ **5 Collections**: `travel-and-car` (5), `beds-and-comfort` (3), `grooming-and-care` (1), `toys-and-play` (1), `best-sellers` (3 Hero: `pet-04`, `pet-05`, `pet-12`).

2. **Dựng Theme Dwell Draft (`#192455835944`, unpublished) theo `BRAND.md` + `store-copy.json`:**
   - Pull theme Dwell Draft về `pet-store/03-theme/theme/` (không đụng live theme `Horizon` `#192407699752`, không cài Dawn).
   - `validate.mjs` pass **11/11 file**, `shopify theme check --fail-level error` **0 errors**, `shopify theme push` thành công lên Dwell Draft `#192455835944` (`role: unpublished`, `issues: []`).

3. **Clean Media cho 3 Hero Products (`pet-04`, `pet-05`, `pet-12`) — giữ nguyên `DRAFT`, giữ nguyên DSers variants & SKU:**
   - Tất cả ảnh giữ lại đã chuẩn hóa `1:1` (`1000x1000` px) + gắn wordmark `PawHaven` mờ góc dưới-phải (`16px` margin, không che sản phẩm), không sinh ảnh AI, không bịa ảnh thay thế.

   ### Hero 1 — `pet-04` (`3-in-1 Bungee Dog Car Seat Belt with 360 Swivel Latch`, `DRAFT`, 2 variants)
   - **Trước khi lọc:** 9 ảnh DSers.
   - **Giữ & upload sạch (2 ảnh — `READY`, `1000x1000`):**
     1. `pawhaven-pet-04-01.jpg` (`gid://shopify/MediaImage/47187109609768`) — từ ảnh gốc `#08` (`1303x1456`, sản phẩm 2-pack nền trắng sạch) -> đặt làm **Image #1**.
     2. `pawhaven-pet-04-02.jpg` (`gid://shopify/MediaImage/47187109642536`) — từ ảnh gốc `#09` (`800x800`, sản phẩm 1-pack nền trắng sạch) -> **Image #2**.
   - **Đã xóa (7 ảnh bẩn):**
     - `#01` (`47185907810600`): trùng `#08` + có hình minh họa chó hoạt hình.
     - `#02` (`47185907843368`): collage 4 ô + text quảng cáo supplier.
     - `#03` (`47185907876136`): banner quảng cáo supplier `"360° ROTATION METAL BUCKLE"` + vòng tròn diagram.
     - `#04` (`47185907908904`): infographic collage 6 ô + banner `"SUITABLE FOR ALL CAR TYPES"`.
     - `#05` (`47185907941672`): chữ quảng cáo `"Antishock elastic bungee buffer"` + mũi tên vàng to.
     - `#06` (`47185907974440`): text quảng cáo `"MULTI-FUNCTION"` + ảnh ghép vòng tròn.
     - `#07` (`47185908007208`): text quảng cáo `"Multifunction: Used as a dog leash"` + hình tròn xanh ghép giả lên cổ chó.
   - **Thiếu ảnh (`< 3` ảnh sạch sau khi xóa — dừng cho `pet-04`, không tự chế ảnh):**
     - `[NEED PHOTO]` Hero shot chó thật ngồi trên ghế ô tô đang gắn dây an toàn bungee (không chữ/overlay).
     - `[NEED PHOTO]` Detail close-up móc xoay 360°, lưỡi khóa dây an toàn và phần thun bungee (không mũi tên/chữ).
     - `[NEED PHOTO]` Ảnh hướng dẫn cách gắn vòng tựa đầu vs. cắm khóa ghế ô tô sạch (không collage text).

   ### Hero 2 — `pet-05` (`Escape-Proof Breathable Mesh No-Pull Dog Harness`, `DRAFT`, 30 variants)
   - **Trước khi lọc:** 28 ảnh DSers.
   - **Giữ & upload sạch (1 ảnh — `READY`, `1000x1000`):**
     1. `pawhaven-pet-05-01.jpg` (`gid://shopify/MediaImage/47187109675304`) — từ ảnh gốc `#05` (`800x800`, ảnh sản phẩm đơn nền trắng sạch, không chữ Trung/banner) -> đặt làm **Image #1**.
   - **Đã xóa (27 ảnh bẩn):**
     - `#01`–`#04` (`47185908203816`–`47185908302120`): text quảng cáo supplier (`Angel wings`, `PET CHEST STRAP`, `Adjustable japanese buckle`) + collage ô nhỏ + vòng khoanh đỏ.
     - `#06`–`#28` (`47185908367656`–`47185909088552`): 23 ảnh đều dính chữ Trung Quốc (`天使翅膀立体造型`, poster `18年匠心打造`, tuyên bố chưa kiểm chứng `空气流通率提升80%`, `姜黄色`, `湖水蓝`, `红色+胸背`...); riêng `#23`, `#24`, `#25`, `#27` còn mờ/nhỏ `< 500px`.
   - **Thiếu ảnh (`< 3` ảnh sạch sau khi xóa — dừng cho `pet-05`, không tự chế ảnh):**
     - `[NEED PHOTO]` Hero shot chó thật đeo yếm đi dạo ngoài trời (không chữ Trung/banner).
     - `[NEED PHOTO]` Detail close-up lớp lưới 3D thoáng khí, vòng chữ D và khóa chốt an toàn.
     - `[NEED PHOTO]` Ảnh bảng size đo vòng ngực tiếng Anh khớp biến thể (`33–43cm` tới `81–107cm`) + ảnh từng màu (Yellow, Black, Light Blue) sạch không chữ Trung.

   ### Hero 3 — `pet-12` (`Self-Cooling Ice-Silk Dog and Cat Mat`, `DRAFT`, 36 variants)
   - **Trước khi lọc:** 23 ảnh DSers.
   - **Giữ & upload sạch (5 ảnh — `READY`, `1000x1000`, đạt ngưỡng 3–5 ảnh):**
     1. `pawhaven-pet-12-01.jpg` (`gid://shopify/MediaImage/47187109708072`) — từ ảnh gốc `#03` (`1000x1000`, ảnh thảm xanh trên sofa sạch không chữ) -> đặt làm **Image #1**. *(Lưu ý: chó trên thảm là thú bông prop — gợi ý nâng cấp sau bằng `[NEED PHOTO]` chó thật nằm trên thảm sofa.)*
     2. `pawhaven-pet-12-02.jpg` (`gid://shopify/MediaImage/47187109740840`) — từ ảnh gốc `#02` (`800x800`, bảng `SIZE DETAILS` S–2XL rõ ràng theo cm/in & kg/lb, không chữ Trung) -> **Image #2**.
     3. `pawhaven-pet-12-03.jpg` (`gid://shopify/MediaImage/47187109773608`) — từ ảnh gốc `#05` (`800x800`, mặt cắt 3 lớp vải ice-silk / cotton / lưới thoáng khí) -> **Image #3**.
     4. `pawhaven-pet-12-04.jpg` (`gid://shopify/MediaImage/47187109806376`) — từ ảnh gốc `#19` (`800x800`, sản phẩm màu Blue nền trắng sạch) -> **Image #4**.
     5. `pawhaven-pet-12-05.jpg` (`gid://shopify/MediaImage/47187109839144`) — từ ảnh gốc `#20` (`1000x1000`, sản phẩm màu Light Gray nền trắng sạch) -> **Image #5**.
   - **Đã xóa (18 ảnh bẩn/dư):**
     - `#01` (`47185904763176`): collage icon/mũi tên/viền đá lạnh supplier.
     - `#04` (`47185904861480`), `#06` (`47185904927016`), `#15`–`#17` (`47185905221928`–`47185905287464`): collage nhiều ô ghép.
     - `#07`–`#08`, `#11`–`#14` (`47185904959784`, `47185904992552`, `47185905090856`–`47185905189160`): banner tiếng Anh gãy/lỗi chính tả (`Breathabl`, `best q uality`) & tuyên bố sai (`causes pet diarrhea and cold`).
     - `#09` (`47185905025320`): trùng `#05` bị cắt lỗi viền trên.
     - `#10` (`47185905058088`): poster dính pinyin tiếng Trung (`FOUR DA YOU SHI...`).
     - `#18`, `#21`, `#22`, `#23` (`47185905320232`, `47185905418536`–`47185905484072`): ảnh màu dư ngoài top 5 sạch nhất (`#21` màu hồng lệch bảng màu `BRAND.md`).

## Preview Links (Gate 3)

- **Storefront Preview:** `https://wrd31s-rx.myshopify.com?preview_theme_id=192455835944`
- **Theme Editor:** `https://wrd31s-rx.myshopify.com/admin/themes/192455835944/editor`

## Việc user cần làm thủ công trong Shopify Admin trước khi Publish

1. **Bổ sung ảnh `[NEED PHOTO]` cho `pet-04` (cần thêm >= 1–3 ảnh) và `pet-05` (cần thêm >= 2–3 ảnh)** + tùy chọn nâng cấp ảnh Hero #1 của `pet-12` bằng ảnh chó thật.
2. **Tạo 5 Policies (English cho khách Mỹ) & gắn vào Footer:** dùng dàn ý trong `pet-store/03-theme/policies.md` (Privacy Policy, Terms of Service, Shipping Policy, 30-Day Return/Refund Policy, Contact page).
3. **Tạo Automatic Discount cho Mix & Match** (không dùng app trả phí): mua 2 giảm 15%, mua 3+ giảm 20%.
4. **Upload Hero banner (`3000x1400`)** cho Homepage + chuẩn hóa ảnh 7 sản phẩm non-hero còn lại khi sẵn sàng.
5. **Duyệt Gate 3:** User tự chuyển sản phẩm `Draft` -> `Active` và Publish theme Dwell khi đã duyệt preview.

## Đang kẹt gì

`pet-04` (còn 2 ảnh sạch) và `pet-05` (còn 1 ảnh sạch) cần user bổ sung ảnh thực tế theo danh sách `[NEED PHOTO]` ở trên. Đang dừng tại **Gate 3 (`waiting_approval`)**.
