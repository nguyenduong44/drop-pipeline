# HANDOFF — gadget-store (CarryVault)

## Đã làm
- **Bước 1 (`01-research` — Native Ads):** Đã hoàn tất và duyệt **`edc-01`** (*2-in-1 Car Emergency Escape Tool*, markup `15.44x`, `95g`).
- **Bước 2 (`02-content`):** Đã cập nhật đủ 3 chỉnh sửa (tay ướt/mưa lớn, hộc cửa/hộp đựng cốc/móc khóa, 1-Pack `$29.99 / $39.99`, đổi trả 30 ngày).
- **Bước 3 (`03-theme` — Hoàn tất nâng cấp luồng Checkout 1 sản phẩm + Video Demo trên theme nháp `#190849548607`, CHƯA Publish):**
  1. **Store 1 sản phẩm — Ẩn đăng nhập, Guest Checkout & Đơn giản hóa nút mua:**
     - Ẩn hoàn toàn icon **Account** trên Header (`snippets/header-actions.liquid`) và xóa dòng nhắc đăng nhập trong giỏ hàng trống (`snippets/cart-products.liquid`).
     - Kiểm tra qua Shopify Admin API: `customerAccounts` đang ở chế độ `OPTIONAL` (`loginRequiredAtCheckout: false`) — khách đi thẳng **Guest Checkout** không cần đăng nhập.
     - Trong `blocks/buy-buttons.liquid` & `templates/product.json`:
       - **`Buy it now`** là **nút chính** ở trên cùng, màu đỏ `#C1272D`, cao `56px` (to nhất), chữ in hoa đậm; bấm vào chuyển thẳng tới `/cart/{variantId}:{quantity}` (vào thẳng trang Shopify Checkout theo đúng màu + gói đang chọn, bỏ qua trang giỏ hàng và loại bỏ hoàn toàn `<shopify-accelerated-checkout>` gây lỗi `Transaction failed`).
       - **`Add to cart`** là **nút phụ** nằm dưới, màu đen `#111111`, cao `44px` (nhỏ hơn), phục vụ khách muốn gộp nhiều pack.
       - Giữ icon giỏ hàng trên Header nhưng tắt tự động bung ngăn kéo giỏ hàng (`auto_open_cart_drawer: false`, `show_accelerated_checkout_buttons: false`, `show_installments: false` trong `config/settings_data.json` & `snippets/cart-summary.liquid`) để khách không bị ép mở giỏ mới mua được.
       - Sửa dứt điểm lỗi `Cart Error` trong `assets/product-form.js` (gửi đúng `Theme.routes.cart_add_url` `/cart/add.js` với `Accept: application/json`, đồng bộ trạng thái nút `Buy it now` khi đổi biến thể).
     - Giữ nguyên sản phẩm `edc-01` (`gid://shopify/Product/15577467650367`) ở trạng thái **`DRAFT`**, giữ nguyên 100% SKU gốc DSers và đủ 6 biến thể (`Alloy-Red` / `Alloy-Black` × `1-Pack $29.99/$39.99`, `2-Pack $44.99/$79.99`, `4-Pack $69.99/$149.99`).
  2. **Thêm Video Section (`sections/edc-video-demo.liquid`) cho cả trang Home & trang Product:**
     - Sử dụng đúng 2 video đã tải lên Media của `edc-01` trong Shopify (`video1.mp4` & `video3.mp4`): 2 cột cạnh nhau trên Desktop (`>= 750px`), xếp dọc 1 cột trên Mobile (`< 750px`).
     - Cả 2 video đều cấu hình **`muted`, `loop`, `playsinline`** kèm `IntersectionObserver` tự động phát ngay khi cuộn tới section (không cần bấm nút play).
     - Có **nút loa ở góc dưới phải** mỗi video (`[data-edc-sound-toggle]`): bấm vào mới bật tiếng (`volume = 1`, đổi sang màu vàng `#FFB400`) và tự động tắt tiếng video còn lại để không chồng âm thanh.
     - Caption dưới 2 video: **`Breaks tempered glass in 1 press`** và **`Cuts jammed seatbelt in 2 seconds`**.
     - **Trang Home (`templates/index.json`):** Đặt section **`SEE IT IN ACTION`** ngay dưới Hero và trên *Why CarryVault*, kèm nút CTA đỏ **`SHOP ESCAPE TOOL — $29.99`** dẫn thẳng tới trang sản phẩm `edc-01`.
     - **Trang Product (`templates/product.json`):** Đặt `edc_video_demo` sau *How It Helps* (`edc_benefit_highlights`) và trước *Choose Your Family Safety Pack* (`edc_pack_guide`), kèm nút CTA đỏ **`SHOP ESCAPE TOOL — $29.99`** cuộn mượt lên tới nút **`Buy it now`** ở đầu trang. Giữ nguyên cụm carousel thumbnail ở đầu trang.
  3. **Kiểm định, Push theme nháp `#190849548607` & Test thực tế Desktop `1440px` / Mobile `390px`:**
     - `shopify theme check --fail-level error --output json`: **`0` lỗi**.
     - `skills/shopify/scripts/validate.mjs --api liquid`: **`9/9 VALID`**.
     - Đã push đồng bộ lên theme nháp `#190849548607` (`gadget-store-edc-01-draft`, **chưa Publish**).
     - Chạy Playwright kiểm tra ở `1440×900` và `390×844`:
       - Header: `accountIcons = 0`, `cartIcons = 1`.
       - Video Home & Product: tự phát mượt (`paused: false`, `muted: true`, `loop: true`, `playsInline: true`), bấm nút loa bật tiếng thật (`muted: false`, `volume: 1`), tự mute video kia khi chuyển loa.
       - Nút `Buy it now` (`#C1272D`, `56px`) nằm trên và to hơn `Add to cart` (`#111111`, `44px`), bấm chuyển thẳng tới `/cart/{variantId}:{qty}`; bấm `Add to cart` gọi `/cart/add.js` cập nhật số lượng giỏ sạch 100%, `hasCartError: false`, `hasTransactionFailed: false`, `overflowPx: 0`, `brokenImages: 0`.
  - Cập nhật `gadget-store/STATUS.json` sang `waiting_approval` và DỪNG tại **Gate 3**.

