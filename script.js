// Volkswagen showcase interactions
// Includes responsive navigation, category filters, search and remote-photo fallback.

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const filterButtons = document.querySelectorAll(".filter-btn");
const carCards = document.querySelectorAll(".car-card");
const searchInput = document.getElementById("carSearch");
const noResults = document.getElementById("noResults");

let activeFilter = "all";

// Mobile navigation
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Filter and search the vehicle catalogue together.
function filterCars() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  carCards.forEach(card => {
    const matchesCategory =
      activeFilter === "all" || card.dataset.type === activeFilter;
    const matchesSearch = card.dataset.name.toLowerCase().includes(searchTerm);
    const shouldShow = matchesCategory && matchesSearch;

    card.hidden = !shouldShow;
    if (shouldShow) visibleCount += 1;
  });

  noResults.hidden = visibleCount !== 0;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    filterCars();
  });
});

searchInput.addEventListener("input", filterCars);

// The official VW photo URLs are hosted remotely. If one is unavailable,
// show a branded dark fallback instead of a broken-looking empty card.
function checkCarPhoto(card) {
  const imageArea = card.querySelector(".car-image");
  const background = getComputedStyle(imageArea).backgroundImage;
  const match = background.match(/url\\(["']?(.*?)["']?\\)/);

  if (!match || !match[1]) return;

  const photo = new Image();
  photo.onload = () => imageArea.classList.remove("image-fallback");
  photo.onerror = () => imageArea.classList.add("image-fallback");
  photo.src = match[1];
}

carCards.forEach(checkCarPhoto);

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Demo-only test-drive form. No personal data is transmitted or stored.
document.getElementById("testDriveForm").addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const name = form.elements.name.value.trim();
  const model = form.elements.model.value;

  document.getElementById("formMessage").textContent =
    `Thanks, ${name}! Your ${model} test-drive request is ready. This demo does not send it to a dealer.`;

  form.reset();
});
