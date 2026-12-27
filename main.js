// Dock magnification, petting the dachshund, and the Wachmacher cup.
const dock = document.getElementById("dock");
const icons = [...dock.querySelectorAll("a")];
const calm = matchMedia("(prefers-reduced-motion: reduce)");

dock.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse" || calm.matches) return;
  for (const icon of icons) {
    const box = icon.parentElement.getBoundingClientRect();
    const distance = Math.hypot(event.clientX - box.x - box.width / 2, event.clientY - box.y - box.height / 2);
    icon.style.setProperty("--s", 1 + 0.28 * Math.max(0, 1 - distance / (box.width * 1.8)));
  }
});
dock.addEventListener("pointerleave", () => icons.forEach((icon) => icon.style.removeProperty("--s")));

const dog = document.getElementById("dog");
const woof = document.getElementById("woof");
let timer;
document.getElementById("pet").addEventListener("click", () => {
  woof.textContent = "Wuff!";
  dog.classList.add("happy");
  clearTimeout(timer);
  timer = setTimeout(() => dog.classList.remove("happy"), 1600);
});

const cup = document.getElementById("cup");
cup.addEventListener("click", () => {
  const awake = cup.getAttribute("aria-pressed") !== "true";
  cup.setAttribute("aria-pressed", awake);
  document.getElementById("cup-text").textContent = awake ? "Dein Mac bleibt wach." : "Dein Mac darf schlafen.";
});
