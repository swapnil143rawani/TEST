const stars = document.getElementById("stars");

// Create stars
for (let i = 0; i < 300; i++) {

    let star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * 100 + "vw";

    star.style.top = Math.random() * 100 + "vh";

    star.style.animationDelay = Math.random() * 3 + "s";

    stars.appendChild(star);

}

// Floating hearts

function createHeart() {

    let heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration = (5 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 9000);

}

setInterval(createHeart, 900);

// Shooting star

function shootingStar() {

    let star = document.createElement("div");

    star.className = "shooting-star";

    document.body.appendChild(star);

    setTimeout(() => star.remove(), 1700);

}

setInterval(shootingStar, 7000);

// Button

document.getElementById("enter").onclick = () => {

    document.body.style.overflowY = "auto";

    window.scrollTo({

        top: window.innerHeight,

        behavior: "smooth"

    });

};

// Photo animation

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("click", () => {

        card.classList.toggle("active");

    });

});

let moonClicks = 0;

document.getElementById("moon").addEventListener("click", () => {

    moonClicks++;

    if (moonClicks == 3) {

        alert("🌙 The moon has a secret...\n\nWhenever you look at the moon...\nRemember I'm looking at the same one. ❤️");

        moonClicks = 0;

    }

});

const reasons = [

    "Your smile makes my day brighter.",

    "Your eyes are beautiful.",

    "You understand people so well.",

    "You make me laugh.",

    "I love talking to you.",

    "You make ordinary moments special.",

    "You care deeply about others.",

    "You're my favorite person.",

    "You always make me feel at home.",

    "I love the way you are."

];

document.getElementById("reasonButton").onclick = () => {

    let random = Math.floor(Math.random() * reasons.length);

    document.getElementById("reasonText").innerHTML = reasons[random];

}

document.getElementById("footprint").onclick = () => {

    alert(

        "🐾 Achievement Unlocked!\n\nLegendary Yeti\n\nI still can't believe I gave you that nickname because I thought your feet were huge. 😂❤️"

    );

}

document.getElementById("finalButton").onclick = () => {

    // Heart rain

    for (let i = 0; i < 250; i++) {

        setTimeout(() => {

            let h = document.createElement("div");

            h.innerHTML = "❤️";

            h.style.position = "fixed";

            h.style.left = Math.random() * 100 + "vw";

            h.style.top = "-50px";

            h.style.fontSize = (15 + Math.random() * 25) + "px";

            h.style.transition = "5s linear";

            document.body.appendChild(h);

            setTimeout(() => {

                h.style.transform = "translateY(120vh)";

                h.style.opacity = 0;

            }, 50);

            setTimeout(() => {

                h.remove();

            }, 5000);

        }, i * 20);

    }

    // Show final message

    setTimeout(() => {

        document.getElementById("endingScreen").style.display = "flex";

    }, 5200);

}

window.onload = () => {

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 1500);

    }, 3000);

}

const music = document.getElementById("music");

const musicBtn = document.getElementById("musicBtn");

let playing = false;

musicBtn.onclick = () => {

    if (!playing) {

        music.play();

        musicBtn.innerHTML = "⏸ Pause Music";

        playing = true;

    }

    else {

        music.pause();

        musicBtn.innerHTML = "🎵 Play Our Song";

        playing = false;

    }

}