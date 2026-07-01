// =========================
// Dark / Light Mode
// =========================

const theme = document.getElementById("theme");

theme.addEventListener("click", () => {

document.body.classList.toggle("dark");

if (document.body.classList.contains("dark")) {
theme.textContent = "☀️";
} else {
theme.textContent = "🌙";
}

});


// =========================
// Loading Screen
// =========================

window.addEventListener("load", () => {

const loader = document.getElementById("loader");

setTimeout(() => {

loader.classList.add("hide");

setTimeout(() => {

loader.style.display = "none";

}, 600);

}, 1800);

});


// =========================
// Logo Hover Animation
// =========================

const logo = document.querySelector(".logo");

logo.addEventListener("mousemove", () => {

logo.style.transform = "scale(1.08) rotate(3deg)";

});

logo.addEventListener("mouseleave", () => {

logo.style.transform = "scale(1) rotate(0deg)";

});


// =========================
// Buttons Hover Effect
// =========================

const buttons = document.querySelectorAll("nav a");

buttons.forEach(btn => {

btn.addEventListener("mouseenter", () => {

btn.style.transform = "translateY(-4px) scale(1.05)";

});

btn.addEventListener("mouseleave", () => {

btn.style.transform = "translateY(0) scale(1)";

});

});