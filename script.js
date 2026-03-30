// HERO ANIMATION
window.addEventListener("load", () => {
  const title = document.getElementById("title");
  const subtitle = document.getElementById("subtitle");

  title.style.opacity = "1";
  title.style.transform = "translateY(0)";

  setTimeout(() => {
    subtitle.style.opacity = "1";
  }, 800);
});

// SCROLL ANIMATION
const faders = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
  faders.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
});