# Quy Trình Dropshipping Shopify 0đ Với AI CLI Agent

Tài liệu đóng gói quy trình tự động hóa bán hàng Shopify (kết hợp DSers) điều khiển trực tiếp qua AI CLI (`OpenCode`, `agy`, `Claude Code`, `Cursor`, `Codex`) sử dụng **Agent Skills** và **MCP Server**.

## 1. Tổng Quan Quy Trình 4 Bước

| Bước | Mục tiêu | Công cụ / Skill sử dụng | Đầu ra (Output) |
| :--- | :--- | :--- | :--- |
| **1. Research & Scrape** | Tìm sản phẩm tiềm năng và mẫu quảng cáo viral trong 30 ngày gần nhất; gom ảnh, giá, mô tả từ supplier/đối thủ. | [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl), [ndgigliotti/shopify-spy](https://github.com/ndgigliotti/shopify-spy), [athm793/meta-ads-scraper](https://github.com/athm793/meta-ads-scraper) | File JSON sạch (`research.json`) |
| **2. Marketing & CRO** | Phân tích sản phẩm đã chọn, viết nội dung bán hàng chuyển đổi cao (tiêu đề, lợi ích, HTML, SEO, Size Chart, FAQ). | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) (`cro`, `copywriting`, `copy-editing`) | Bản đặc tả nội dung (`marketing-brief.md`) |
| **3. Build Store & Content** | Giữ mapping SKU bằng DSers (đẩy Draft), dùng AI cập nhật nội dung lên Shopify và dựng theme/layout theo mẫu UI bạn cung cấp. | [Shopify/shopify-ai-toolkit](https://github.com/Shopify/shopify-ai-toolkit), [Shopify/liquid-skills](https://github.com/shopify/liquid-skills), [colbymchenry/shopify-graphql-admin-mcp](https://github.com/colbymchenry/shopify-graphql-admin-mcp), Shopify CLI | Sản phẩm tối ưu + Giao diện theme hoàn chỉnh |
| **4. Chạy Ads** | Tạm thời thực hiện thủ công để kiểm soát ngân sách (có thể mở rộng thêm Ads MCP Agent ở giai đoạn sau). | Meta Ads Manager / TikTok Ads Manager | Chiến dịch quảng cáo thực tế |

## 2. Hướng Dẫn Cài Đặt Plugins, Skills & Công Cụ

### 2.1. Cài đặt Marketing Skills (CRO, Copywriting, Editing)

Chạy 1 lần duy nhất với cờ `-g` (global) để dùng lại cho mọi store và dự án:

```bash
npx skills add coreyhaines31/marketingskills --skill cro copywriting copy-editing -g
```

### 2.2. Cài đặt Shopify AI Toolkit

Chọn lệnh tương ứng với CLI bạn đang dùng (tham khảo [Shopify/shopify-ai-toolkit](https://github.com/Shopify/shopify-ai-toolkit)):

```bash
# Cho Antigravity CLI (agy)
agy plugin install https://github.com/Shopify/shopify-ai-toolkit

# Cho Claude Code
claude plugin install shopify-ai-toolkit@claude-plugins-official

# Cho OpenAI Codex
codex plugin add shopify@openai-curated

# Cho OpenCode hoặc các CLI đọc chuẩn SKILL.md (cài standalone)
npx skills add Shopify/shopify-ai-toolkit -g
```

*(Tùy chọn tắt telemetry của Shopify AI Toolkit: `mkdir -p ~/.config/shopify-ai-toolkit && touch ~/.config/shopify-ai-toolkit/opt-out`)*

### 2.3. Cài đặt Liquid Skills (Chuyên dựng & sửa Theme Shopify)

Repo [Shopify/liquid-skills](https://github.com/shopify/liquid-skills) cung cấp 3 skill cốt lõi: `shopify-liquid-themes`, `liquid-theme-standards`, và `liquid-theme-a11y`.

* **Trên Claude Code:**
  ```text
  /plugin marketplace add Shopify/liquid-skills
  /plugin install liquid-skills@liquid-skills
  /plugin install liquid-lsp@liquid-skills
  ```
* **Trên OpenCode / `agy` / CLI khác (symlink chuẩn `SKILL.md`):**
  ```bash
  git clone https://github.com/shopify/liquid-skills.git ~/ai-tools/liquid-skills

  # Symlink cho OpenCode
  mkdir -p ~/.config/opencode/skills
  ln -s ~/ai-tools/liquid-skills/plugins/liquid-skills/skills/* ~/.config/opencode/skills/

  # Symlink cho chuẩn ~/.agents/skills/ (Antigravity, Codex...)
  mkdir -p ~/.agents/skills
  ln -s ~/ai-tools/liquid-skills/plugins/liquid-skills/skills/* ~/.agents/skills/
  ```

### 2.4. Cài đặt Shopify CLI (Để kéo và đẩy Theme Liquid từ máy)

```bash
npm install -g @shopify/cli @shopify/theme
```

### 2.5. Cài đặt Bộ Công Cụ Cào Dữ Liệu (Bước 1)

Tạo một thư mục chứa công cụ cào dùng chung trên máy (ví dụ `~/ai-tools/scrapers/`):

```bash
mkdir -p ~/ai-tools/scrapers && cd ~/ai-tools/scrapers

# 1. Cào sản phẩm từ store Shopify đối thủ (qua /products.json)
git clone https://github.com/ndgigliotti/shopify-spy.git

# 2. Cào dữ liệu quảng cáo từ Meta Ad Library
git clone https://github.com/athm793/meta-ads-scraper.git
```

* Với **[firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)**: Bạn có thể tự host bản mã nguồn mở bằng Docker hoặc đăng ký gói miễn phí để lấy API key và cài Firecrawl MCP vào CLI nếu muốn AI tự đọc thẳng link supplier/đối thủ.

## 3. Hướng Dẫn Kết Nối CLI Agent Với Store Shopify

Để AI CLI đọc được sản phẩm `Draft` từ DSers và tự động cập nhật tiêu đề, mô tả HTML, SEO, tags trực tiếp lên store, ta dùng **[colbymchenry/shopify-graphql-admin-mcp](https://github.com/colbymchenry/shopify-graphql-admin-mcp)** (hỗ trợ đủ quyền đọc/ghi qua GraphQL Admin API và tự động đọc schema mới nhất).

### Bước 3.1. Tạo App & Lấy Credentials trên Shopify

1. Truy cập **Shopify Admin → Settings → Apps and sales channels → Develop apps** (hoặc tạo app mới trong **Shopify Dev Dashboard** nếu dùng chuẩn OAuth Client Credentials từ 2026).
2. Bấm **Create an app**, đặt tên dễ nhớ (ví dụ: `CLI-AI-Agent`).
3. Vào mục **Configuration → Admin API scopes**, tích chọn các quyền cần thiết:
   * `read_products`, `write_products` (đọc & tối ưu sản phẩm từ DSers)
   * `read_content`, `write_content` (tạo trang chính sách, blog, FAQ)
   * `read_themes`, `write_themes` (làm việc với giao diện/theme)
   * `read_metaobjects`, `write_metaobjects` (lưu bảng Size Chart / FAQ có cấu trúc)
   * `read_files`, `write_files` (quản lý ảnh sản phẩm)
4. Bấm **Save → Release / Install app** vào store của bạn.
5. Lưu lại:
   * **Tên store**: dạng `ten-store.myshopify.com`
   * **OAuth Client Credentials** (khuyên dùng): `Client ID` và `Client Secret`
   * *(Hoặc **Admin API access token** dạng `shpat_...` nếu dùng Legacy Custom App)*

### Bước 3.2. Cấu Hình MCP Vào AI CLI

#### Với OpenCode (`~/.config/opencode/opencode.json`)
```json
{
  "mcp": {
    "shopify": {
      "type": "local",
      "command": ["npx", "-y", "shopify-graphql-admin-mcp"],
      "environment": {
        "SHOPIFY_STORE": "ten-store.myshopify.com",
        "SHOPIFY_CLIENT_ID": "your_client_id",
        "SHOPIFY_CLIENT_SECRET": "your_client_secret"
      }
    }
  }
}
```

#### Với Claude Code / Cursor / CLI dùng chuẩn `mcpServers`
```json
{
  "mcpServers": {
    "shopify": {
      "command": "npx",
      "args": ["-y", "shopify-graphql-admin-mcp"],
      "env": {
        "SHOPIFY_STORE": "ten-store.myshopify.com",
        "SHOPIFY_CLIENT_ID": "your_client_id",
        "SHOPIFY_CLIENT_SECRET": "your_client_secret"
      }
    }
  }
}
```
*(Nếu dùng Legacy Token, thay cặp `SHOPIFY_CLIENT_ID` và `SHOPIFY_CLIENT_SECRET` bằng `"SHOPIFY_ACCESS_TOKEN": "shpat_..."`.)*

### Bước 3.3. Kiểm Tra Kết Nối Trước Khi Chạy

Mở AI CLI lên và gửi câu lệnh kiểm tra an toàn (chỉ đọc):
> *"Dùng Shopify MCP liệt kê 5 sản phẩm gần nhất trên store (gồm ID, tên và trạng thái Draft/Active). Không chỉnh sửa gì."*

Nếu AI trả về đúng danh sách sản phẩm trong store là kết nối đã thành công.

## 4. Playbook Thực Chiến Hằng Ngày (4 Bước)

Mỗi khi làm một store hoặc một sản phẩm mới, tạo cấu trúc thư mục gọn gàng như sau:

```text
my-new-store/
├── theme/                  # Mã nguồn theme kéo về bằng `shopify theme pull`
└── .store-work/            # Thêm vào .gitignore
    ├── research.json       # Đầu ra Bước 1 (dữ liệu cào sạch)
    ├── marketing-brief.md  # Đầu ra Bước 2 (nội dung CRO/SEO/Copywriting)
    └── ui-reference/       # Ảnh chụp hoặc link mẫu giao diện bạn cung cấp ở Bước 3
```

### Bước 1: Cào Dữ Liệu Sản Phẩm & Ads Viral (30 Ngày Gần Nhất)

1. Lọc các mẫu quảng cáo đang chạy liên tục từ **30 ngày trở lên** bằng `meta-ads-scraper` (hoặc kiểm tra chéo trên [Meta Ad Library](https://www.facebook.com/ads/library) và [TikTok Creative Center](https://ads.tiktok.com/business/creativecenter/inspiration/popular/pc/en)).
2. Dùng `shopify-spy` (cào `/products.json` đối thủ) hoặc `firecrawl` (đọc link supplier/store đối thủ) để gom dữ liệu thô, rồi yêu cầu AI chuẩn hóa thành `.store-work/research.json` theo cấu trúc:

```json
{
  "niche": "Tên ngách / thị trường",
  "viral_ads_30d": [
    {
      "ad_angle": "Góc tiếp cận / Hook 3 giây đầu",
      "running_days": 35,
      "pain_points": ["Nỗi đau khách hàng nhắm tới"]
    }
  ],
  "product": {
    "raw_title": "Tên gốc từ supplier/đối thủ",
    "supplier_price": 0,
    "competitor_price": 0,
    "variants": ["Màu sắc / Kích thước"],
    "images": ["https://..."],
    "raw_description": "Mô tả gốc đã làm sạch",
    "customer_objections": ["Thắc mắc phổ biến trong review đối thủ"]
  }
}
```

### Bước 2: Phân Tích Marketing & Viết Nội Dung Chuyển Đổi

Mở AI CLI tại thư mục dự án và chạy prompt:

> *"Kích hoạt các skill `cro`, `copywriting` và `copy-editing`. Đọc file `.store-work/research.json`, phân tích điểm mạnh/yếu của đối thủ và tạo file `.store-work/marketing-brief.md` cho sản phẩm được chọn gồm:*
> *1. Định vị sản phẩm & góc bán hàng (Unique Selling Proposition).*
> *2. 3 phương án tiêu đề sản phẩm bắt mắt (dưới 70 ký tự).*
> *3. 4–5 bullet points đánh thẳng vào nỗi đau và lợi ích thực tế.*
> *4. Mô tả sản phẩm chuẩn HTML sạch (dễ đọc trên mobile, có bảng thông số/Size Chart nếu phù hợp).*
> *5. Bộ 5–6 câu hỏi FAQ giải quyết các rào cản mua hàng rút ra từ review đối thủ.*
> *6. Thẻ SEO (Meta Title <= 60 ký tự, Meta Description <= 160 ký tự, bộ tags).*
> *7. Nội dung các section chính cho Landing Page / Product Page (Hero, Benefit Grid, Social Proof, Guarantee)."*

### Bước 3: Đẩy Draft Qua DSers → Cập Nhật Nội Dung & Dựng Giao Diện Shopify

1. **Giữ mapping DSers**: Import sản phẩm từ AliExpress qua **DSers → Push to Shopify ở trạng thái `Draft`** (không để AI tạo mới sản phẩm để tránh mất liên kết SKU với supplier).
2. **Đẩy nội dung bán hàng lên Shopify qua MCP**:
   > *"Đọc `.store-work/marketing-brief.md`. Dùng `shopify-graphql-admin-mcp` tìm sản phẩm Draft mới nhất từ DSers trên store, sau đó cập nhật Tiêu đề, Mô tả HTML, SEO Title/Description và Tags theo bản brief (tuyệt đối giữ nguyên variants và SKU của DSers). Giữ nguyên trạng thái Draft để tôi kiểm tra."*
3. **Kéo theme & dựng giao diện theo mẫu UI bạn cung cấp**:
   * Kéo theme hiện tại về thư mục `theme/`:
     ```bash
     cd theme && shopify theme pull --store ten-store.myshopify.com
     ```
   * Bỏ ảnh chụp / mô tả mẫu giao diện bạn muốn vào `.store-work/ui-reference/`, sau đó nhắn AI CLI:
     > *"Kích hoạt `shopify-ai-toolkit` và `liquid-skills`. Dựa vào mẫu giao diện trong `.store-work/ui-reference/` và nội dung tại `.store-work/marketing-brief.md`, hãy chỉnh sửa/tạo mới các section Liquid trong thư mục `theme/` (đảm bảo chuẩn responsive mobile, BEM CSS, không lỗi Theme Check). Không tự ý push lên live theme."*
   * Chạy xem trước cục bộ bằng `shopify theme dev`, duyệt giao diện ổn rồi đẩy lên bản nháp bằng `shopify theme push --unpublished` trước khi Publish.

### Bước 4: Chạy Quảng Cáo (Thủ Công — Dự Phòng Mở Rộng Sau)

* Giai đoạn hiện tại bạn tự lên chiến dịch trên Meta Ads / TikTok Ads dựa trên các góc tiếp cận (ad angles) đã tổng hợp ở Bước 1 và 2 để kiểm soát chặt ngân sách test.
* Khi cần tự động hóa khâu lên camp nháp (`PAUSED`) và đọc báo cáo ROAS/CTR từ CLI sau này, chỉ cần gắn thêm 2 MCP Server mã nguồn mở vào cùng file config:
  * Meta Ads: [mikusnuz/meta-ads-mcp](https://github.com/mikusnuz/meta-ads-mcp) hoặc [gomarble-ai/facebook-ads-mcp-server](https://github.com/gomarble-ai/facebook-ads-mcp-server)
  * TikTok Ads: [AdsMCP/tiktok-ads-mcp-server](https://github.com/AdsMCP/tiktok-ads-mcp-server)
