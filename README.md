# 📋 Pháp Lý Việt Nam – Frontend

> Hệ thống biểu mẫu pháp lý trực tuyến dành cho công dân Việt Nam ở nước ngoài.  
> Hỗ trợ điền và nộp các biểu mẫu lãnh sự, di trú, và hộ tịch.

---

## 📌 Tổng quan

Ứng dụng **Angular 16** cung cấp giao diện người dùng cho hệ thống biểu mẫu trực tuyến **Pháp Lý Việt Nam** (`bieumau.xyz`).

### Tính năng chính

| Module | Mô tả |
|--------|-------|
| **Hộ chiếu** | Đăng ký hộ chiếu (người lớn & trẻ em dưới 14 tuổi) |
| **Lý lịch tư pháp** | Tờ khai yêu cầu lý lịch tư pháp |
| **Quốc tịch** | Tờ khai quốc tịch Việt Nam |
| **Tạm trú / Thường trú** | Xác nhận tạm trú, thường trú |
| **Miễn thị thực** | Đăng ký miễn thị thực |
| **Khai sinh** | Khai sinh trẻ em Việt Nam ở nước ngoài |
| **Form 80** | Biểu mẫu di trú Úc (13 bước: A → Q) |
| **Form 888** | Statutory Declaration (Úc) |
| **Visa 600** | Đăng ký Visa du lịch Úc |
| **Giấy ủy quyền** | Đăng ký giấy ủy quyền |
| **Quan hệ vợ chồng** | Đăng ký mối quan hệ vợ chồng |
| **Genuine Student** | Tờ khai sinh viên chính quy |
| **Kỹ năng CSOL** | Danh sách tay nghề cốt lõi |
| **Nhãn hiệu** | Thông tin đăng ký nhãn hiệu |
| **Admin Panel** | Dashboard thống kê, quản lý form khách hàng, cấu hình email, quản lý nội dung/tin tức/đối tác/PDF |

### Tech Stack

- **Framework:** Angular 16
- **UI Libraries:** PrimeNG 17, Bootstrap 5, ngx-bootstrap
- **Styling:** SCSS, Tailwind CSS 3
- **PDF:** jsPDF, pdf-lib, pspdfkit, ng2-pdf-viewer, ngx-extended-pdf-viewer
- **Editor:** CKEditor 5
- **i18n:** @ngx-translate (Tiếng Việt / English)
- **Form:** Reactive Forms, ngx-mask, signature_pad
- **Animations:** @angular/animations
- **Others:** SweetAlert2, html2canvas, html2pdf.js, crypto-js, date-fns

---

## 🚀 Cài đặt & Chạy

### Yêu cầu

- **Node.js** >= 16.x
- **npm** >= 8.x
- **Angular CLI** >= 16.1

### 1. Clone project

```bash
git clone <repository-url>
cd fontend
```

### 2. Cài đặt dependencies

```bash
npm install
```

### 3. Cấu hình Environment (⚠️ BẮT BUỘC)

Sao chép file mẫu và điền thông tin:

```bash
# Development
cp src/environments/environment.example.ts src/environments/environment.ts

# Production
cp src/environments/environment.example.ts src/environments/environment.prod.ts
```

Chỉnh sửa các giá trị trong file vừa tạo:

```typescript
export const environment = {
  production: false,               // true cho production
  apiUrl: 'http://localhost:4000', // URL backend API
  signatureKey: 'YOUR_SECRET_KEY', // Khóa bí mật xác thực
};
```

> ⚠️ **KHÔNG ĐƯỢC** commit `environment.ts` và `environment.prod.ts` lên Git.  
> Các file này đã được thêm vào `.gitignore`.

### 4. Chạy Development Server

```bash
ng serve
# hoặc
npm start
```

Truy cập `http://localhost:4200/`

### 5. Build Production

```bash
ng build --configuration production
```

Output sẽ nằm trong `dist/fontend/`.

