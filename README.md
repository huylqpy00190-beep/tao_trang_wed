# Web Builder Platform

Nền tảng thiết kế & xuất bản website kéo-thả (**Visual Web Builder Studio & Multi-tenant Publishing**) xây dựng với **React 18 (Vite + Tailwind CSS + Zustand + Immer + dnd-kit)**, **Node.js (Express + mysql2/promise)** và **MySQL 8.0**.

---

## 1. Cấu trúc dự án

- `docker-compose.yml` — Điều phối 3 container: `mysql_db`, `backend`, `frontend`
- `docker/` — Script khởi tạo MySQL (`init.sql`) và cấu hình Nginx Reverse Proxy (`default.conf`)
- `backend/` — REST API Server (Node.js + Express + MySQL) & phục vụ ảnh upload (`/uploads`)
- `frontend/` — React Dashboard, Visual Web Builder Studio, Component Registry & Public Website Renderer
- `package.json` — Script tiện ích ở thư mục gốc (`npm run share`, `npm run docker:up`, `npm run docker:down`)

---

## 2. Khởi chạy dự án

### Cách 1: Chạy nhanh bằng Docker (Khuyên dùng)

```bash
cp .env.example .env
docker compose up -d --build
```

Sau khi khởi động thành công, truy cập:
- **Trang quản trị & thiết kế (Frontend):** http://localhost:5173
- **Kiểm tra Backend API:** http://localhost:4000/api/health
- **MySQL 8.0 (Host Port):** `localhost:3307` (DB: `webbuilder_db`)

Để dừng hệ thống:
```bash
docker compose down
```

### Cách 2: Chạy Local (không qua Docker cho code)

1. Khởi chạy riêng MySQL qua Docker:
   ```bash
   docker compose up -d mysql_db
   ```
2. Chạy Backend (cập nhật `DB_HOST=localhost` và `DB_PORT=3307` trong `.env`):
   ```bash
   cd backend
   npm install
   npm run dev
   ```
3. Chạy Frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

---

## 3. Hướng dẫn sử dụng trang web

Khi mở http://localhost:5173, bạn sẽ vào khu vực **Dashboard quản trị** (`/dashboard/websites`). Dưới đây là quy trình sử dụng đầy đủ từ lúc tạo trang đến lúc xuất bản:

### Bước 1: Quản lý & Tạo Website mới (`/dashboard/websites`)
- Xem danh sách toàn bộ website hiện có của doanh nghiệp cùng trạng thái (**Đã xuất bản** hoặc **Bản nháp**).
- Bấm **Tạo Website mới** để đặt tên website và chọn đường dẫn `subdomain` (ví dụ: `lamaison` → xem tại `/site/lamaison`).
- Có thể **Nhân bản**, **Chỉnh sửa trong Studio**, **Xem trực tiếp** hoặc **Xóa** từng website.
- Ở thanh menu bên trái có **Bộ chọn Website (Site Switcher)** giúp chuyển nhanh giữa các website đang quản lý.

### Bước 2: Chọn giao diện có sẵn từ Kho Mẫu (`/dashboard/templates`)
- Duyệt danh sách các mẫu giao diện theo ngành (Nhà hàng / Ẩm thực, Salon / Spa, Doanh nghiệp...).
- Bấm **Xem trước** để kiểm tra bố cục, hoặc áp dụng trực tiếp vào website mới / website hiện tại để rút ngắn thời gian thiết kế.

### Bước 3: Cập nhật Hồ sơ Doanh nghiệp & Ngành nghề
- **Hồ sơ Doanh nghiệp (`/dashboard/profile`):** Điền tên thương hiệu, mô tả, logo, địa chỉ, số điện thoại, email, giờ mở cửa... Các khối dữ liệu trên website hỗ trợ tự động đồng bộ thông tin này.
- **Chiến lược Ngành nghề (`/dashboard/industry`):** Chọn lĩnh vực hoạt động để hệ thống gợi ý các trang nên có (như Trang chủ, Thực đơn, Đặt bàn, Dịch vụ, Liên hệ...).

### Bước 4: Quản lý Hình ảnh trong Thư viện Media (`/dashboard/media`)
- **Tải ảnh từ máy tính:** Ảnh được lưu tại `/uploads` trên máy chủ và hiển thị ngay trong thư viện.
- **Thêm ảnh bằng đường dẫn URL:** Dán link ảnh trực tiếp (`http://...` hoặc `https://...`).
- Lọc ảnh theo danh mục (`Nhà hàng`, `Salon`, `Doanh nghiệp`, `Chung`), xóa ảnh không dùng hoặc dọn ảnh trùng lặp. Khi thiết kế trong Studio, bạn có thể mở **Media Picker** để chọn nhanh ảnh từ thư viện này.

