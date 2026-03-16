# Lesson 01: Getting started

### Playwright là gì ?

- Là một framework
- Tiền thân là Puppeteer, được Microsoft tài trợ và phát triển lên.

**_Ưu điểm Playwright_**

- Cross browser
  - Hỗ trợ các trình duyệt phổ biến: Chrome, Edge, Firefox, Safari
  - Hỗ trợ lên tới 143 phiên bản trình duyệt
- Cross browser
  - Cross platform
  - Code một lần, chạy trên các hệ điều hành phổ biến: Windows, Linux, MacOS
- Tính năng “xịn sò”
  - auto waiting, auto-retry assertion giúp giảm flaky tests (lúc pass, lúc fail)
- Report đầy đủ thông tin
  - Pass/fail theo từng loại trình duyệt
  - Chi tiết ở từng thời điểm: “gọi API nào”, “response trả về gì”, “ứng với dòng code nào"
- Code gen
  - Thao tác để sinh ra code

### NMV

- NVM = Node Version Manager = quản lý các phiên bản NodeJs
- NodeJs = Công cụ để chạy code

### Git & GitHub

- Git: quản lý source code
- GitHub: chia sẻ code, làm việc nhóm

\*\* Cấu hình Git

- Config username (tên người dùng):

`git config --global user.name “<tên bạn>”`

- Config email (địa chỉ email):

`git config --global user.email “<email của bạn>`

- Config branch default (nhánh mặc định):

`git config --global init.defaultBranch main`

### VSCode

- VS Code = IDE = integrated development environment: Là công cụ để viết code

### Đưa code lên GitHub: Tạo repo

- Khởi tạo repo: ` git init`
- Tạo repo GitHub và liên kết với repo local: `git remote add origin <url>`
- Thêm file vào staging\* `git add .`
- Commit file: `git commit -m "message"`
- Push code: `git push origin main`