---

## 📁 Cấu trúc thư mục

```
fontend/
├── src/
│   ├── app/
│   │   ├── admin/              # Module quản trị (Admin Panel)
│   │   ├── auth/               # Module đăng nhập
│   │   ├── client/             # Module người dùng (public)
│   │   │   ├── client/         # Layout chính
│   │   │   ├── home/           # Trang chủ
│   │   │   ├── lanhsu/         # Dịch vụ lãnh sự
│   │   │   ├── ditru/          # Dịch vụ di trú
│   │   │   ├── register_form/  # Tất cả biểu mẫu đăng ký
│   │   │   │   ├── hochieu/
│   │   │   │   ├── form80/     # Multi-step form (a → q)
│   │   │   │   ├── visa600v2/
│   │   │   │   └── ...
│   │   │   ├── loading/
│   │   │   └── visa600-guide/
│   │   ├── common/             # App component chính
│   │   ├── guards/             # Route guards (auth, step access)
│   │   ├── information/        # Trang thông tin (nhãn hiệu)
│   │   ├── pipes/              # Custom pipes (safe-html)
│   │   ├── services/           # API, Auth, Data, AutoSave, Form80
│   │   └── shared/             # Shared module
│   ├── assets/
│   │   ├── i18n/               # File ngôn ngữ (vi, en)
│   │   ├── fonts/              # Font chữ
│   │   └── *.png, *.ico        # Icons & hình ảnh
│   ├── environments/           # ⚠️ Nằm trong .gitignore
│   │   ├── environment.example.ts   # Mẫu (ĐƯỢC commit)
│   │   ├── environment.ts           # Dev (KHÔNG commit)
│   │   └── environment.prod.ts      # Prod (KHÔNG commit)
│   ├── index.html
│   ├── main.ts
│   └── styles.scss             # Global styles
├── angular.json
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── .gitignore
```

---

## 🔐 Bảo mật & Environment Variables

### Các giá trị nhạy cảm

| Biến | Mô tả | File |
|------|--------|------|
| `apiUrl` | URL của backend API | `environment.ts` |
| `signatureKey` | Khóa bí mật dùng để tạo chữ ký xác thực API (HMAC MD5) | `environment.ts` |

### Quy tắc bảo mật

- ✅ **ĐƯỢC** commit: `environment.example.ts` (file mẫu, không chứa giá trị thực)
- ❌ **KHÔNG** commit: `environment.ts`, `environment.prod.ts`, `*.env`
- ❌ **KHÔNG** hardcode API keys, secrets trực tiếp trong code

---

## 🧪 Testing

```bash
# Unit tests
ng test

# Lint (nếu đã cấu hình)
ng lint
```

---

## 📦 Scripts

| Lệnh | Mô tả |
|-------|--------|
| `npm start` | Chạy dev server (`ng serve`) |
| `npm run build` | Build production (`ng build`) |
| `npm run watch` | Build & watch changes |
| `npm test` | Chạy unit tests |

---

## 🔗 Liên kết

- **Backend API:** Xem [../backend/README.md](../backend/README.md)
- **Production URL:** [https://bieumau.xyz](https://bieumau.xyz)

---

## 👥 Đóng góp

1. Tạo branch mới từ `main`
2. Commit theo convention: `feat:`, `fix:`, `docs:`, `refactor:`
3. Tạo Pull Request

---

## 📝 Ghi chú

- Ứng dụng sử dụng **Lazy Loading** cho các module (Client, Admin, Auth)
- Route Guard `AuthGuard` bảo vệ `/admin`, `AuthSGuard` bảo vệ `/auth`
- Form 80 sử dụng `stepaccessGuard` để kiểm soát truy cập từng bước
- Hỗ trợ đa ngôn ngữ: Tiếng Việt (`vi`) và English (`en`)
- Google Maps Places Autocomplete được sử dụng trong một số form
