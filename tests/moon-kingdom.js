// Bài 1: Tạo hàm createCharacters
function createCharacters(characters) {
  const charactersPowerUp = characters.map((character) => {
    return {
      name: character.name.toUpperCase(),
      level: character.level * 2,
      health: character.health * 3,
    };
  });
  const possibleWinners = charactersPowerUp.filter((character) => {
    return character.health > 1000;
  });
  return {
    charactersPowerUp,
    possibleWinners,
  };
}

// Bài 2: Tạo hàm printLeaderboard:
function printLeaderboard(players) {
  const sortedPlayers = players.sort((a, b) => b.score - a.score);
  sortedPlayers.forEach((player, index) => {
    let medal = "";
    if (index === 0) {
      medal = "🥇";
    } else if (index === 1) {
      medal = "🥈";
    } else if (index === 2) {
      medal = "🥉";
    }
    console.log(`${medal} ${index + 1}. ${player.name} - ${player.score} pts`);
  });
}
// Kiểm tra với hàm printLeaderboard
const players = [
  { name: "Mario", score: 1000 },
  { name: "Luigi", score: 900 },
  { name: "Peach", score: 850 },
  { name: "Yoshi", score: 800 },
  { name: "Phong", score: 500 },
];
printLeaderboard(players);
