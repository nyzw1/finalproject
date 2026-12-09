// main.js

let words = document.querySelectorAll("article strong");
let letters = "!@#$%^&*()X:J";

let newWords = [
    "relax",
    "ten",
    "voluntary",
    "returned",
    "from",
    "drop",
    "upgrading",
    "celebrated",
    "thanked",
    "natural",
    "fixed production",
    "can",
    "breathing easier",
    "on vacation",
    "removed"
];

words.forEach(function(word, index) {
    let paragraph = word.parentElement;

    paragraph.addEventListener("mouseover", function() {
        if (word.classList.contains("glitched")) {
            return;

        }

        word.classList.add("glitched");
        glitch(word, newWords[index]);

    });
});

function glitch(word, newWord) {
    let iteration = 0;

    let interval = setInterval(function() {
        word.innerText = newWord
            .split("")
            .map(function(letter, index) {
                if (index < iteration) {
                    return newWord[index];
                }

                return letters[randomNumber(0, letters.length - 1)];
            })
            .join("");

        if (iteration >= newWord.length) {
            clearInterval(interval);
        }

        iteration += 1 / 3;
    }, 30);
}

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}