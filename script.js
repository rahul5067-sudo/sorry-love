function forgive() {
    document.body.innerHTML = `
        <h1>Yay!!! 😍💖</h1>
        <p>Thank you for forgiving me 🥺<br>I promise I'll never hurt you again ❤️</p>
        <div style="font-size:2em;">I LOVE YOU FOREVER 💞😘</div>
    `;
}

const angryBtn = document.getElementById("angryBtn");

// Move only when mouse tries to hover
angryBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    angryBtn.style.left = x + "px";
    angryBtn.style.top = y + "px";
});

// Floating hearts
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 300);