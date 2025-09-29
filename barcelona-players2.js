const positions = [
    {
        top: "20%",
        left: "37.5%",
        height: "70%",
        width: "25%",
        z: 8,
        rotateY: "0deg",
        clip: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
        gray: 0
    },
    {
        top: "24.5%",
        left: "70%",
        height: "61%",
        width: "15%",
        z: 7,
        rotateY: "-30deg",
        clip: "polygon(0 0, 100% 10%, 100% 90%, 0 100%)",
        gray: 100
    },
    {
        top: "32.5%",
        left: "85%",
        height: "45%",
        width: "10%",
        z: 6,
        rotateY: "-45deg",
        clip: "polygon(0 0, 100% 10%, 100% 90%, 0 100%)",
        gray: 100
    },
    {
        top: "37.5%",
        left: "92.5%",
        height: "35%",
        width: "7.5%",
        z: 5,
        rotateY: "-60deg",
        clip: "polygon(0 0, 100% 10%, 100% 90%, 0 100%)",
        gray: 100
    },
    {
        top: "37.5%",
        left: "82.5%",
        height: "35%",
        width: "12.5%",
        z: 4,
        rotateY: "30deg",
        clip: "polygon(0 10%, 100% 0, 100% 100%, 0 90%)",
        gray: 100
    },
    {
        top: "41.5%",
        left: "67.5%",
        height: "27.5%",
        width: "15%",
        z: 3,
        rotateY: "30deg",
        clip: "polygon(0 10%, 100% 0, 100% 100%, 0 90%)",
        gray: 100
    },
    {
        top: "45%",
        left: "52%",
        height: "21%",
        width: "12.5%",
        z: 2,
        rotateY: "0deg",
        clip: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
        gray: 100
    },
    {
        top: "45%",
        left: "35.5%",
        height: "21%",
        width: "12.5%",
        z: 2,
        rotateY: "0deg",
        clip: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
        gray: 100
    },
    {
        top: "41.5%",
        left: "17.5%",
        height: "27.5%",
        width: "15%",
        z: 3,
        rotateY: "-30deg",
        clip: "polygon(0 0, 100% 10%, 100% 90%, 0 100%)",
        gray: 100
    },
    {
        top: "37.5%",
        left: "5%",
        height: "35%",
        width: "12.5%",
        z: 4,
        rotateY: "-30deg",
        clip: "polygon(0 0, 100% 10%, 100% 90%, 0 100%)",
        gray: 100
    },
    {
        top: "37.5%",
        left: "0%",
        height: "35%",
        width: "7.5%",
        z: 5,
        rotateY: "60deg",
        clip: "polygon(0 10%, 100% 0, 100% 100%, 0 90%)",
        gray: 100
    },
    {
        top: "32.5%",
        left: "5%",
        height: "45%",
        width: "10%",
        z: 6,
        rotateY: "45deg",
        clip: "polygon(0 10%, 100% 0, 100% 100%, 0 90%)",
        gray: 100
    },
    {
        top: "24.5%",
        left: "15%",
        height: "61%",
        width: "15%",
        z: 7,
        rotateY: "30deg",
        clip: "polygon(0 10%, 100% 0, 100% 100%, 0 90%)",
        gray: 100
    }
];

// VARIABLES for dynamic styling
let currentIndex = 0;
const cards = document.querySelectorAll(".cards");
const totalCards = cards.length;

function renderCards() {
  cards.forEach((card, i) => {
    const state = positions[(i + currentIndex) % positions.length];
    card.style.top = state.top;
    card.style.left = state.left;
    card.style.height = state.height;
    card.style.width = state.width;
    card.style.zIndex = state.z;
    card.style.transform = `rotateY(${state.rotateY})`;
    card.style.clipPath = state.clip;
    card.style.filter = `grayscale(${state.gray})`;
  });
}

// BUTTONS wiring up
const prevBtn = document.getElementById("prev-b");
const nextBtn = document.getElementById("next-b");

if (prevBtn && nextBtn) {
  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + positions.length) % positions.length;
    renderCards();
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % positions.length;
    renderCards();
  });
}


document.addEventListener("DOMContentLoaded", () => {
  if (cards.length === 0) {
    console.warn("No card elements found.");
  } else {
    renderCards();
  }
});