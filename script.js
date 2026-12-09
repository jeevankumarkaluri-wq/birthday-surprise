
// ========================================
// LUXURY BIRTHDAY WEBSITE
// COMPLETE JAVASCRIPT
// ========================================

// HTML ELEMENTS
const enterBtn = document.getElementById("enterBtn");
// ========================================
// ALL SOUND EFFECTS
// ========================================

const introSound = new Audio("sounds/intro.mp3.wav");
const fireworksSound = new Audio("sounds/fireworks.mp3.wav");
const cakeSound = new Audio("sounds/cake.mp3.wav");
const giftSound = new Audio("sounds/gift.mp3.wav");
const surpriseSound = new Audio("sounds/surprise.mp3.wav");
const wishSound = new Audio("sounds/wish.mp3.wav");
const backgroundSound = new Audio("sounds/background.mp3.wav");

// Volume settings
introSound.volume = 0.2;
fireworksSound.volume = 0.1;
cakeSound.volume = 0.7;
giftSound.volume = 0.7;
surpriseSound.volume = 0.6;
wishSound.volume = 0.7;
backgroundSound.volume = 0.9;
backgroundSound.loop = true;
const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");

const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseBox = document.getElementById("surpriseBox");
const typedMessage = document.getElementById("typedMessage");

const musicBtn = document.getElementById("musicBtn");
const birthdayMusic = document.getElementById("birthdayMusic");

// ========================================
// 1. ENTER CELEBRATION
// ========================================

enterBtn.addEventListener("click", () => {
    introSound.currentTime = 0;
introSound.play().catch(error => {
    console.log("Intro sound could not play:", error);
});
    intro.style.display = "none";
    mainContent.classList.add("show");

    startFireworks();
    createConfetti();
});

// ========================================
// 2. FIREWORKS
// ========================================

const fireCanvas = document.getElementById("fireworks");
const fireCtx = fireCanvas.getContext("2d");

let fireworks = [];
let fireAnimationStarted = false;

function resizeCanvas() {
    fireCanvas.width = window.innerWidth;
    fireCanvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function launchFirework() {
    fireworksSound.currentTime = 0;
fireworksSound.play().catch(error => {
    console.log("Fireworks sound error:", error);
});
    const x = Math.random() * fireCanvas.width;
    const y = Math.random() * fireCanvas.height * 0.55 + 40;

    const colors = [
        "#ffd700",
        "#ffb6c1",
        "#ffffff",
        "#ff69b4",
        "#00ffff",
        "#ffa500"
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    for (let i = 0; i < 65; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;

        fireworks.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 100,
            color: color
        });
    }
}

function animateFireworks() {
    fireCtx.clearRect(
        0,
        0,
        fireCanvas.width,
        fireCanvas.height
    );

    fireworks = fireworks.filter(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.025;
        particle.life--;

        fireCtx.globalAlpha = Math.max(
            particle.life / 100,
            0
        );

        fireCtx.fillStyle = particle.color;
        fireCtx.beginPath();
        fireCtx.arc(
            particle.x,
            particle.y,
            2,
            0,
            Math.PI * 2
        );
        fireCtx.fill();

        return particle.life > 0;
    });

    fireCtx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);
}

function startFireworks() {
    if (fireAnimationStarted) return;

    fireAnimationStarted = true;

    animateFireworks();
    launchFirework();

    setInterval(() => {
        launchFirework();
    }, 1300);
}

// ========================================
// 3. CONFETTI
// ========================================

const confettiCanvas = document.getElementById("confetti");
const confettiCtx = confettiCanvas.getContext("2d");

let confettiPieces = [];

function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}

resizeConfetti();
window.addEventListener("resize", resizeConfetti);

function createConfetti() {
    const colors = [
        "#ffd700",
        "#ffffff",
        "#ff69b4",
        "#00ffff",
        "#ffa500"
    ];

    for (let i = 0; i < 140; i++) {
        confettiPieces.push({
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * -confettiCanvas.height,
            size: Math.random() * 7 + 3,
            speed: Math.random() * 3 + 1,
            color: colors[
                Math.floor(Math.random() * colors.length)
            ],
            rotation: Math.random() * 360
        });
    }

    animateConfetti();
}

