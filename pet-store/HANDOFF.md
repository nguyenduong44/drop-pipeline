# HANDOFF — pet-store

## Đã làm
- Hoàn thành Bước 2 (`02-content`) cho **PawHaven** (`10 chosen_products`, gồm 3 Hero `pet-04`, `pet-05`, `pet-12`; `store-copy.json`, 10 file `02-content/products/<id>.json`, `marketing-brief.md`). 10 Draft đã được user push từ DSers sang `wrd31s-rx.myshopify.com`, theme đã đổi sang `dwell` trong `store.json`.
- Nâng cấp **PIPELINE** trước khi vào Bước 3 (chưa build theme, chưa sửa 10 file product JSON):
  1. **Media spec & Brand:** Thêm Luật 8 vào [RULES.md](file:///mnt/c/Users/nguye/Desktop/sup/STUDY/SaaS/DROP/RULES.md) (ảnh/video sản phẩm `1:1` `1000x1000` min `500x500` + watermark góc không che SP; hero banner `3000x1400`; urgency `"Only N left at this price"` chỉ hiện khi tồn kho thật `< 20`), thêm `media_spec` vào [_templates/product-content.schema.json](file:///mnt/c/Users/nguye/Desktop/sup/STUDY/SaaS/DROP/_templates/product-content.schema.json), tạo [BRAND.md](file:///mnt/c/Users/nguye/Desktop/sup/STUDY/SaaS/DROP/pet-store/03-theme/ui-reference/BRAND.md).
  2. **Layout Dwell:** Cập nhật [WORKFLOW.md](file:///mnt/c/Users/nguye/Desktop/sup/STUDY/SaaS/DROP/WORKFLOW.md) Bước 3 và [prompts/prompts.md](file:///mnt/c/Users/nguye/Desktop/sup/STUDY/SaaS/DROP/prompts/prompts.md) Bước 3 theo đúng thứ tự section chuẩn của Dwell cho Homepage và Product page (chỉ pull Dwell draft theme, không pull Dawn).
  3. **Product Information schema:** Mở rộng [_templates/product-content.schema.json](file:///mnt/c/Users/nguye/Desktop/sup/STUDY/SaaS/DROP/_templates/product-content.schema.json) với các trường optional (`price`, `compare_at_price`, `variants`, `icon_with_text[]`, `collapsible_rows[]`, `inventory_urgency`, `media_spec`), giữ nguyên các trường `required`.
  4. **Policies:** Thêm checklist 5 trang Policy tiếng Anh cho khách US vào `WORKFLOW.md` Bước 3 (link đầy đủ ở Footer) và tạo outline [policies.md](file:///mnt/c/Users/nguye/Desktop/sup/STUDY/SaaS/DROP/pet-store/03-theme/policies.md).
  5. **Bundles (không app trả phí):** Chốt dùng section Dwell `"Complete the set"` (checkbox add-to-cart cùng lúc) + Shopify automatic discount tạo tay trong Shopify Admin theo tier `store-copy.json` (mua 2 giảm 15%, mua 3+ giảm 20%).
- Đặt `pet-store/STATUS.json` về `waiting_approval` và DỪNG (chưa chạy Bước 3 build).

## Tiếp theo (Bước 3 cần làm sau khi user duyệt)
1. **Mapping Draft DSers:** Dùng Shopify MCP đọc 10 Draft trên `wrd31s-rx.myshopify.com`, tạo `pet-store/03-theme/draft-map.json` và dừng chờ `mapping_approved: true`.
2. **Các trường optional Bước 3 cần bổ sung cho 10 sản phẩm từ `01-research/research.json` & DSers variants (hiện chưa có trong 10 file `02-content/products/*.json`):**
   - `price` (từ `research.json` `competitor_price` hoặc giá chốt của user)
   - `compare_at_price` (giá gạch neo hợp lý)
   - `variants` (khớp nguyên trạng variants + SKU từ DSers Draft trên Shopify)
   - `icon_with_text[]` (`sold count` nếu có nguồn thật, `30-day free return`, `tracked shipping`, `washable`)
   - `collapsible_rows[]` (`Features`, `Size & Fit`, `How to Use / Care`)
   - `inventory_urgency` (`enabled: true`, `max_inventory_threshold: 20`, chỉ hiện `"Only N left at this price"` khi tồn kho thật `< 20`)
   - `media_spec` (`1:1`, `1000x1000` min `500x500`, watermark `PawHaven` ở góc không che sản phẩm)
3. **Pull & Build Dwell Draft Theme:** Chỉ chạy `shopify theme pull` từ **Dwell draft theme** (KHÔNG pull Dawn), dựng đủ layout Homepage & Product page chuẩn Dwell, thêm section `"Complete the set"`, chạy Theme Check, `shopify theme push --unpublished` (KHÔNG tự publish).
4. **Shopify Admin (thủ công trước Publish):** Tạo 5 trang Policy theo `03-theme/policies.md` (điền thông tin thật thay `[PLACEHOLDER]`) + gắn link Footer; tạo Shopify automatic discount cho Mix & Match (mua 2 giảm 15%, mua 3+ giảm 20%).

## Đang kẹt / cần user
- Chờ user duyệt bản nâng cấp pipeline và xác nhận bắt đầu Bước 3 (lập `draft-map.json`).
