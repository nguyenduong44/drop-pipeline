# DROP — AGENTS.md

Bạn là agent làm việc trong folder DROP (Niche Store 10–15 SKUs).
Đường dẫn gốc (WSL): `/mnt/c/Users/nguye/Desktop/sup/STUDY/SaaS/DROP`
Mỗi store = 1 folder con.

## Trước khi làm

Đọc theo đúng thứ tự, không bỏ bước:
1. `AGENTS.md` (file này)
2. `RULES.md`
3. `WORKFLOW.md`
4. `<store>/store.json`
5. `<store>/STATUS.json`
6. `<store>/HANDOFF.md`

Thiếu 1 file thì DỪNG và hỏi user, không tự bịa.

## Phối hợp qua folder (Niche Store)

- `STATUS.json` là sự thật duy nhất về tiến độ; chỉ làm đúng `step` trong đó
  (`chosen_products[]`, `hero_products[]`, `mapping_approved`).
- Output phải là FILE trong đúng folder của step đó:
  - `01-research/`: `research.json`, `candidates.md`.
  - `02-content/`: `products/<product_id>.json`, `store-copy.json`, `marketing-brief.md`.
  - `03-theme/`: `draft-map.json`, `theme/`.
  - `04-ads/`: `angles.md`.
- Xong 1 step (hoặc xong `draft-map.json` khi `mapping_approved` đang `false`):
  ghi output, cập nhật `STATUS.json` thành `waiting_approval`,
  ghi vào `HANDOFF.md` (đã làm gì / tiếp theo / đang kẹt gì), rồi DỪNG.
- KHÔNG tự đổi `waiting_approval` thành `approved` hoặc tự bật `mapping_approved: true`.
  Chỉ user mới được duyệt.
- Không sửa output của step khác.
- Skill của step nào thì đọc `SKILL.md` trong `DROP/skills/` TRƯỚC khi làm.
- Bước 1 theo quy trình Niche Store 3 pha: dùng `tools/shopify-spy`,
  `Scrapling` (`ShopifySpider`), Google Trends và `tools/meta-ads-scraper`.
  KHÔNG dùng Firecrawl hay TrendTrack.

## Tạo store mới

- Chỉ copy từ `_templates/store-template/`, không copy từ store cũ.
- Lệnh: `cp -r _templates/store-template <ten-moi>`
- Sửa `<ten-moi>/store.json` và `STATUS.json`: đổi `<ten-store>` thành tên thật,
  điền `niche`, `shopify_domain`, `competitor_domains`, đặt `step` về `01-research`.
- Kiểm tra `ls <ten-moi>/` đủ `store.json`, `STATUS.json`, `HANDOFF.md`,
  4 folder `01-04` và `02-content/products/`. Thiếu thì DỪNG, không tự bịa.

## Bắt đầu session mới

Tóm tắt 5 dòng: store nào, đang ở step nào, lần trước làm tới đâu,
hôm nay làm gì, cần user duyệt gì. Rồi mới làm.
