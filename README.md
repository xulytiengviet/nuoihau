# OysterLab Vĩnh Long — Cổng nghiên cứu và mô phỏng số

Hồ sơ R01 (03/12/2026): 3.600 triệu đồng · 42 tháng · 06 nhiệm vụ · 05 bài quốc tế (03 Q1), 01 GH1, 03 NCS, 04 HVCH. Không phải kết quả nghiệm thu.

## Chạy
`python -m http.server 8080` rồi mở http://localhost:8080. Không cần build. GitHub Pages: chọn main / (root) trong Settings > Pages, hoặc workflow Pages nếu đã bật Actions deployment.

## Tính năng
- 06 dashboard nhiệm vụ, ma trận bàn giao, Gantt 14 quý và thanh tháng kế hoạch.
- Dự toán trước/sau, bảng KPI, export CSV/JSON.
- WebGIS Leaflet/OSM, nhập GeoJSON WGS84, công cụ điểm đa tiêu chí (không phải bản đồ quy hoạch).
- Mô hình 3D dựng lại từ tệp HTML do nhóm cung cấp: 99 ống treo, 88 ống trên đế, thanh, khung, 2 dạng phao; tính giới hạn lực nổi tĩnh.
- 03 node mô phỏng, nhật ký cục bộ, xuất CSV; LCA/CBA ba kịch bản với đầu vào người dùng.
- SeaHub nguyên bản được lưu riêng trong seahub-demo/ (MIT). Chỉ dùng để thử UI/QR/RFID, số liệu 2,5 tỷ không phải chỉ tiêu R01.

## Phạm vi
Không có IoT thật, máy chủ, tài khoản, kiểm định kết cấu hay bản đồ GIS01 thực nghiệm. Không công bố dữ liệu cá nhân, hồ sơ nội bộ. Three.js và Leaflet tải CDN, bản đồ cần mạng. Dữ liệu nhật ký chỉ ở trình duyệt.

## Nguồn
R01 ngày 03/12/2026; Khung treo 3D lắp bộ giá thể(1).html do nhóm cung cấp; [SeaHub](https://github.com/webgis-vinhlong/seahub) MIT, giữ thông báo bản quyền. Các tài liệu khoa học cốt lõi trong trang Tài liệu.