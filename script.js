const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  menu.classList.toggle("active");
});

// Close menu after clicking a link (mobile)
const links = document.querySelectorAll("#menu a");

links.forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("active");
  });
});
// Countdown Timer

let countDate = new Date().getTime() + 86400000;

setInterval(() => {
  let now = new Date().getTime();

  let gap = countDate - now;

  let h = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  let m = Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60));

  let s = Math.floor((gap % (1000 * 60)) / 1000);

  document.getElementById("countdown").innerHTML = `${h}h ${m}m ${s}s`;
}, 1000);
