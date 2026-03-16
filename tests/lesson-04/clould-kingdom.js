// Cách 01: Sử dụng biến để lưu tổng số coin và giá trị trung bình + in ra số coin dư khi chia tổng số coin cho 3.
const playerName = "Mario";
const currentLives = 3;

const LEVEL_1_COINS = 25;
const LEVEL_2_COINS = 30;
const LEVEL_3_COINS = 45;

const totalCoins = LEVEL_1_COINS + LEVEL_2_COINS + LEVEL_3_COINS;
const averageCoins = totalCoins / 3;
console.log("Số coin dư khi chia tổng số coin cho 3 là:", totalCoins % 3);

// Cách 02: Tính tổng số coin và giá trị trung bình trực tiếp trong câu lệnh console.log + in ra số coin dư khi chia tổng số coin cho 3.
const playerName2 = "Mario";
const currentLives2 = 3;

const LEVEL_1_COINS2 = 25;
const LEVEL_2_COINS2 = 30;
const LEVEL_3_COINS2 = 45;

console.log(
  "Số coin dư khi chia tổng số coin cho 3 là: " +
    ((LEVEL_1_COINS2 + LEVEL_2_COINS2 + LEVEL_3_COINS2) % 3),
);

// Cách 03: Sử dụng một hàm để tính tổng số coin và giá trị trung bình + in ra số coin dư khi chia tổng số coin cho 3.
const playerName3 = "Mario";
const currentLives3 = 3;

const LEVEL_1_COINS3 = 25;
const LEVEL_2_COINS3 = 30;
const LEVEL_3_COINS3 = 45;

function calculateTotalCoins() {
  return LEVEL_1_COINS3 + LEVEL_2_COINS3 + LEVEL_3_COINS3;
}

function calculateAverageCoins() {
  return calculateTotalCoins() / 3;
}

console.log(
  "Số coin dư khi chia tổng số coin cho 3 là:",
  calculateTotalCoins() % 3,
);
