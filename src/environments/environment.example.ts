// ============================================================
// HƯỚNG DẪN: Sao chép file này thành 2 file:
//   1. environment.ts       (cho development)
//   2. environment.prod.ts  (cho production)
//
// Sau đó điền các giá trị thực tế vào.
// CÁC FILE environment.ts & environment.prod.ts ĐÃ ĐƯỢC THÊM VÀO .gitignore
// => KHÔNG ĐƯỢC COMMIT LÊN GIT.
// ============================================================

export const environment = {
  production: false,           // true cho production
  apiUrl: 'http://localhost:4000', // URL backend API
  signatureKey: 'YOUR_SECRET_KEY', // Khóa bí mật để tạo chữ ký xác thực
};
