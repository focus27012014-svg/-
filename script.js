
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let santa, gifts, houses, snow, keys;
let score = 0;
let time = 90;
let playing = false;
let timer;

function startGame() {
    clearInterval(timer);

    score = 0;
    time = 90;
    playing = true;

    santa = {
        x: 60,
        y: 340,
        w: 55,
        h: 55,
        speed: 5,
        jump: 0,
        velocity: 0
    };

    gifts = Array.from({length: 10}, (_, i) => ({
        x: 180 + i * 65,
        y: 310 + Math.random() * 60,
        collected: false
    }));

    houses = [230, 420, 610, 790];
    snow = Array.from({length: 70}, () => ({
        x: Math.random() * 850,
        y: Math.random() * 450,
        speed: 1 + Math.random() * 2
    }));

    keys = {};

    document.getElementById("score").textContent = score;
    document.getElementById("time").textContent = time;
    document.getElementById("message").textContent =
        "ส่งของขวัญให้ครบ 10 กล่อง! 🎁";

    clearInterval(timer);
    timer = setInterval(() => {
        if (!playing) return;

        time--;
        document.getElementById("time").textContent = time;

        if (time <= 0) endGame(false);
    }, 1000);

    requestAnimationFrame(gameLoop);
}

document.addEventListener("keydown", e => {
    keys[e.key.toLowerCase()] = true;

    if (e.code === "Space" && santa && santa.jump === 0) {
        santa.velocity = -12;
    }
});

document.addEventListener("keyup", e => {
    keys[e.key.toLowerCase()] = false;
});

function drawBackground() {
    ctx.fillStyle = "#132c4d";
    ctx.fillRect(0, 0, 850, 450);

    // Stars
    ctx.fillStyle = "#fff6c7";
    for (let i = 0; i < 35; i++) {
        ctx.fillRect((i * 137) % 850, (i * 73) % 240, 3, 3);
    }

    // Moon
    ctx.fillStyle = "#fff2bd";
    ctx.beginPath();
    ctx.arc(720, 75, 35, 0, Math.PI * 2);
    ctx.fill();

    // Snow ground
    ctx.fillStyle = "#eaf7ff";
    ctx.fillRect(0, 395, 850, 55);

    // Houses
    houses.forEach((x, i) => {
        ctx.fillStyle = "#a93c48";
        ctx.fillRect(x, 275, 90, 120);

        ctx.fillStyle = "#642d40";
        ctx.beginPath();
        ctx.moveTo(x - 10, 275);
        ctx.lineTo(x + 45, 225);
        ctx.lineTo(x + 100, 275);
        ctx.fill();

        ctx.fillStyle = "#ffe48a";
        ctx.fillRect(x + 15, 300, 22, 25);
        ctx.fillRect(x + 53, 300, 22, 25);

        ctx.fillStyle = "#573d39";
        ctx.fillRect(x + 35, 345, 22, 50);
    });

    // Christmas trees
    for (let x = 30; x < 850; x += 150) {
        ctx.fillStyle = "#176a50";
        ctx.beginPath();
        ctx.moveTo(x, 250);
        ctx.lineTo(x - 30, 340);
        ctx.lineTo(x + 30, 340);
        ctx.fill();

        ctx.fillStyle = "#fbd75b";
        ctx.fillRect(x - 3, 260, 6, 6);
    }
}

function drawSnow() {
    ctx.fillStyle = "white";

    snow.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
        ctx.fill();

        s.y += s.speed;

        if (s.y > 450) {
            s.y = 0;
            s.x = Math.random() * 850;
        }
    });
}

function drawSanta() {
    // Sleigh
    ctx.fillStyle = "#d83243";
    ctx.fillRect(santa.x, santa.y + 30, 55, 16);

    ctx.fillStyle = "#f6cf75";
    ctx.fillRect(santa.x + 10, santa.y + 24, 35, 8);

    // Body
    ctx.fillStyle = "#d62e40";
    ctx.fillRect(santa.x + 12, santa.y + 8, 30, 28);

    // Face
    ctx.fillStyle = "#ffcf9f";
    ctx.fillRect(santa.x + 16, santa.y, 23, 22);

    // Hat
    ctx.fillStyle = "#ed3449";
    ctx.beginPath();
    ctx.moveTo(santa.x + 12, santa.y + 4);
    ctx.lineTo(santa.x + 27, santa.y - 18);
    ctx.lineTo(santa.x + 42, santa.y + 4);
    ctx.fill();

    ctx.fillStyle = "white";
    ctx.fillRect(santa.x + 10, santa.y + 3, 35, 6);

    // Beard
    ctx.fillStyle = "white";
    ctx.fillRect(santa.x + 16, santa.y + 17, 25, 12);

    // Gift sack
    ctx.fillStyle = "#e5b93e";
    ctx.fillRect(santa.x - 8, santa.y + 18, 15, 20);
}

function drawGifts() {
    gifts.forEach(g => {
        if (g.collected) return;

        ctx.fillStyle = "#ff4059";
        ctx.fillRect(g.x, g.y, 22, 22);

        ctx.fillStyle = "#ffe276";
        ctx.fillRect(g.x + 9, g.y, 5, 22);
        ctx.fillRect(g.x, g.y + 9, 22, 5);
    });
}

function update() {
    if (keys["arrowright"] || keys["d"]) {
        santa.x += santa.speed;
    }

    if (keys["arrowleft"] || keys["a"]) {
        santa.x -= santa.speed;
    }

    santa.x = Math.max(0, Math.min(795, santa.x));

    // Jump
    santa.y += santa.velocity;
    santa.velocity += 0.6;

    if (santa.y >= 340) {
        santa.y = 340;
        santa.velocity = 0;
    }

    // Collect gifts
    gifts.forEach(g => {
        if (g.collected) return;

        if (
            santa.x < g.x + 22 &&
            santa.x + santa.w > g.x &&
            santa.y < g.y + 22 &&
            santa.y + santa.h > g.y
        ) {
            g.collected = true;
            score++;
            document.getElementById("score").textContent = score;

            if (score >= 10) endGame(true);
        }
    });
}

function gameLoop() {
    if (!playing) return;

    drawBackground();
    drawSnow();
    drawGifts();
    update();
    drawSanta();

    requestAnimationFrame(gameLoop);
}

function endGame(win) {
    playing = false;
    clearInterval(timer);

    document.getElementById("message").textContent =
        win
        ? "🎉 MERRY CHRISTMAS! ส่งของขวัญครบแล้ว! 🎁"
        : "⏰ หมดเวลา! ลองใหม่อีกครั้งนะ 🎅";
}

startGame();

