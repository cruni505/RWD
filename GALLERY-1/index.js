const images = [
  { url: "https://picsum.photos/id/10/800/450", alt: "Forest and lake scenery" },
  { url: "https://picsum.photos/id/15/800/450", alt: "Rocky mountain path" },
  { url: "https://picsum.photos/id/28/800/450", alt: "Forest trees from below" },
  { url: "https://picsum.photos/id/48/800/450", alt: "Valley view at sunset" }
];

let currentIndex = 0;
let currentMode = "swap"; // 'swap' or 'scroll'
let isTransitioning = false;

const gallery = document.getElementById("gallery");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const counter = document.getElementById("counter");

// Swap Mode Elements
const swapImages = document.querySelectorAll(".swap-img");

// Scroll Mode Elements
const scrollTrack = document.querySelector(".scroll-track");

// Initialize Navigation & Event Listeners
document.querySelectorAll('input[name="mode"]').forEach(radio => {
  radio.addEventListener("change", (e) => {
    currentMode = e.target.value;
    gallery.className = `gallery-container mode-${currentMode}`;
    syncModes();
  });
});

prevBtn.addEventListener("click", () => navigate(-1));
nextBtn.addEventListener("click", () => navigate(1));

function updateCounter() {
  counter.textContent = `Image ${currentIndex + 1} of ${images.length}`;
}

// Keep both view systems aligned when changing modes midway
function syncModes() {
  if (currentMode === "swap") {
    swapImages[0].src = images[currentIndex].url;
    swapImages[0].alt = images[currentIndex].alt;
    swapImages[0].classList.add("active");
    swapImages[1].classList.remove("active");
  } else {
    scrollTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
  }
  updateCounter();
}

function navigate(direction) {
  if (isTransitioning) return; // Prevent overlapping inputs during transition
  
  const nextIndex = (currentIndex + direction + images.length) % images.length;
  
  if (currentMode === "swap") {
    performSwapTransition(nextIndex);
  } else {
    performScrollTransition(nextIndex);
  }
}

/**
 * Transition Mode A: Image Swap (Fade out current -> Fade in next)
 */
function performSwapTransition(nextIndex) {
  isTransitioning = true;

  const currentImg = swapImages[0].classList.contains("active") ? swapImages[0] : swapImages[1];
  const nextImg = currentImg === swapImages[0] ? swapImages[1] : swapImages[0];

  // Prepare the off-screen image node
  nextImg.src = images[nextIndex].url;
  nextImg.alt = images[nextIndex].alt;

  // Step 1: Fade out current active image
  currentImg.classList.remove("active");

  // Step 2: Wait for fade-out, then fade in next
  currentImg.addEventListener("transitionend", function handler() {
    currentImg.removeEventListener("transitionend", handler);
    
    nextImg.classList.add("active");
    currentIndex = nextIndex;
    updateCounter();
    isTransitioning = false;
  });
}

/**
 * Transition Mode B: Image Scroll (Slide Track)
 */
function performScrollTransition(nextIndex) {
  currentIndex = nextIndex;
  scrollTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
  updateCounter();
}

