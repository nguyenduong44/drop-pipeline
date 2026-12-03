# HANDOFF — pet-store (PawHaven)

## Tổng kết thực thi 5 Tasks (`wrd31s-rx.myshopify.com`, Dwell Draft `#192455835944`)

> **Trạng thái dừng:** Đã hoàn thành **TASK 1**, **TASK 2**, **TASK 4**. **TASK 3** bị chặn bởi thiếu quyền API Shopify (`write_discounts` / `read_discounts`), đồng thời **TASK 5** cũng cần `write_publications` để publish sản phẩm ra kênh Online Store. Theo đúng quy định *"If any check fails, STOP before this task and report the failure in HANDOFF.md"*, đã **DỪNG trước TASK 5** — toàn bộ 10 sản phẩm vẫn giữ `DRAFT` (giữ nguyên 102 DSers variants + SKU), theme Dwell `#192455835944` vẫn `unpublished`, `STATUS.json` giữ nguyên `03-theme` / `waiting_approval`, chưa sang Bước 4 (`04-ads`).

---

### TASK 1 — Lifestyle Photos (Real Dogs) cho 3 Hero + Homepage Hero Banner (DONE — commit `0a4d8d2`)
- **`pet-04` (`DRAFT`, 2 variants) — 4 ảnh sạch `READY` (`1000x1000`):** `#1` Beagle ghế sau (Headrest loop khóa nút đỏ), `#2` Australian Shepherd ghế SUV (Seat buckle cắm ổ khóa), `#3` studio 2-pack, `#4` studio 1-pack. *(Đã loại 2 bản nháp sai cấu trúc dây khi kiểm tra trực quan.)*
- **`pet-05` (`DRAFT`, 30 variants) — 4 ảnh sạch `READY` (`1000x1000`):** `#1` Corgi ngoài trời bản Yellow, `#2` Maltipoo bản Light Blue, `#3` French Bulldog bản Black (khớp đúng lưới/khóa/cánh, không tem `DINGKE`), `#4` studio nền trắng.
- **`pet-12` (`DRAFT`, 36 variants) — 5 ảnh sạch `READY` (`1000x1000`):** `#1` Golden Retriever thật nằm thảm Blue trên sofa (thay hoàn toàn ảnh chó bông prop cũ), `#2` Beagle thật nằm thảm Light Gray trên sofa, `#3` Size Guide S–2XL, `#4` mặt cắt 3 lớp vải, `#5` studio Blue.
- **Homepage Hero Banner:** Đã tạo, crop chuẩn **`3000x1400`** (không chữ, không cartoon), upload lên Shopify Files (`gid://shopify/MediaImage/47187235537192`, `shopify://shop_images/pawhaven-hero-banner-3000x1400.jpg`), gắn vào `templates/index.json` (`hero_G7CAX9.image_1`) và push lên Dwell Draft `#192455835944`.

### TASK 2 — 5 Trang Policy (US English) & Gắn vào Footer Dwell Draft (DONE — commit `ec387df`)
Đã tạo/cập nhật và publish đủ 5 trang bằng thông tin thật (`PawHaven`, `wrd31s-rx.myshopify.com`, `nguyenduong1477@gmail.com`, xử lý `1–3` ngày, US tracked `7–12` ngày, hoàn tiền `5–10` ngày, phản hồi `24–48` giờ làm việc, địa chỉ `"Contact us by email"` — không bịa địa chỉ/số điện thoại):
- `/pages/privacy-policy` (`gid://shopify/Page/166887850280`)
- `/pages/terms-of-service` (`gid://shopify/Page/166887883048`)
- `/pages/shipping-policy` (`gid://shopify/Page/166887915816`)
- `/pages/return-refund-policy` (`gid://shopify/Page/166887948584`)
- `/pages/contact` (`gid://shopify/Page/166788301096`)
- Đã gắn cả 5 trang Policy + 5 Collection vào Footer Dwell (`sections/footer-group.json`), `shopify theme check --fail-level error` **0 errors**, đã push lên Dwell Draft `#192455835944` (`unpublished`).

