<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Космічна одіссея</title>

<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Inter:wght@300;400;600&display=swap" rel="stylesheet">

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Inter', sans-serif;
    background: radial-gradient(circle at 20% 20%, #0b0f2a, #000);
    color: white;
    overflow-x: hidden;
}

canvas {
    position: fixed;
    top: 0;
    left: 0;
    z-index: -1;
}

/* HERO */
.hero {
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    perspective: 1000px;
}

.hero h1 {
    font-family: 'Orbitron', sans-serif;
    font-size: 70px;
    background: linear-gradient(90deg, #7df9ff, #a855f7);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    transform: translateZ(50px);
    text-shadow: 0 0 30px rgba(125,249,255,0.5);
}

.hero p {
    margin-top: 20px;
    font-size: 20px;
    opacity: 0.8;
}

/* SECTIONS */
.section {
    padding: 120px 10%;
    position: relative;
}

.cards {
    display: flex;
    gap: 30px;
    flex-wrap: wrap;
}

.card {
    flex: 1;
    min-width: 250px;
    height: 250px;
    background: rgba(255,255,255,0.05);
    border-radius: 20px;
    backdrop-filter: blur(10px);
    padding: 20px;
    transition: 0.4s;
    transform-style: preserve-3d;
}

.card:hover {
    transform: rotateY(10deg) rotateX(10deg) scale(1.05);
    box-shadow: 0 0 40px rgba(125,249,255,0.3);
}

.card h3 {
    font-family: 'Orbitron';
    margin-bottom: 10px;
}

/* PARALLAX */
.parallax {
    transform: translateY(var(--scroll));
}

/* FOOTER */
footer {
    text-align: center;
    padding: 40px;
    opacity: 0.5;
}
</style>
</head>

<body>

<canvas id="stars"></canvas>

<section class="hero">
    <div>
        <h1>Космічна одіссея</h1>
        <p>Досліджуй Всесвіт. Відкривай невідоме.</p>
    </div>
</section>

<section class="section parallax">
    <h2>🌌 Дослідження</h2>
    <div class="cards">
        <div class="card">
            <h3>Галактики</h3>
            <p>Мільярди світів за межами нашого розуміння.</p>
        </div>
        <div class="card">
            <h3>Чорні діри</h3>
            <p>Місця, де зникає навіть світло.</p>
        </div>
        <div class="card">
            <h3>Екзопланети</h3>
            <p>Потенційні нові домівки людства.</p>
        </div>
    </div>
</section>

<section class="section parallax">
    <h2>🚀 Майбутнє</h2>
    <div class="cards">
        <div class="card">
            <h3>Марс</h3>
            <p>Наступний крок людства.</p>
        </div>
        <div class="card">
            <h3>Космічні станції</h3>
            <p>Життя за межами Землі.</p>
        </div>
    </div>
</section>

<footer>
    © 2026 Космічна одіссея
</footer>

<script>
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];

for (let i = 0; i < 300; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5,
        d: Math.random() * 0.5
    });
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";

    stars.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
    });

    move();
}

function move() {
    stars.forEach(s => {
        s.y += s.d;
        if (s.y > canvas.height) {
            s.y = 0;
            s.x = Math.random() * canvas.width;
        }
    });
}

setInterval(draw, 33);

/* PARALLAX SCROLL */
window.addEventListener("scroll", () => {
    document.querySelectorAll(".parallax").forEach(el => {
        let speed = 0.2;
        let y = window.scrollY * speed;
        el.style.transform = `translateY(${y}px)`;
    });
});

/* RESIZE */
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
</script>

</body>
</html>
