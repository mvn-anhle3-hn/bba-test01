# Lesson 04: Javascript (continue)

## Object

- **Phạm vi (scope)** xác định nơi mà biến có thể truy cập
- JavaScript có ba loại phạm vi:

**_1. Block scope (khối)_** : biến được \*\*khai báo trong cặp ngoặc nhọn - var: không bị giới hạn bởi cặp ngoặc nhọn - let/const: bị giới hạn bởi cặp ngoặc nhọn. Ra ngoài bị undefined

```javascript
if (true) {
  var varVariable = "var không có block scope";
  let letVariable = "let có block scope";
  const constVariable = "const cũng có block scope";
}

console.log(varVariable); // OK - var không bị giới hạn bởi block
console.log(letVariable); // Error: letVariable is not defined
console.log(constVariable); // Error: constVariable is not defined
```

**_2. Function scope (hàm)_**: biến được khai báo trong một hàm - Cả let/var/const ra ngoài hàm đều bị undefined

```javascript
function myFunction() {
  var functionScoped = "Chỉ có thể truy cập trong hàm này";
  let alsoFunctionScoped = "Tương tự";

  console.log(functionScoped); // OK
}

console.log(functionScoped); // Error: functionScoped is not defined
```

**_3. Toàn cục (global)_**: biến được khai báo ở một dòng code tự do,không nằm trong khối hay hàm

```javascript
var globalVar = "Tôi là biến toàn cục";
let globalLet = "Tôi cũng là biến toàn cục";

function testFunction() {
  console.log(globalVar); // Truy cập được
  console.log(globalLet); // Truy cập được
}
```

### 📒 Additional knowledge for the object

| Thao tác   | Cú pháp                  | Ví dụ                   |
| ---------- | ------------------------ | ----------------------- |
| Khai báo   | `{}` hoặc `new Object()` | `let obj = { a: 1 }`    |
| Truy xuất  | `.key` hoặc `["key"]`    | `obj.a` hoặc `obj["a"]` |
| Thêm / Sửa | `obj.key = value`        | `obj.b = 2`             |
| Xoá        | `delete obj.key`         | `delete obj.a`          |
| Lồng nhau  | value là Object          | `obj.x.y.z`             |

## Break & Continue

- `break` dùng để thoát hoàn toàn khỏi vòng lặp ngay lập tức.

```javascript
// Thoát khi tìm thấy giá trị
for (let i = 0; i < 10; i++) {
  if (i === 5) {
    break; // Thoát vòng lặp khi i = 5
  }
  console.log(i);
}
// Output: 0, 1, 2, 3, 4
```

- `continue` continue dùng để bỏ qua phần còn lại của vòng lặp hiện tại và chuyển sang lần lặp tiếp theo.

```javascript
// Bỏ qua số chẵn
for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) {
    continue; // Bỏ qua số chẵn
  }
  console.log(i);
}
// Output: 1, 3, 5, 7, 9
```

## Câu điều kiện

- **_Câu điều kiện if...else_**: Thực thi code khác nhau cho trường hợp true và false:

```javascript
let score = 75;
if (score >= 60) {
  console.log("Bạn đã qua môn");
} else {
  console.log("Bạn cần học lại");
}
```

- **_Ternary operator (toán tử điều kiện)_**: Cách viết ngắn gọn cho if...else đơn giản

```javascript
let age = 20;
let status = age >= 18 ? "Người lớn" : "Trẻ em";
console.log(status); // "Người lớn"
// Có thể lồng nhau (nên cẩn thận với độ phức tạp)
let score = 75;
let grade =
  score >= 90
    ? "A"
    : score >= 80
      ? "B"
      : score >= 70
        ? "C"
        : score >= 60
          ? "D"
          : "F";
```

## Vòng lặp nâng cao

- `for...in Loop` Dùng để duyệt qua các thuộc tính (properties) của một object.

```javascript
// Với Object
const person = {
  name: "John",
  age: 30,
  city: "Hanoi",
};
for (let key in person) {
  console.log(key + ": " + person[key]);
}
// Output:
// name: John
// age: 30
// city: Hanoi
```

- `forEach Method`: Method của Array để thực thi một function cho mỗi phần tử. Không thể dùng `break` hoặc `continue`.

```javascript
const numbers = [1, 2, 3, 4, 5];
numbers.forEach(function (value) {
  console.log(value);
});
```

## Mảng (Array)

- Array (Mảng) là kiểu dữ liệu dùng để lưu trữ một danh sách có thứ tự các giá trị.

