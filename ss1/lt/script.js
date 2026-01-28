// console.log("Hello CNTT4");
//Khai báo biến thì chỉ cần dùng từ khóa let hoặc const
let name = "Hoàng";

let name_02;

let age = 20;

const PI = 3.14;

// PT = 3.144;

name = "Dev";

console.log(name);

let name_03;

console.log(name_03);

name_03 = "Huy";

console.log(name_03);

console.log("Kiểu dữ liệu của biến name là : " + typeof name);

name = 20;

console.log("Kiểu dữ liệu của biến name khi thay đổi là : " + typeof name);

let isChecked = true;

console.log("Kiểu dữ liệu của biến name là : " + typeof isChecked);

let fullName = "Quang s";

console.log("fullName:" + fullName);

// alert("Xin chào Quang đẹp trai");

// let fullNamePrompt = prompt("Xin chào bạn tên là gì");

// console.log("Xin chào " + fullNamePrompt);

// document.write("<h1>Xin chào CNTT4</h1>");

// let num_01 = 10;

// let num_02 = "20";

// console.log(`Tổng 2 số là ${num_01 + num_02}`);

// console.log(`Hiệu 2 số là ${num_01 - num_02}`);

// console.log(`Nhân 2 số là ${num_01 * num_02}`);

// console.log(`Chia 2 số là ${num_01 / num_02}`);

let num_01 = "10";

let num_02 = 20;

let num_03 = 2;

let num_04 = "2";

let sum = num_01 + num_02 / num_03 + num_04;

console.log(`Tổng 2 số là ${sum} Kiểu dữ liệu của nó là: ${typeof sum}`);

let newSum = Number(sum);
console.log(
  `Tổng 2 số laf ${newSum} Kiểu dữ liệu mới của nó là: ${typeof newSum}`,
);

console.log(`Tổng 2 số là ${num_01 + num_02 / num_03 + num_04}`);

console.log(`Hiệu 2 số là ${num_01 - num_02}`);

console.log(`Nhân 2 số là ${num_01 * num_02}`);

console.log(`Chia 2 số là ${num_01 / num_02}`);

name_03 = "    DEMO    ";

console.log(`Teen mới viết hoa là: ${name_03.toUpperCase().trim()}`);

console.log(`Ten mới viết thường là: ${name_03.toLowerCase().trim()}`);

console.log(`Chi số o nằm ở vị trí ${name_03}`);

console.log(` Số PI là ${Math.pow(2, 3)}`);

let x = 10;
x = 20;
console.log(x);