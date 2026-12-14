const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const indexPath = path.join(root, 'docs', 'index.html');
const sectionPath = path.join(root, 'docs', 'th6-section.html');

if (!fs.existsSync(indexPath)) {
  console.error('Không tìm thấy docs/index.html. Hãy chạy script tại thư mục gốc repository.');
  process.exit(1);
}
if (!fs.existsSync(sectionPath)) {
  console.error('Không tìm thấy docs/th6-section.html. Hãy giải nén đầy đủ bundle.');
  process.exit(1);
}

let html = fs.readFileSync(indexPath, 'utf8');
const section = fs.readFileSync(sectionPath, 'utf8');

if (/id=["']th6["']/.test(html)) {
  console.log('Mục TH6 đã tồn tại trong docs/index.html; không chèn trùng.');
  process.exit(0);
}

const mainClose = html.toLowerCase().lastIndexOf('</main>');
if (mainClose < 0) {
  console.error('Không tìm thấy thẻ </main> trong docs/index.html; không tự ý sửa tệp.');
  process.exit(1);
}

html = html.slice(0, mainClose) + '\n\n' + section + '\n\n' + html.slice(mainClose);
html = html.replace(/TH1[–-]TH5/g, 'TH1–TH6');
fs.writeFileSync(indexPath, html, 'utf8');
console.log('Đã chèn mục TH6 vào docs/index.html và cập nhật nhãn footer nếu có.');
console.log('Hãy kiểm tra git diff trước khi commit.');