function animateConfetti() {
    confettiCtx.clearRect(
        0,
        0,
        confettiCanvas.width,
        confettiCanvas.height
    );

    confettiPieces.forEach(piece => {
        piece.y += piece.speed;
        piece.rotation += 2;

        confettiCtx.save();

        confettiCtx.translate(piece.x, piece.y);
        confettiCtx.rotate(
            piece.rotation * Math.PI / 180
        );

        confettiCtx.fillStyle = piece.color;

        confettiCtx.fillRect(
            -piece.size / 2,
            -piece.size / 2,
            piece.size,
            piece.size
        );

        confettiCtx.restore();

        if (piece.y > confettiCanvas.height) {
            piece.y = -10;
            piece.x = Math.random() * confettiCanvas.width;
        }
    });

    requestAnimationFrame(animateConfetti);
}

// ========================================
// 4. SPECIAL BIRTHDAY MESSAGE
// ========================================

const message = `To Someone Truly Special ❤️

Some people come into our lives and make everything a little more beautiful. You are one of those special people.

Today is not just another day; it's a celebration of YOU! 🎂

Thank you for coming into my life, for being such a wonderful person, and for creating memories that will always be special.

On your birthday, I wish you endless happiness, genuine smiles, beautiful moments, good health, and success in everything you dream of achieving.

May every new day bring you closer to your goals. May your future be brighter than you ever imagined, and may life surprise you with countless reasons to smile.

Never stop believing in yourself. Keep shining, keep growing, and keep being the amazing person you are.

You deserve all the beautiful things life has to offer.

Once again, a very Happy Birthday to my special one! ❤️

May this year become one of the most unforgettable chapters of your life. ✨`;

let messageStarted = false;

surpriseBtn.addEventListener("click", () => {

    if (messageStarted) return;

    messageStarted = true;
    surpriseBox.classList.add("visible");
    surpriseSound.currentTime = 0;
surpriseSound.play().catch(error => console.log(error));

    typedMessage.textContent = "";

    const letters = Array.from(message);
    let index = 0;

    function typeLetter() {
        if (index < letters.length) {
            typedMessage.textContent += letters[index];
            index++;

            setTimeout(typeLetter, 35);
        }
    }

    typeLetter();

    launchFirework();
});

// ========================================
// 5. BACKGROUND MUSIC
// ========================================

// ========================================
// BACKGROUND MUSIC
// ========================================

musicBtn.addEventListener("click", () => {

    if (backgroundSound.paused) {

        backgroundSound.play()
            .then(() => {
                musicBtn.textContent = "Pause Music";
            })
            .catch(error => {
                console.log("Music error:", error);
            });

    } else {

        backgroundSound.pause();
        musicBtn.textContent = "Play Music";

    }
});

// ========================================
// 6. MAKE A WISH - BLOW OUT CANDLES
// ========================================

const wishBtn = document.getElementById("wishBtn");
const wishMessage = document.getElementById("wishMessage");

wishBtn.addEventListener("click", () => {
        cakeSound.currentTime = 0;
    cakeSound.play().catch(error => {
        console.log("Cake sound error:", error);
    });

    const flames = document.querySelectorAll(".flame");

    flames.forEach(flame => {
        flame.classList.add("blown-out");
    });

    wishMessage.textContent =
        "Your wish is ready to shine! May all your dreams come true. ✨";

    wishBtn.textContent = "WISH MADE ❤️";
    wishBtn.disabled = true;

    launchFirework();
});

// ========================================
// 7. MAGICAL GIFT BOX OPENING
// ========================================

const giftBox = document.getElementById("giftBox");
const openGiftBtn = document.getElementById("openGiftBtn");
const giftMessage = document.getElementById("giftMessage");

openGiftBtn.addEventListener("click", () => {
giftSound.currentTime = 0;
giftSound.play().catch(error => console.log(error));

    giftBox.classList.add("open");

    giftMessage.classList.add("show");

    openGiftBtn.textContent = "SURPRISE UNLOCKED ❤️";

    openGiftBtn.disabled = true;

    launchFirework();
    createConfetti();
});
