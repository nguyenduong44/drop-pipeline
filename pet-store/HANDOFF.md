# HANDOFF — pet-store

## Đã làm
- **Hoàn thành Bước 3A (Mapping Draft DSers):**
  - Xác nhận Shopify MCP kết nối đúng store **`wrd31s-rx.myshopify.com`** (`My Store 2`) và đã có đủ **10/10 Draft** từ DSers (giữ nguyên `DRAFT`, chưa sửa sản phẩm hay variants/SKU).
  - Khớp 1-1 toàn bộ 10 `chosen_products` vào [pet-store/03-theme/draft-map.json](file:///mnt/c/Users/nguye/Desktop/sup/STUDY/SaaS/DROP/pet-store/03-theme/draft-map.json) (đúng schema `_templates/draft-map.schema.json`): **9/10 `high`**, **1/10 `medium`** (`pet-13` Draft DSers hiện là *2PCS Soft Fluffy Flannel Dog Blanket Paw Print* thay vì hình chiếc lá — cần user xem lại ở Bước 3B nếu muốn chỉnh copy cho khớp SKU thật).
  - Giữ [pet-store/STATUS.json](file:///mnt/c/Users/nguye/Desktop/sup/STUDY/SaaS/DROP/pet-store/STATUS.json) ở `step: "03-theme"`, `status: "waiting_approval"`, `mapping_approved: false` và DỪNG chờ user xác nhận mapping.

## Tiếp theo (Sau khi user xác nhận `mapping_approved: true`)
1. **Bước 3B — Update 10 Draft & Pull Dwell Theme:**
   - Lặp update 10 Draft theo `pet-store/02-content/products/<product_id>.json` (giữ nguyên variants + SKU DSers, giữ `DRAFT`), gán vào 4 Collection (`Travel & Car`, `Beds & Comfort`, `Grooming & Care`, `Toys & Play`), bổ sung media `1:1` `1000x1000` (watermark góc `PawHaven`).
   - Pull **Dwell draft theme** (KHÔNG pull Dawn) về `pet-store/03-theme/theme/`, áp `BRAND.md` + `store-copy.json`, dựng layout chuẩn Dwell (để trống mục Reviews), thêm bundle `"Complete the set"`, chạy Theme Check, `shopify theme push --unpublished`.

## Đang kẹt / cần user
- **Chờ user duyệt Mapping:** Mở Dashboard (`http://localhost:3333`) Tab **Gate 3 — Mapping & Theme**, kiểm tra 10 dòng đối chiếu trong `draft-map.json` rồi bấm **Xác nhận Mapping** (bật `mapping_approved: true`).
- **Lưu ý quan trọng trước Bước 3B:**
  1. Giá trên 10 Draft DSers hiện hiển thị dạng số lớn (`58112`–`523008`, có vẻ là **VND**) — bạn kiểm tra lại **Store currency** trong Shopify Admin (`Settings > General`) đã chuyển sang **USD** chưa trước khi Bước 3B cập nhật giá USD (`$11.99`–`$64.99`).
  2. `pet-13` (`confidence: medium`): Draft DSers là chăn flannel in dấu chân 2 chiếc (không phải hình chiếc lá) — bạn xác nhận giữ SKU này (bước 3B sẽ điều chỉnh copy khớp chăn flannel 2 chiếc) hay đổi Draft khác từ DSers.
