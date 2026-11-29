const menuBtn = document.getElementById("menu-btn");
const menuBtnWrapper = document.getElementById("menu-btn-wrapper");
const navList = document.getElementById("nav-list");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("opened");
  menuBtnWrapper.classList.toggle("opened");
  nav.classList.toggle("opened");
  navList.classList.toggle("visible");
} )