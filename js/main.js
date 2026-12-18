// Finder burgermenuen og navigationen

const burger = document.querySelector(".burger");
const menu = document.querySelector("#menu");

// Åbner og lukker menuen

burger.addEventListener("click", function () {
  menu.classList.toggle("aaben");

  if (menu.classList.contains("aaben")) {
    burger.textContent = "✕";
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("aria-label", "Luk menu");
  } else {
    burger.textContent = "☰";
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Åbn menu");
  }
});

// Gør sektionerne mindre, når man scroller væk fra dem

const sektioner = document.querySelectorAll(".scroll-effekt");

window.addEventListener("scroll", function () {
  sektioner.forEach(function (sektion) {
    const position = sektion.getBoundingClientRect().top;

    if (position < 0) {
      let stoerrelse = 1 + position / 2000;

      if (stoerrelse < 0.8) {
        stoerrelse = 0.8;
      }

      sektion.style.transform = "scale(" + stoerrelse + ")";
    } else {
      sektion.style.transform = "scale(1)";
    }
  });
});
