const menuBtn = document.getElementById("hamburger");
const navList = document.getElementById("nav-list");

menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("opened");
  navList.classList.toggle("visible");
} )