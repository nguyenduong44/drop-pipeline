# TRENDS — WORKFLOW.md (Bước 0, workflow riêng)

Workflow này chỉ làm Trend Scan theo chiến lược Native Ads, không làm store.
Đọc file này trước, không đọc WORKFLOW.md chính.

## Input
- 8 ngách: Home & Garden, Beauty, Pet, Fitness,
  Car Accessories, Kitchen, Baby, Outdoor & Travel.
- Ngày quét: ghi trong tên folder, ví dụ `trends/2026-11-25/`.

## Tool (không dùng Firecrawl hay TrendTrack)
- `tools/meta-ads-scraper` + `Scrapling` (quét Native Ads trên Meta + TikTok).
- `tools/shopify-spy` + `Scrapling ShopifySpider` (tìm store Shopify đằng sau ads).
- `Scrapling` (xác minh giá, sold, rating, seller, cân nặng, link trên AliExpress).

## Tiêu chí winning product (Native Ads)
- **A) Native Ads:** trạng thái `Active`, chạy `≥30 ngày` (`ad_days >= 30`),
  ad copy `>1500 ký tự` (`ad_copy_length > 1500`), kiểu kể chuyện/đánh nỗi đau.
- **B) Store Shopify:** xác định được store Shopify đang chạy ads và giá bán thực tế.
- **C) Xác minh AliExpress:** có giá nhập, sold, rating, seller, cân nặng, link;
  tính `markup_x = giá Shopify / giá AliExpress`, chỉ giữ `markup_x ≥ 4x`.
  Nếu `aliexpress_price` là `null` thì `markup_x` cũng `null` và loại sản phẩm.
- Nhỏ nhẹ (ưu tiên `<300g`), ship được, không hàng cấm, không dính brand.
- Giải quyết `mass_desire` (nỗi đau cấp thiết / nhu cầu phổ quát).
- Không phải hàng mùa quá ngắn; nếu có tính mùa vụ thì ghi rõ.

## Output
- `trends/<ngay>/trend-report.md`, mỗi ngách top 2 sản phẩm đạt chuẩn.
- Mỗi sản phẩm bắt buộc có: `ad_copy_length`, `ad_days`, `markup_x`,
  `mass_desire`, giá nhập / sold AliExpress, giá bán Shopify,
  link AliExpress và link store Shopify (kèm link nguồn ads).
- Xếp hạng ngách theo độ mạnh của bằng chứng, không bịa số, thiếu nguồn ghi `null`.

## Gate
- Xong thì cập nhật `trends/STATUS.json` thành `waiting_approval`,
  rồi DỪNG. User chọn 1 ngách rồi mới sang workflow chính.
