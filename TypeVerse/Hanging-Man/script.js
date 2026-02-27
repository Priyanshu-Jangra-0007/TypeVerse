const optionsContainer = document.getElementById("options-container");
const userInputSection = document.getElementById("user-input-section");
const newGameContainer = document.getElementById("new-game-container");
const newGameButton = document.getElementById("new-game-button");
const canvas = document.getElementById("canvas");
const resultText = document.getElementById("result-text");
const gameActionButtons = document.querySelector(".game-actions"); // updated selector

let options = {
  fruits: ["Apple", "Blueberry", "Mandarin", "Pineapple", "Pomegranate", "Watermelon"],
  animals: ["Hedgehog", "Rhinoceros", "Squirrel", "Panther", "Walrus", "Zebra"],
  countries: ["India", "Hungary", "Kyrgyzstan", "Switzerland", "Zimbabwe", "Dominica"],
};

let winCount = 0;
let count = 0;
let chosenWord = "";

const displayOptions = () => {
  optionsContainer.innerHTML = `<h3>Select a Category</h3>`;
  let buttonGroup = document.createElement("div");
  for (let category in options) {
    buttonGroup.innerHTML += `<button class="option-btn" onclick="generateWord('${category}')">${category}</button>`;
  }
  optionsContainer.appendChild(buttonGroup);
};

const blocker = () => {
  document.querySelectorAll(".option-btn").forEach(btn => btn.disabled = true);
  newGameContainer.classList.remove("hide");
  gameActionButtons.style.display = "none"; // Hide Exit/Reload on result
};

const generateWord = (category) => {
  document.querySelectorAll(".option-btn").forEach(btn => {
    if (btn.innerText.toLowerCase() === category) btn.classList.add("active");
    btn.disabled = true;
  });

  userInputSection.innerText = "";
  let wordList = options[category];
  chosenWord = wordList[Math.floor(Math.random() * wordList.length)].toUpperCase();

  let displayWord = chosenWord.replace(/./g, `<span class="dashes">_</span>`);
  userInputSection.innerHTML = displayWord;
};

const initializer = () => {
  winCount = 0;
  count = 0;
  userInputSection.innerHTML = "";
  optionsContainer.innerHTML = "";
  newGameContainer.classList.add("hide");
  gameActionButtons.style.display = "flex"; // Show buttons when restarting

  displayOptions();
  canvasCreator().initialDrawing();
};

const canvasCreator = () => {
  let context = canvas.getContext("2d");
  context.beginPath();
  context.strokeStyle = "#000";
  context.lineWidth = 2;

  const drawLine = (fromX, fromY, toX, toY) => {
    context.moveTo(fromX, fromY);
    context.lineTo(toX, toY);
    context.stroke();
  };

  const head = () => {
    context.beginPath();
    context.arc(70, 30, 10, 0, Math.PI * 2);
    context.stroke();
  };

  const body = () => drawLine(70, 40, 70, 80);
  const leftArm = () => drawLine(70, 50, 50, 70);
  const rightArm = () => drawLine(70, 50, 90, 70);
  const leftLeg = () => drawLine(70, 80, 50, 110);
  const rightLeg = () => drawLine(70, 80, 90, 110);

  const initialDrawing = () => {
    context.clearRect(0, 0, canvas.width, canvas.height);
    drawLine(10, 130, 130, 130); // base
    drawLine(10, 10, 10, 130);   // pole
    drawLine(10, 10, 70, 10);    // top bar
    drawLine(70, 10, 70, 20);    // rope
  };

  return { initialDrawing, head, body, leftArm, rightArm, leftLeg, rightLeg };
};

const drawMan = (step) => {
  let parts = canvasCreator();
  const drawSteps = [parts.head, parts.body, parts.leftArm, parts.rightArm, parts.leftLeg, parts.rightLeg];
  if (step <= drawSteps.length) drawSteps[step - 1]();
};

document.addEventListener("keydown", (event) => {
  if (!chosenWord || count >= 6 || winCount >= chosenWord.length) return;
  let key = event.key.toUpperCase();
  if (!key.match(/^[A-Z]$/)) return;

  let charArray = chosenWord.split("");
  let dashes = document.querySelectorAll(".dashes");

  if (charArray.includes(key)) {
    charArray.forEach((char, index) => {
      if (char === key && dashes[index].innerText === "_") {
        dashes[index].innerText = char;
        winCount++;
        if (winCount === charArray.length) {
          resultText.innerHTML = `<h2 class="win-msg">You Win!</h2><p>The word was <span>${chosenWord}</span></p>`;
          blocker();
        }
      }
    });
  } else {
    count++;
    drawMan(count);
    if (count === 6) {
      resultText.innerHTML = `<h2 class="lose-msg">You Lose!</h2><p>The word was <span>${chosenWord}</span></p>`;
      blocker();
    }
  }
});

newGameButton.addEventListener("click", initializer);

// Exit button in result popup
document.getElementById("exit-button").addEventListener("click", () => {
  window.location.href = "home.html"; // Change this to your actual home path
});

// Exit button in main UI
document.querySelector(".btn.btn-purple").addEventListener("click", () => {
  window.location.href = "home.html"; // Change this to your actual home path
});

// Reload button in main UI
document.querySelector(".btn.btn-green").addEventListener("click", () => {
  location.reload();
});

window.onload = initializer;
// Instruction page logic
document.addEventListener("DOMContentLoaded", () => {
  const instructionPage = document.getElementById("instruction-page");
  const startBtn = document.getElementById("start-game-btn");

  startBtn.addEventListener("click", () => {
    instructionPage.style.display = "none";
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const instructionPage = document.getElementById("instruction-page");
  const startBtn = document.getElementById("start-game-btn");

  // Prevent scrolling background when instruction page is visible
  document.body.classList.add("no-scroll");

  startBtn.addEventListener("click", () => {
    instructionPage.style.display = "none";
    document.body.classList.remove("no-scroll");
  });
});
window.addEventListener("load", () => {
  document.getElementById("instruction-overlay").style.display = "flex";
});