## Tiếp theo
- **GATE 3:** User kiểm tra preview Desktop & Mobile trên theme nháp `#190849548607`, duyệt xong tự bật **Active** cho `edc-01` và **Publish** theme khi sẵn sàng trước khi qua **Bước 4 (`04-ads`)**.

## Đang kẹt / cần user
1. **Duyệt preview Gate 3:** Mở [Theme Editor #190849548607](https://dgxwj3-kd.myshopify.com/admin/themes/190849548607/editor) (hoặc xem storefront preview `https://dgxwj3-kd.myshopify.com?preview_theme_id=190849548607`).
2. **Lưu ý khi bấm thử `Buy it now` / `Add to cart` trên storefront thật:** Khi `edc-01` còn ở trạng thái **`Draft`**, backend của Shopify chặn thêm biến thể Draft vào `/cart` công khai; ngay khi bạn chuyển `edc-01` sang **`Active`** (và mở khóa storefront password / cấu hình cổng thanh toán), nút **`Buy it now`** sẽ nhảy thẳng vào trang Guest Checkout của Shopify.
3. **Mapping số lượng Bundle trong DSers:** Trong **DSers → My Products → Variant Mapping**, map các biến thể `2-Pack` với `Quantity = 2` và `4-Pack` với `Quantity = 4` để DSers tự động đặt đúng số lượng trên AliExpress.
4. *(Tùy chọn)* Nếu muốn ẩn luôn chữ *"Log in"* nhỏ ở góc trên trang Checkout của Shopify, vào **Settings → Customer accounts** tắt mục *"Show login links"*; và đổi `My Store` → `CarryVault` trong **Settings → General → Store name**.
