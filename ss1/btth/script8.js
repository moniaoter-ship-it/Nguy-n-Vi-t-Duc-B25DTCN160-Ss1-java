let tenSach = prompt("Nhập tên sách");
let tenTacGia = prompt("Nhập tên tác giả");
let namXuatBan = prompt("Nhập năm xuất bản");
let giaTien = prompt("Nhập giá tiền một cuốn");
let soLuong = prompt("Nhập số lượng nhập kho");

tenSach = tenSach.trim().toUpperCase();
tenTacGia = tenTacGia.toUpperCase();

namXuatBan = Number(namXuatBan);
giaTien = Number(giaTien);
soLuong = Number(soLuong);

let baKyTuTacGia = tenTacGia.substring(0, 3);
let soNgauNhien = Math.floor(Math.random() * 1000) + 1;
let maSach = `${baKyTuTacGia}${namXuatBan}-${soNgauNhien}`;

let namHienTai = 2026;
let tuoiSach = namHienTai - namXuatBan;
let tongGiaTri = giaTien * soLuong;

let keSo = Math.floor(Math.random() * 10) + 1;

console.log(`--- PHIẾU NHẬP KHO ---

Mã sách: ${maSach}
Tên sách: ${tenSach}
Tác giả: ${tenTacGia}
Năm xuất bản: ${namXuatBan}
Tuổi sách: ${tuoiSach} năm
Tổng giá trị: ${tongGiaTri} VNĐ
Ngăn kệ gợi ý: Kệ số ${keSo}
`);
