const board = document.getElementById("board");
const statusText = document.getElementById("status");
const modeBtn = document.getElementById("modeBtn");
const themeBtn = document.getElementById("themeBtn");
const resetBtn = document.getElementById("resetBtn");

let cells = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;
let vsBot = false;

// board yaratish
function createBoard() {
    board.innerHTML = "";
    cells.forEach((cell, i) => {
        const div = document.createElement("div");
        div.classList.add("cell");
        div.innerText = cell;
        div.addEventListener("click", () => move(i));
        board.appendChild(div);
    });
}

function move(i) {
    if (!gameActive || cells[i]) return;

    cells[i] = currentPlayer;
    checkWinner();
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    update();

    if (vsBot && currentPlayer === "O" && gameActive) {
        setTimeout(botMove, 400);
    }
}

function botMove() {
    let empty = cells.map((v, i) => v === "" ? i : null).filter(v => v !== null);
    let move = empty[Math.floor(Math.random() * empty.length)];
    move && move !== undefined ? moveCell(move) : null;
}

function moveCell(i) {
    if (!cells[i]) {
        cells[i] = "O";
        checkWinner();
        currentPlayer = "X";
        update();
    }
}

function checkWinner() {
    const wins = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    for (let w of wins) {
        let [a,b,c] = w;
        if (cells[a] && cells[a] === cells[b] && cells[b] === cells[c]) {
            statusText.innerText = `${cells[a]} yutdi! 🎉`;
            gameActive = false;
            fireworks();
            return;
        }
    }

    if (!cells.includes("")) {
        statusText.innerText = "Durrang!";
        gameActive = false;
    }
}

function update() {
    createBoard();
    if (gameActive) {
        statusText.innerText = `Navbat: ${currentPlayer}`;
    }
}

// reset
resetBtn.onclick = () => {
    cells = Array(9).fill("");
    currentPlayer = "X";
    gameActive = true;
    update();
};

// mode switch
modeBtn.onclick = () => {
    vsBot = !vsBot;
    modeBtn.innerText = vsBot ? "👤 Odam vs Bot" : "🤖 Bot bilan o‘ynash";
    resetBtn.click();
};

// theme
themeBtn.onclick = () => {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("light");
};

// FIREWORKS 🎆
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function fireworks() {
    let particles = [];

    for (let i = 0; i < 80; i++) {
        particles.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            vx: Math.random() * 6 - 3,
            vy: Math.random() * 6 - 3,
            life: 100
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.life--;

            ctx.fillStyle = "orange";
            ctx.fillRect(p.x, p.y, 3, 3);
        });

        particles = particles.filter(p => p.life > 0);

        if (particles.length > 0) {
            requestAnimationFrame(animate);
        }
    }

    animate();
}

// init
document.body.classList.add("light");
createBoard();