let tenSach = prompt("Nhập tên sách");
let namXuatBan = prompt("Nhập năm xuất bản của sách");
let namHienTai = prompt("Nhập năm hiện tại");

namXuatBan = Number(namXuatBan);
namHienTai = Number(namHienTai);

let tuoiSach = namHienTai - namXuatBan;

document.getElementById("output").innerHTML =
    "Sách: " + tenSach + "<br>" +
    "Năm xuất bản: " + namXuatBan + "<br>" +
    "Tuổi của sách: " + tuoiSach + " năm";
