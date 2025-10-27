const emojis = ["🔥", "💧", "🌱"];
const playerEmoji = document.getElementById("player-emoji");
const computerEmoji = document.getElementById("computer-emoji");
const result = document.getElementById("result");

function play(choice) {
  const computerChoice = emojis[Math.floor(Math.random() * emojis.length)];
  
  playerEmoji.textContent = choice;
  computerEmoji.textContent = computerChoice;

  if (choice === computerChoice) {
    result.textContent = "😐 It's a draw!";
  } else if (
    (choice === "🔥" && computerChoice === "🌱") ||
    (choice === "💧" && computerChoice === "🔥") ||
    (choice === "🌱" && computerChoice === "💧")
  ) {
    result.textContent = "🎉 You win!";
  } else {
    result.textContent = "💀 Computer wins!";
  }
}