### TASK 3 — Automatic Discounts Mix & Match (BLOCKED — thiếu Shopify App Scope)
- **Lỗi thực tế từ Shopify Admin GraphQL:** `Access denied for automaticDiscountNodes field. Required access: Apps must have 'read_discounts' access scope.`
- **Scopes hiện tại của MCP App (10 scopes):** `read/write_products`, `read/write_content`, `read/write_themes`, `read/write_files`, `read/write_metaobjects`.
- **Scopes đang thiếu:** `read_discounts`, `write_discounts` (cho Task 3) và `read_publications`, `write_publications` (cho Task 5 publish sản phẩm ra Online Store).

### TASK 4 — Clean Media 7 Sản Phẩm Còn Lại + Fix Copy `pet-13` (DONE)
Đã xóa toàn bộ **144 ảnh gốc bẩn** (logo đối thủ `KEMORELA®` / `Stead`, spam AliExpress toilet-paper grid `#07` trên `pet-16`, ảnh trắng `233x347`, banner lỗi chính tả `"PLEACE... bewet"`, `"Food grade safesilicone"`, `"Warm rice"`, nhãn đỏ `"2Pcs S+L"`, màu hồng/tím lệch `BRAND.md`) và upload **30 ảnh sạch `1000x1000` (`READY`)** gắn wordmark `PawHaven` góc dưới-phải (`16px` margin), giữ nguyên `DRAFT` + DSers variants/SKU:
1. **`pet-02` (`DRAFT`, 2 variants) — 5 ảnh sạch (`1000x1000`, đã crop sạch logo `KEMORELA®`):** `#1` Golden Retriever trên thảm xe xám (`#07`), `#2` 2 cún trên thảm be (`#02`), `#3` Bernese trên thảm xám (`#03`), `#4` thảm xám trên ghế (`#09`), `#5` thảm be trên ghế (`#10`). *(Đã xóa 12 ảnh gốc.)*
2. **`pet-03` (`DRAFT`, 4 variants) — 1 ảnh sạch (`1000x1000`) + `[NEED PHOTO]`:** `#1` ghế booster xám nền trắng sạch (`#05`). *(Đã xóa 23 ảnh gốc chứa banner `SMALL PETS`, `EXCLUSIVE SEATS`, nhãn Chinglish `Warm rice` / `Temperament Grey`.)*
   - **`[NEED PHOTO]` cho `pet-03`:** cần thêm 2–4 ảnh sạch (chó nhỏ thật ngồi trong ghế bệ tỳ tay xe hơi, ảnh lắp trong xe không chữ, ảnh các màu sạch không nhãn).
