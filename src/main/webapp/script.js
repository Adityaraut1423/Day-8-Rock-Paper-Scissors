let userScore = 0;
let computerScore = 0;

const winSound = new Audio("sounds/win.mp3");
const loseSound = new Audio("sounds/lose.mp3");
const drawSound = new Audio("sounds/draw.mp3");

function play(userChoice) {
    const choices = ["rock", "paper", "scissors"];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    let resultText = "";

    // Game logic (ONLY ONCE)
    if (userChoice === computerChoice) {
        resultText = "🤝 It's a draw!";
        drawSound.play();
    } 
    else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {
        resultText = "🎉 You win!";
        userScore++;
        winSound.play();
    } 
    else {
        resultText = "😢 You lose!";
        computerScore++;
        loseSound.play();
    }

    // Update score UI
    document.getElementById("userScore").textContent = userScore;
    document.getElementById("computerScore").textContent = computerScore;

    // Show result
    const result = document.getElementById("result");
    result.textContent =
        `You chose ${userChoice}, Computer chose ${computerChoice}. ${resultText}`;

    // Animation
    result.classList.remove("show");
    void result.offsetWidth;
    result.classList.add("show");

    // Best of 5 check
    if (userScore === 5) {
        setTimeout(() => {
            alert("🏆 You won Best of 5!");
            resetGame();
        }, 100);
    }

    if (computerScore === 5) {
        setTimeout(() => {
            alert("💻 Computer won Best of 5!");
            resetGame();
        }, 100);
    }
}

// Reset function (GLOBAL)
function resetGame() {
    userScore = 0;
    computerScore = 0;

    document.getElementById("userScore").textContent = 0;
    document.getElementById("computerScore").textContent = 0;
    document.getElementById("result").textContent =
        "Game Reset! Start playing 🎮";
}
