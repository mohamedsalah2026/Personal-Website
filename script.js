alert("👋 Welcome to my portfolio!\nExplore my projects, skills, and mini games 🚀");
const backToTopButton = document.getElementById("backToTop");


window.onscroll = function () {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }
};


backToTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth" //translation
    });
});
const scrollElements = document.querySelectorAll(".scroll-element");

const elementInView = (el, offset = 0) => {
    const elementTop = el.getBoundingClientRect().top;
    return elementTop <= (window.innerHeight - offset);
};

const displayScrollElement = (el) => {
    el.classList.add("visible");
};

const hideScrollElement = (el) => {
    el.classList.remove("visible");
};

const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el, 100)) {
            displayScrollElement(el);
        } else {
            hideScrollElement(el);
        }
    });
};

window.addEventListener("scroll", handleScrollAnimation);
const canvas = document.getElementById("snakeGame");
const ctx = canvas.getContext("2d");

let box = 20;
let snake = [{ x: 200, y: 200 }];
let food = { x: 100, y: 100 };
let dx = box;

document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") dx = -box;
    if (e.key === "ArrowRight") dx = box;
});

