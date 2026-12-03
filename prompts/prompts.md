# BƯỚC 1 — RESEARCH NICHE STORE (15–25 ỨNG VIÊN)

Đọc AGENTS.md, RULES.md, WORKFLOW.md rồi làm Bước 1 cho store `<ten-store>`. Input lấy từ `<ten-store>/store.json` (`niche`, `competitor_domains`, `target_product_count`). Cấm dùng Firecrawl và TrendTrack. Chạy đủ 3 pha:
- 1A: Dùng `tools/shopify-spy` + `Scrapling` (`ShopifySpider`) cào `/collections/all?sort_by=best-selling` và `/products.json` từ 3–5 store đối thủ.
- 1B: Lọc Emerging Winners (mới đăng <= 180 ngày trong Top 30–50 best-seller) + kiểm tra nhu cầu Google Trends (tham chiếu thêm `tools/meta-ads-scraper` cho ứng viên Hero).
- 1C: Xác minh giá, sold, rating, seller, cân nặng, link trên AliExpress bằng `Scrapling`; giữ `markup_x >= 4.0` cho 2–3 Hero Products và `>= 3.0` cho catalog/upsell (thiếu nguồn ghi `null`).
Ghi ra `<ten-store>/01-research/research.json` (15–25 sản phẩm đúng `_templates/research.schema.json`) và `<ten-store>/01-research/candidates.md`. Cập nhật `STATUS.json` thành `waiting_approval` và `HANDOFF.md`, dừng ở Gate 1 chờ tôi chọn 10–15 `chosen_products` và 2–3 `hero_products`.

# BƯỚC 2 — TẠO CONTENT NICHE STORE

Đọc AGENTS.md, RULES.md, WORKFLOW.md rồi làm Bước 2 cho store `<ten-store>`. Đọc 3 skill `cro`, `copywriting`, `copy-editing` trong `skills/marketing/` trước khi viết. Input là `chosen_products`, `hero_products` trong `<ten-store>/STATUS.json` và `<ten-store>/01-research/research.json`. Ghi ra:
- `<ten-store>/02-content/products/<product_id>.json` cho từng sản phẩm được chọn (đúng `_templates/product-content.schema.json`).
- `<ten-store>/02-content/store-copy.json` (tên brand, 2–4 collections, cấu hình Mix & Match bundle, nội dung trang chủ, đúng `_templates/store-copy.schema.json`).
- `<ten-store>/02-content/marketing-brief.md` dạng bảng tổng hợp để duyệt nhanh cả 10–15 sản phẩm.
Cập nhật `STATUS.json` thành `waiting_approval` và `HANDOFF.md`, dừng ở Gate 2 chờ tôi duyệt.

# BƯỚC 3 — BUILD STORE & MAPPING DRAFT DSERS (DWELL THEME)

Đọc AGENTS.md, RULES.md, WORKFLOW.md, `skills/shopify/SKILL.md`, `<ten-store>/03-theme/ui-reference/BRAND.md` và `<ten-store>/03-theme/policies.md` rồi làm Bước 3 cho store `<ten-store>`.
1) Kiểm tra DSers đã push đủ Draft lên Shopify chưa; thiếu thì DỪNG. Dùng Shopify MCP lấy danh sách Draft, tự khớp với `chosen_products` và ghi ra `<ten-store>/03-theme/draft-map.json` (đúng `_templates/draft-map.schema.json`). Nếu `mapping_approved` chưa là `true`, cập nhật `waiting_approval` và DỪNG chờ tôi xác nhận mapping.
2) Khi `mapping_approved: true`: lặp update từng Draft theo `<ten-store>/02-content/products/<product_id>.json` (bổ sung `price`, `compare_at_price`, `variants`, `icon_with_text[]`, `collapsible_rows[]`, `inventory_urgency` từ `research.json`/DSers; chỉ hiện `"Only N left at this price"` khi tồn kho thật `< 20`), chuẩn hóa media `1:1` `1000x1000` (min `500x500`, watermark brand ở góc không che SP), gán đúng Collection, giữ nguyên variants + SKU DSers và giữ `DRAFT`.
3) Chỉ chạy `shopify theme pull` từ **Dwell draft theme** (KHÔNG pull/cài Dawn) về `<ten-store>/03-theme/theme/`. Áp `store-copy.json` và `BRAND.md` bằng **Dwell standard sections** (không cài app trả phí):
   - Homepage: Announcement bar (Mix & Match) > Hero banner (`3000x1400`) > Icon-with-text trust row > 3 Hero products > Multirow (4 collections) > Multicolumn Why Brand > Mix & Match bundle section (`"Complete the set"`, checkbox add-to-cart cùng lúc) > Reviews > FAQ collapsible > Footer.
   - Product page: 1:1 carousel thumbnail gallery > Product information block > Multirow from `description_html` > Multicolumn benefit grid > FAQ collapsible > Reviews > Mix & Match / Related products.
   - Bundle: kết hợp Dwell bundle section + hướng dẫn tạo tay Shopify automatic discount (mua 2 giảm 15%, mua 3+ giảm 20%).
   - Policies (tiếng Anh cho khách US): kiểm tra checklist 5 trang (Privacy Policy, Terms of Service, Shipping Policy, 30-day Return/Refund Policy, Contact) gắn link ở Footer theo `policies.md`.
4) Chạy Theme Check và `shopify theme push --unpublished` lên Dwell draft theme. Không publish, không Active sản phẩm. Dừng ở Gate 3 chờ tôi duyệt preview.

# BƯỚC 4 — SOẠN ADS CHO HERO PRODUCTS (KHÔNG CHẠY TIỀN)

Đọc AGENTS.md, RULES.md, WORKFLOW.md rồi làm Bước 4 cho store `<ten-store>`. Dùng `hero_products` trong `<ten-store>/STATUS.json`, `<ten-store>/01-research/research.json`, `<ten-store>/02-content/products/<product_id>.json` và `store-copy.json` (kèm dữ liệu từ `tools/meta-ads-scraper` nếu có). Ghi ra `<ten-store>/04-ads/angles.md` tập trung cho 2–3 Hero Products (góc ads, tệp gợi ý, ngân sách test, chiến lược upsell các sản phẩm còn lại). Tuyệt đối không tạo/bật camp tiêu tiền, chỉ để nháp PAUSED. Cập nhật `STATUS.json` thành `waiting_approval` và `HANDOFF.md`, dừng chờ tôi duyệt.
