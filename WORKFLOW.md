# DROP — WORKFLOW.md (4 bước + gate, Niche Store 10–15 SKUs)

User nhắn `ok, qua bước tiếp` thì đọc lại `STATUS.json`.

## Bước 1 — Research (`01-research`)

- **Input:** `store.json` (có `niche` và danh sách `competitor_domains`).
  Cấm dùng Firecrawl và TrendTrack.
- **Pha 1A (Proven Winners):** Cào Best-sellers từ 3–5 store Shopify đối thủ
  bằng `tools/shopify-spy` / `Scrapling ShopifySpider`
  (`/collections/all?sort_by=best-selling` và `/products.json`).
- **Pha 1B (Emerging Winners & Google Trends):** Lọc sản phẩm mới đăng
  `<= 180` ngày nhưng lọt Top 30–50 best-seller + kiểm tra nhu cầu Google Trends
  (tham chiếu thêm `tools/meta-ads-scraper` cho ứng viên Hero nếu cần).
- **Pha 1C (Xác minh AliExpress):** Lấy giá nhập, sold, rating, seller,
  cân nặng, link từ AliExpress; tính `markup_x = giá Shopify / giá AliExpress`
  (`>= 4.0` cho 2–3 Hero Products, `>= 3.0` cho catalog/upsell; thiếu nguồn ghi `null`).
- **Output:** `01-research/research.json` (mảng 15–25 ứng viên đạt chuẩn,
  đúng `_templates/research.schema.json`) + `01-research/candidates.md` (bảng so sánh).
- **GATE 1:** Dừng (`waiting_approval`). User mở Dashboard (hoặc sửa `STATUS.json`)
  để chọn **10–15 `chosen_products`** và đánh dấu **2–3 `hero_products`**,
  rồi chuyển `status` sang `approved`.

## Bước 2 — Content (`02-content`)

- **Skill:** Đọc 3 skill `cro`, `copywriting`, `copy-editing` trong
  `skills/marketing/` trước khi viết.
- **Input:** `chosen_products` + `hero_products` trong `STATUS.json` và
  `01-research/research.json`.
- **Output:**
  1. 1 file riêng cho từng sản phẩm được chọn: `02-content/products/<product_id>.json`
     (đúng `_templates/product-content.schema.json`: title `<70` ký tự, 4–5 bullets,
     mô tả HTML, SEO title `<=60` / description `<=160`, tags, 5–6 FAQ).
  2. 1 file cấp cửa hàng: `02-content/store-copy.json` (đúng `_templates/store-copy.schema.json`:
     tên brand, 2–4 collections, cấu hình Mix & Match bundle VD: mua 2 giảm 15% /
     mua 3 giảm 20%, nội dung trang chủ).
  3. 1 file tổng hợp `02-content/marketing-brief.md` dạng bảng để duyệt nhanh
     cả 10–15 sản phẩm.
  Bước 3 chỉ được đọc các file JSON này, cấm tự diễn giải lại.
- **GATE 2:** Dừng (`waiting_approval`) chờ user duyệt trên Dashboard.

## Bước 3 — Build store (`03-theme`)

- **Skill:** Đọc `skills/shopify/SKILL.md` trước khi làm; dùng Shopify MCP + Shopify CLI.
- **Thứ tự:**
  1. Kiểm tra DSers đã push đủ Draft lên Shopify chưa; thiếu thì DỪNG.
  2. Dùng Shopify MCP lấy danh sách tất cả Draft, tự động khớp với
     `chosen_products` và ghi ra `03-theme/draft-map.json` (đúng `_templates/draft-map.schema.json`).
     Nếu `mapping_approved` chưa là `true` trong `STATUS.json`, cập nhật
     `waiting_approval` và DỪNG chờ user xác nhận mapping.
  3. Khi mapping đã duyệt (`mapping_approved: true`): chạy vòng lặp update từng Draft
     theo `02-content/products/<product_id>.json`, gán vào đúng Collection,
     giữ nguyên variants + SKU DSers và giữ trạng thái `DRAFT`.
  4. Chạy `shopify theme pull` về `03-theme/theme/`, áp `02-content/store-copy.json`
     (trang chủ + khối Mix & Match bundle + template sản phẩm chuẩn mobile),
     chạy Theme Check, push `shopify theme push --unpublished`. KHÔNG tự publish.
- **GATE 3:** Dừng (`waiting_approval`) chờ user xem preview desktop/mobile
  và tự bấm Publish.

## Bước 4 — Ads (`04-ads`, soạn nháp, không chạy)

- **Input:** `hero_products` trong `STATUS.json`, `01-research/research.json`,
  `02-content/products/<product_id>.json`, `02-content/store-copy.json`.
- **Output:** `04-ads/angles.md` tập trung cho **2–3 `hero_products`**
  (góc ads, tệp gợi ý, ngân sách test, chiến lược upsell các sản phẩm còn lại).
- Camp chỉ để nháp `PAUSED`. User tự bấm chạy trên Meta / TikTok.

## Trạng thái trong STATUS.json

`todo` -> `doing` -> `waiting_approval` -> `approved` -> `done`
Chỉ user đổi `waiting_approval` thành `approved` (và xác nhận `mapping_approved: true` ở Bước 3).
