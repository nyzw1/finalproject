// main.js

let words = document.querySelectorAll("article strong");
let symbols = "!@#$%^&*()X:J";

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