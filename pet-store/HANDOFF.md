# HANDOFF — pet-store

## Đã làm
- **UI System đã khóa trong [BRAND.md](file:///mnt/c/Users/nguye/Desktop/sup/STUDY/SaaS/DROP/pet-store/03-theme/ui-reference/BRAND.md) (Source of Truth — không để UI skill nào ghi đè):**
  - Palette final: Deep Pine `#1F3A3D`, Terracotta `#D96B43` (chỉ dùng cho CTA / sale badge / sale price), Warm Cream `#FAF8F5`, White cards `#FFFFFF`, Text `#1B1F23`, Muted `#5C646B`, Border `#E6E2DC`, Success `#2E6F40`.
  - Fonts final: Headings `Plus Jakarta Sans` 600/700, Body `Inter` 400/500 (`15–16px`, sentence case).
  - Rules: spacing `8/16/24/32/48` px, card radius `12–16px`, button `12px`, badge pill `999px`, 1 light shadow, không gradient/neon/tím/hồng, tối đa 3 màu chính/trang, 1 primary CTA/màn hình, không popup, chỉ line SVG icon (không emoji), paw mark chỉ ở logo/empty state/trust row, chỉ ảnh chó thật (không cartoon, không nền họa tiết paw).
- **Pricing đã chốt & cập nhật (`price` + `compare_at_price`) trong 10 file `pet-store/02-content/products/*.json`** (giữ nguyên toàn bộ trường khác, đã validate đạt `_templates/product-content.schema.json`):
  - `pet-02`: `$54.99` / `$65.99` | `pet-03`: `$64.99` / `$77.99` | `pet-04` (Hero): `$22.99` / `$27.99` | `pet-05` (Hero): `$43.99` / `$52.99` | `pet-06`: `$17.99` / `$21.99`
  - `pet-09`: `$58.99` / `$70.99` | `pet-12` (Hero): `$22.99` / `$27.99` | `pet-13`: `$32.99` / `$39.99` | `pet-16`: `$25.99` / `$30.99` | `pet-18`: `$11.99` / `$14.99`
- **Reviews:** Hoãn lại (deferred) — để trống mục Reviews ở Bước 3, không tạo review giả.
- Giữ `pet-store/STATUS.json` ở `step: "03-theme"`, `status: "waiting_approval"`, `mapping_approved: false` (chưa build theme, chưa chạy mapping).

## Tiếp theo (Sẵn sàng cho Bước 3 — Mapping Draft DSers)
1. **Mapping Draft DSers:** Dùng Shopify MCP đọc 10 Draft trên `wrd31s-rx.myshopify.com`, lập `pet-store/03-theme/draft-map.json` và dừng chờ user xác nhận `mapping_approved: true`.
2. **Các trường optional Bước 3 cần bổ sung từ DSers/Shopify & `research.json`** (`price` và `compare_at_price` đã có sẵn):
   - `variants` (giữ nguyên variants + SKU DSers trên Shopify Draft)
   - `icon_with_text[]` (sold count thật nếu có, 30-day free return, tracked shipping, washable)
   - `collapsible_rows[]` (Features, Size & Fit, How to Use / Care)
   - `inventory_urgency` (`"Only N left at this price"` chỉ hiện khi tồn kho thật `< 20`)
   - `media_spec` (`1:1`, `1000x1000` min `500x500`, watermark `PawHaven` ở góc không che sản phẩm)
3. **Pull & Build Dwell Draft Theme:** Chỉ pull **Dwell draft theme** (KHÔNG pull Dawn), dựng Homepage & Product page theo `WORKFLOW.md` + `BRAND.md` (để trống mục Reviews), thêm Dwell bundle `"Complete the set"` + tạo tay Shopify automatic discount (mua 2 giảm 15%, mua 3+ giảm 20%), hoàn thiện 5 Policy theo `03-theme/policies.md` link ở Footer, chạy Theme Check, `shopify theme push --unpublished`.

## Đang kẹt / cần user
- Chờ user xác nhận bắt đầu Bước 3 mapping (`draft-map.json`).
