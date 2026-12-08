// menu open open/close
const menuBtn = document.getElementById("menu-btn");
const menuBtnWrapper = document.getElementById("menu-btn-wrapper");
const navList = document.getElementById("nav-list");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("opened");
  menuBtn.ariaLabel === "Open menu"
    ? menuBtn.setAttribute('aria-label', 'Close menu')
    : menuBtn.setAttribute('aria-label', 'Open menu')
  menuBtn.ariaExpanded === "false"
    ? menuBtn.setAttribute('aria-expanded', 'true')
    : menuBtn.setAttribute('aria-expanded', 'false');
  menuBtnWrapper.classList.toggle("opened");
  nav.classList.toggle("opened");
  navList.classList.toggle("visible");
} )

// carousel navigation
const carousel = document.querySelector(".carousel");

if (carousel) {
  const cards = [...carousel.querySelectorAll(".iconic-card")];

  function moveSlide(direction) {
    const carouselCenter =
      carousel.getBoundingClientRect().left + carousel.clientWidth / 2;

    const currentIndex = cards.reduce((closest, card, index) => {
      const cardCenter =
        card.getBoundingClientRect().left + card.offsetWidth / 2;
      const closestCenter =
        cards[closest].getBoundingClientRect().left +
        cards[closest].offsetWidth / 2;

      return Math.abs(cardCenter - carouselCenter) <
        Math.abs(closestCenter - carouselCenter)
        ? index
        : closest;
    }, 0);

    const nextIndex = Math.max(
      0,
      Math.min(cards.length - 1, currentIndex + direction)
    );
    const card = cards[nextIndex];
    const left =
      carousel.scrollLeft +
      card.getBoundingClientRect().left -
      carousel.getBoundingClientRect().left -
      (carousel.clientWidth - card.offsetWidth) / 2;

    carousel.scrollTo({ left, behavior: "smooth" });
  }

  document.querySelector("[data-carousel-prev]")
    .addEventListener("click", () => moveSlide(-1));
  document.querySelector("[data-carousel-next]")
    .addEventListener("click", () => moveSlide(1));
}