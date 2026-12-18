// Sidemenu på Services

const serviceSektioner = document.querySelectorAll(".service-detaljer");
const serviceLinks = document.querySelectorAll(".service-menu a");

window.addEventListener("scroll", function () {
  serviceSektioner.forEach(function (sektion) {
    const placering = sektion.getBoundingClientRect();

    if (placering.top <= 200 && placering.bottom > 200) {
      serviceLinks.forEach(function (link) {
        link.classList.remove("aktiv");

        if (link.getAttribute("href") === "#" + sektion.id) {
          link.classList.add("aktiv");
        }
      });
    }
  });
});
