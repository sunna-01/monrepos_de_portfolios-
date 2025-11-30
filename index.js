const toggle = document.getElementById("menu-toggle");
const nav_ul = document.querySelector("nav ul");

toggle.addEventListener("click", () => {
    nav_ul.classList.toggle("open");
});