### Bước 5: Thiết kế giao diện trong Visual Web Builder Studio (`/builder/:websiteId`)
Bấm **Thiết kế / Mở Studio** ở bất kỳ website nào để vào trình chỉnh sửa trực quan:
- **Thanh bên trái (Left Sidebar):**
  - Chọn các **Khối giao diện (Blocks)** như Hero, Giới thiệu, Thực đơn, Dịch vụ, Thư viện ảnh, Bản đồ, Đánh giá, Form đặt lịch/liên hệ, Footer... và **kéo-thả** trực tiếp vào trang.
  - Xem cấu trúc cây các khối (Layers) để chọn hoặc sắp xếp lại thứ tự hiển thị.
- **Khu vực giữa (Canvas):**
  - Bấm trực tiếp vào bất kỳ khối nào để chọn, kéo-thả đổi vị trí, nhân bản hoặc xóa.
  - Chuyển đổi khung màn hình xem thử **Desktop (1280px)** / **Tablet (768px)** / **Mobile (390px)** và thu phóng (Zoom).
- **Thanh bên phải (Right Inspector):**
  - Tùy chỉnh nội dung chữ, hình ảnh (chọn từ Thư viện Media), màu sắc, font chữ, khoảng cách, liên kết nút bấm và cấu hình riêng của từng khối.
- **Thanh dưới cùng (Bottom Bar):**
  - Chuyển đổi qua lại giữa các trang con của website (ví dụ `/`, `/menu`, `/booking`, `/contact`) hoặc tạo thêm trang mới.
- **Thanh công cụ trên cùng (Top Bar):**
  - **Xem trước (Preview / Edit):** Ẩn khung kéo-thả để xem giao diện như người dùng thật.
  - **Lưu (Save):** Lưu bố cục trang hiện tại xuống MySQL (hệ thống cũng hỗ trợ **Tự động lưu**).
  - **Lưu thành Mẫu (Save as Template):** Lưu thiết kế của bạn vào Kho Mẫu để tái sử dụng sau.
  - **Xuất bản (Publish):** Chuyển website sang trạng thái công khai (`published`).
- **Phím tắt hỗ trợ trong Studio:**
  - `Ctrl + Z` / `Cmd + Z`: Hoàn tác (Undo)
  - `Ctrl + Y` hoặc `Ctrl + Shift + Z` / `Cmd + Shift + Z`: Làm lại (Redo)
  - `Delete` hoặc `Backspace`: Xóa khối đang chọn

### Bước 6: Cài đặt Website & Domain (`/dashboard/settings`)
- Chỉnh sửa tên website, đường dẫn `subdomain`, `custom_domain`, trạng thái xuất bản và cấu hình giao diện chung (font chữ, màu chủ đạo...).

### Bước 7: Xem trang web đã xuất bản
- **Website đã xuất bản:** Truy cập `http://localhost:5173/site/<subdomain>` (ví dụ: `http://localhost:5173/site/lamaison`).
- **Website đang ở Bản nháp (Draft):** Thêm `?preview=1` vào cuối đường dẫn, ví dụ: `http://localhost:5173/site/lamaison?preview=1`.
- **Trang con:** Truy cập `/site/<subdomain>/<slug>` (ví dụ: `/site/lamaison/menu`).

---

## 4. Chia sẻ web qua Internet bằng link HTTPS (Cloudflare Tunnel)

Nếu muốn người khác (khác mạng Wi-Fi, trên điện thoại hoặc máy tính khác) xem trực tiếp web đang chạy trên máy của bạn mà không cần deploy lên server hay đăng ký tài khoản:

1. **Cài đặt `cloudflared` (chỉ làm 1 lần):**
   - **macOS (Homebrew):**
     ```bash
     brew install cloudflared
     ```
   - **Windows (Winget):**
     ```powershell
     winget install --id Cloudflare.cloudflared
     ```

2. **Đảm bảo web đang chạy ở cổng `5173`**, sau đó chạy lệnh sau tại thư mục gốc dự án (hoặc trong `frontend/`):
   ```bash
   npm run share
   ```
   *(Tương đương: `cloudflared tunnel --url http://localhost:5173`)*

3. **Lấy đường link HTTPS** có dạng `https://xxxx-xxxx.trycloudflare.com` hiển thị trong terminal:
   - Gửi link gốc để chia sẻ **Dashboard / Builder Studio**.
   - Gửi `https://xxxx-xxxx.trycloudflare.com/site/<subdomain>` để người xem mở trực tiếp trang web thành phẩm.
   - Nhấn `Ctrl + C` trong terminal để tắt link chia sẻ khi dùng xong.
