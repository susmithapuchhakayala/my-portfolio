// Typing Animation

const text = "AI & Data Science Student";
let index = 0;

function typingEffect() {
    if (index < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typingEffect, 100);
    }
}

window.onload = function () {
    typingEffect();
};


// Scroll Animation

const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {

    cards.forEach((card) => {

        let position = card.getBoundingClientRect().top;

        let screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }

    });

});


// Welcome Console Message

console.log("Welcome to Susmitha's Animated AI Portfolio 🚀");