3. **`pet-06` (`DRAFT`, 5 variants) — 5 ảnh sạch (`1000x1000`):** `#1` ảnh ngoài trời bộ bát gập & hạt (`#05`), `#2` Sage Green (`#16`), `#3` Slate Blue (`#17`), `#4` Warm Cream (`#20`), `#5` kích thước `130mm x 55mm` (`#06`). *(Đã xóa 20 ảnh gốc gồm màu hồng/tím và banner lỗi chữ.)*
4. **`pet-09` (`DRAFT`, 8 variants) — 5 ảnh sạch (`1000x1000`):** `#1` chó nhỏ trên tấm phủ xám đậm (`#08`), `#2` tấm phủ 2 mặt trên sofa trắng (`#18`), `#3` cận cảnh giọt nước chống thấm (`#09`), `#4` tấm phủ xám nhạt/kem trên giường (`#17`), `#5` thú cưng trên tấm phủ xám ấm (`#07`). *(Đã xóa 18 ảnh gốc.)*
5. **`pet-13` (`DRAFT`, 6 variants) — 5 ảnh sạch (`1000x1000`) + ĐÃ SỬA COPY:**
   - Đã sửa hoàn toàn [pet-13.json](file:///mnt/c/Users/nguye/Desktop/sup/STUDY/SaaS/DROP/pet-store/02-content/products/pet-13.json) và Shopify Draft (`gid://shopify/Product/15531631313192`): đổi sang **`2-Pack Soft Flannel Paw-Print Dog Blanket Set`**, xóa sạch mọi nội dung `"Leaf Shape"` ở title, bullets, description, SEO, tags, FAQ, metafields.
   - 5 ảnh sạch: `#1` chó trắng + mèo con quấn chăn trên sofa (`#05`), `#2` cún ngủ dưới chăn (`#19`), `#3` cận cảnh chăn gấp nền trắng (`#20`), `#4` cặp 2 chăn cuộn (`#13`), `#5` Size Chart S/M/L khớp đúng 6 variants (`#21`). *(Đã xóa 27 ảnh gốc.)*
6. **`pet-16` (`DRAFT`, 3 variants) — 4 ảnh sạch (`1000x1000`):** `#1` đổ sữa tắm vào bàn chải silicone (`#09`), `#2` Mint Teal (`#15`), `#3` Warm Yellow (`#16`), `#4` kích thước `3.1" x 3.1" x 2.2"` (`#14`). *(Đã xóa 21 ảnh gốc gồm spam AliExpress `#07`, ảnh trắng `#08`, màu hồng.)*
7. **`pet-18` (`DRAFT`, 6 variants) — 5 ảnh sạch (`1000x1000`):** `#1` bộ 3 vịt nhồi bông Teal/Brown/Gray (`#05`), `#2` tay bóp vịt bông (`#02`), `#3` kích thước `32cm x 23cm` (`#04`), `#4` vịt Teal (`#20`), `#5` vịt Brown (`#19`). *(Đã xóa 23 ảnh gốc gồm thú heo hồng/voi sọc không khớp & banner chữ.)*

---

### TASK 5 — Pre-Flight Verification & Lý Do Dừng (STOPPED BEFORE PUBLISH)

| Hạng mục kiểm tra | Trạng thái | Chi tiết xác minh |
|---|---|---|
| Giá USD (`price` + `compare_at_price`) 10/10 SP | **PASS** | Khớp 100% bảng giá khóa, giữ nguyên 102 DSers variants & SKU |
| Vendor `PawHaven` 10/10 SP | **PASS** | 10/10 = `PawHaven` |
| Media `1:1` `1000x1000` + wordmark + `pet-13` copy | **PASS** | 9/10 SP có 4–5 ảnh `READY`; `pet-03` có 1 ảnh + `[NEED PHOTO]` |
| 5 Policies tạo & gắn Footer Dwell | **PASS** | 5/5 trang published + gắn trong Footer Dwell Draft |
| Hero banner `3000x1400` upload & gắn Homepage | **PASS** | `READY` (`3000x1400`) gắn vào `templates/index.json` |
| `shopify theme check --fail-level error` | **PASS** | **0 errors** |
| **2 Automatic Discounts Active (Task 3)** | **FAIL (BLOCKED)** | Thiếu scope `read_discounts` & `write_discounts` trên Shopify MCP App |
| **Publish 10 SP ra kênh Online Store (Task 5)** | **FAIL (BLOCKED)** | Thiếu scope `read_publications` & `write_publications` trên Shopify MCP App |

## Việc user cần làm để mở khóa Task 3 + Task 5
- **Cách 1 (tự động hoàn toàn qua agent):** Vào **Shopify Admin -> Settings -> Apps and sales channels -> Develop apps -> (app MCP đang dùng) -> Configuration -> Admin API integration**, tích thêm 4 scopes:
  - `read_discounts`, `write_discounts`
  - `read_publications`, `write_publications`
  *(Tùy chọn thêm `read_legal_policies`, `write_legal_policies`, `read_online_store_navigation`, `write_online_store_navigation` nếu muốn đồng bộ thêm Settings > Policies & Navigation Menu.)*
  Sau đó bấm **Save**, cài lại/cập nhật token nếu cần, rồi nhắn lại để agent chạy nốt **Task 3 + Task 5**.
- **Cách 2 (làm tay trong Shopify Admin):** Tạo tay 2 Automatic Discounts (`Buy 2 -> 15% off`, `Buy 3+ -> 20% off`, không stack), bật `Active` + chọn kênh `Online Store` cho 10 sản phẩm và bấm **Publish** trên Dwell Draft `#192455835944` (vẫn giữ mật khẩu store tới khi sẵn sàng mở công khai).

## Preview Links (Dwell Draft `#192455835944` — Unpublished)
- **Storefront Preview:** `https://wrd31s-rx.myshopify.com?preview_theme_id=192455835944`
- **Theme Editor:** `https://wrd31s-rx.myshopify.com/admin/themes/192455835944/editor`
