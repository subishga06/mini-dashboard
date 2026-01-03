// NAVIGATION TOGGLE
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

// MODAL CONTROLS
const modal = document.getElementById("modal");
const openModalBtn = document.getElementById("openModal");
const closeModalBtn = document.getElementById("closeModal");

openModalBtn.addEventListener("click", () => {
  modal.style.display = "block";
  closeModalBtn.focus();
});

closeModalBtn.addEventListener("click", () => {
  modal.style.display = "none";
  openModalBtn.focus();
});

// Close modal with ESC key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    modal.style.display = "none";
  }
});

// DASHBOARD DATA
let statsData = [];

fetch("data.json")
  .then((response) => response.json())
  .then((data) => {
    statsData = data.stats;
    renderCards(statsData);
  })
  .catch(() => {
    console.error("Failed to load data");
  });

// RENDER CARDS
function renderCards(data) {
  const container = document.getElementById("cardContainer");
  container.innerHTML = "";

  data.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card";
    card.tabIndex = 0;
    card.innerHTML = `
      <strong>${item.title}</strong>
      <br />
      <span>${item.value}</span>python -m http.server

    `;
    container.appendChild(card);
  });
}

// SORT BUTTON
const filterBtn = document.getElementById("filterBtn");

filterBtn.addEventListener("click", () => {
  const sortedData = [...statsData].sort((a, b) => b.value - a.value);
  renderCards(sortedData);
});