→ 1 biến duy nhất chứa toàn bộ danh sách, dễ quản lý, dễ duyệt qua.

- Quy tắc nhớ: Array giống một danh sách đánh số — mỗi phần tử có vị trí (index) bắt đầu từ 0.

| 0    | 1   | 2   | 3   | 4   |
| ---- | --- | --- | --- | --- |
| Toán | Lý  | Hoá | Anh | Tin |

**_1. Cách khai báo Array_**

**Cách 1: Array Literal (phổ biến nhất)**

```js
let traiCay = ["Táo", "Cam", "Xoài"];
let diemSo = [8, 9, 7.5, 10];
let hocSinh = []; // mảng rỗng
```

**Cách 2: Dùng new Array()**

```js
let traiCay = new Array("Táo", "Cam", "Xoài");
```

**_2. Truy xuất dữ liệu trong Array_**

- Lấy phần tử theo index (chỉ số) Index bắt đầu từ 0, không phải từ 1.

```js
let monHoc = ["Toán", "Lý", "Hoá", "Anh", "Tin"];
console.log(monHoc[0]); // "Toán" — phần tử đầu tiên
console.log(monHoc[2]); // "Hoá" — phần tử thứ 3
console.log(monHoc[4]); // "Tin" — phần tử cuối cùng
console.log(monHoc[5]); // undefined — không tồn tại
```

- Lấy phần tử cuối cùng

```js
let cuoi = monHoc[monHoc.length - 1]; // "Tin"
```

- Đếm số phần tử: .length

```
console.log(monHoc.length); // 5
```

- Gán lại giá trị theo index

```js
monHoc[1] = "Vật lý";
console.log(monHoc); // ["Toán", "Vật lý", "Hoá", "Anh", "Tin"]
```

**_3. Thêm, sửa, xoá phần tử_**
| Thao tác | Phương thức | Vị trí |
|------------|-------------|-------------|
| Thêm cuối | `.push()` | → cuối mảng |
| Xoá cuối | `.pop()` | ← cuối mảng |
| Thêm đầu | `.unshift()`| → đầu mảng |
| Xoá đầu | `.shift()` | ← đầu mảng |
**_4. Kết hợp array với vòng lặp_**

- Dùng `for` truyền thống

```js
let diemSo = [8, 6, 9, 7, 10];
for (let i = 0; i < diemSo.length; i++) {
  console.log("Học sinh " + (i + 1) + ": " + diemSo[i] + " điểm");
}
// Học sinh 1: 8 điểm
// Học sinh 2: 6 điểm
// Học sinh 3: 9 điểm
// Học sinh 4: 7 điểm
// Học sinh 5: 10 điểm
```

**_Lưu ý_**: `i < diemSo.length` chứ không phải `i <= diemSo.length` (vì index bắt đầu từ 0).

- Dùng `for...of` — gọn hơn khi không cần index

```js
let traiCay = ["Táo", "Cam", "Xoài"];
for (let qua of traiCay) {
  console.log(qua);
}
// Táo
// Cam
// Xoài
```

Dùng `.forEach()` — cách hiện đại

```js
let traiCay = ["Táo", "Cam", "Xoài"];
traiCay.forEach(function (qua, viTri) {
  console.log(viTri + ": " + qua);
});
// 0: Táo
// 1: Cam
// 2: Xoài
```

## Function

- **_Function (Hàm)_** là một khối lệnh được đặt tên, có thể gọi lại nhiều lần mà không cần viết lại code.
- **_Quy tắc đặt tên hàm_**
  - Dùng camelCase: tinhTong , layDuLieu , hienThiSanPham
  - Nên bắt đầu bằng động từ: tinh... , lay... , hienThi... , kiemTra...
  - Tên phải diễn tả hành động mà hàm thực hiện
- **_Quan trọng_**: Khai báo function chưa chạy code bên trong. Code chỉ chạy khi bạn gọi hàm.

`Gọi hàm = tên hàm + dấu ()`

**_Summary_**
| Khái niệm | Cú pháp | Ý nghĩa |
|-----------|---------|---------|
| Khai báo | `function tenHam() { ... }` | Tạo hàm, chưa chạy |
| Gọi hàm | `tenHam()` | Chạy code bên trong |
| Tham số | `function tenHam(a, b) { ... }` | "Nguyên liệu" truyền vào |
| Trả kết quả | `return giaTriTraVe` | Gửi kết quả về nơi gọi |
