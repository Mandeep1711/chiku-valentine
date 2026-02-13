/* SLIDESHOW */
/* MEMORY CAROUSEL */
const items = document.querySelectorAll(".carousel-item");
let currentIndex = 0;

function updateCarousel() {
  items.forEach((item, i) => {
    item.classList.remove("active", "prev", "next");

    if (i === currentIndex) {
      item.classList.add("active");
    } else if (i === (currentIndex - 1 + items.length) % items.length) {
      item.classList.add("prev");
    } else if (i === (currentIndex + 1) % items.length) {
      item.classList.add("next");
    }
  });
}

updateCarousel();

setInterval(() => {
  currentIndex = (currentIndex + 1) % items.length;  
  updateCarousel();
}, 4000);

/* GAME LOGIC */
const surpriseBtn = document.getElementById("surpriseBtn");
const gameSection = document.getElementById("gameSection");
const questionBox = document.getElementById("questionBox");
const optionsBox = document.getElementById("optionsBox");
const nextBtn = document.getElementById("nextBtn");
const finalResult = document.getElementById("finalResult");

surpriseBtn.onclick = () => {
  gameSection.style.display = "block";
  showQuestion();
};

const questions = [
  { q: "Favourite cricket player?", options: ["Dhoni", "Kohli", "Rohit"], a: "Dhoni" },
  { q: "Favourite car?", options: ["Scorpio", "Fortuner", "Creta"], a: "Scorpio" },
  { q: "Who apologises first?", options: ["Me", "You", "Both"], a: "You" },
  { q: "Ideal date?", options: ["NSP Mall", "Cafe", "Home Date"], a: "NSP Mall" },
  { q: "Biggest strength?", options: ["Understanding", "Trust", "Patience"], a: "Understanding" },
  { q: "Who kisses better?", options: ["Me", "You", "Both"], a: "Me" },
  { q: "Tea or coffee together?", options: ["Tea", "Coffee", "Both"], a: "Coffee" },
  { q: "Who loves more?", options: ["Me", "You", "Both"], a: "Both" },
  { q: "Forever together?", options: ["Yes", "Obviously Yes", "Always"], a: "Yes" },
  { q: "Will you marry me?", options: ["Yes", "100% Yes", "Will Think"], a: "Yes" }
];

let current = 0;
let score = 0;
let selected = null;

function showQuestion() {
  const q = questions[current];
  questionBox.textContent = q.q;
  optionsBox.innerHTML = "";
  nextBtn.classList.add("hidden");

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => {
      document.querySelectorAll("#optionsBox button").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selected = opt;
      nextBtn.classList.remove("hidden");
    };
    optionsBox.appendChild(btn);
  });
}

nextBtn.onclick = () => {
  if (selected === questions[current].a) score++;
  selected = null;
  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  let bond =
    score >= 9 ? "💎 Unbreakable Bond" :
    score >= 6 ? "💖 Soulmates Forever" :
    "✨ Crazy in Love";

  questionBox.style.display = "none";
  optionsBox.style.display = "none";
  nextBtn.style.display = "none";

  finalResult.innerHTML = `
    You got ${score} / ${questions.length} correct 💕 <br><br>
    <strong>${bond}</strong><br><br>
    No matter the score… we choose each other ❤️
  `;
}
