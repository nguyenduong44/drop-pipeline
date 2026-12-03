# DROP — RULES.md (luật cứng)

1. **Secret:** Không ghi token Shopify (`shpat_...`), Client ID/Secret
   vào file nào trong DROP/. Secret để trong `~/.secrets`, config MCP
   để ở AGY. `.env` phải nằm trong `.gitignore`.

2. **DSers là chủ (Niche Store 10–15 SKUs):** User sẽ push 10–15 Draft
   từ DSers sang Shopify TRƯỚC. Agent CẤM tạo sản phẩm mới; phải tạo
   file `03-theme/draft-map.json` để map từng `product_id` với
   `shopify_product_gid`, chờ user xác nhận mapping (`mapping_approved: true`
   trong `STATUS.json`) rồi mới update từng Draft (giữ nguyên variants + SKU).

3. **Không tự Active / Publish:** Giữ Draft để user kiểm tra.
   Theme chỉ push `--unpublished`, chạy Theme Check trước.
   Không tự publish theme, không tự Active sản phẩm.

4. **Không đụng tiền:** Không tạo / bật camp ads.
   Bước 4 chỉ soạn angles + camp nháp PAUSED.

5. **Không bịa dữ liệu (Niche Store Research — 3 pha):**
   - Cấm dùng Firecrawl, cấm dùng TrendTrack.
   - **Pha A (Proven Winners):** Cào Best-sellers từ 3–5 store Shopify
     đối thủ bằng `tools/shopify-spy` / `Scrapling ShopifySpider`
     (`/collections/all?sort_by=best-selling` và `/products.json`).
   - **Pha B (Emerging Winners & Google Trends):** Lọc sản phẩm mới đăng
     `<= 180` ngày nhưng lọt Top 30–50 best-seller + kiểm tra nhu cầu
     trên Google Trends.
   - **Pha C (Xác minh AliExpress):** Giá nhập, sold, rating, seller,
     cân nặng, link phải lấy từ AliExpress.
   - Tính `markup_x = giá Shopify / giá AliExpress`: giữ `>= 4.0` cho
     2–3 **Hero Products** (sản phẩm chủ lực kéo ads) và `>= 3.0` cho
     các sản phẩm còn lại trong catalog/upsell. Thiếu nguồn ghi `null`.

6. **File là hợp đồng:**
   - `01-research/research.json` phải đúng `_templates/research.schema.json`.
   - Từng sản phẩm tại `02-content/products/<product_id>.json` phải đúng
     `_templates/product-content.schema.json` (1 file/sản phẩm để tránh tràn context).
   - `02-content/store-copy.json` phải đúng `_templates/store-copy.schema.json`.
   - `03-theme/draft-map.json` phải đúng `_templates/draft-map.schema.json`.
   - Sai schema thì sửa file, không sửa schema cho vừa.

7. **Một store, một folder:** Không dùng chung file giữa các store.
   Store mới thì copy `_templates/store-template/`, không copy từ store cũ.

8. **Media & Scarcity (Ảnh/Video & Tồn kho thật):**
   - Toàn bộ ảnh và video sản phẩm phải tỉ lệ `1:1`, chuẩn `1000x1000` px
     (tối thiểu `500x500` px), gắn wordmark/watermark của brand ở 1 góc,
     KHÔNG che sản phẩm. Hero banner chuẩn `3000x1400` px.
   - Chỉ hiển thị urgency `"Only N left at this price"` khi tồn kho thực tế
     trên Shopify `< 20`; CẤM tạo khan hiếm giả (fake scarcity).
