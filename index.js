
const gift = document.getElementById("giftArea");
const button = document.getElementById("openButton");
const message = document.getElementById("loveMessage");
const typing = document.getElementById("typing");

let opened = false;

// Open the gift
button.addEventListener("click", () => {

    if (opened) return;

    opened = true;

    gift.classList.add("open");
    button.disabled = true;
    button.textContent = "YOUR SURPRISE IS HERE ❤️";

    // Show romantic message
    setTimeout(() => {
        message.classList.add("show");
        typeMessage("You are my sunshine! ❤️");
    }, 2200);

    // Create floating hearts
    const heartInterval = setInterval(createHeart, 350);

    setTimeout(() => {
        clearInterval(heartInterval);
    }, 12000);
});

// Typing animation
function typeMessage(text) {

    let i = 0;
    typing.textContent = "";

    const interval = setInterval(() => {
        typing.textContent += text.charAt(i);
        i++;

        if (i >= text.length) {
            clearInterval(interval);
        }
    }, 100);
}

// Floating hearts
function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.textContent = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Background stars
for (let i = 0; i < 35; i++) {

    const star = document.createElement("div");

    star.className = "star";
    star.textContent = "✦";

    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";
    star.style.animationDelay = Math.random() * 2 + "s";

    document.getElementById("stars").appendChild(star);
}
