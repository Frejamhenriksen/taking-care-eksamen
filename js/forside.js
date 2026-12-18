// Karussel med udvalgte cases

// Karussel med udvalgte cases

const telefonContainer = document.querySelector(".telefon-container");
const forrige = document.querySelector("#forrige");
const naeste = document.querySelector("#naeste");
const pauseKnap = document.querySelector("#pause-karussel");

if (telefonContainer) {
  let skifter = false;

  function flytTelefoner(retning) {
    if (skifter) return;

    skifter = true;

    const telefoner = telefonContainer.querySelectorAll(".telefon");
    const placeringer = [];

    // Gemmer telefonernes placering og synlighed

    telefoner.forEach(function (telefon) {
      placeringer.push({
        position: telefon.offsetLeft,
        synlig: telefon.offsetWidth > 0,
      });
    });

    // Flytter den yderste telefon

    let yderste;

    if (retning === "naeste") {
      yderste = telefonContainer.firstElementChild;
      telefonContainer.appendChild(yderste);
    } else {
      yderste = telefonContainer.lastElementChild;
      telefonContainer.prepend(yderste);
    }

    // Animerer de synlige telefoner

    telefoner.forEach(function (telefon, index) {
      const varSynlig = placeringer[index].synlig;
      const erSynlig = telefon.offsetWidth > 0;

      if (!erSynlig) return;

      if (telefon === yderste || !varSynlig) {
        // Nye telefoner toner frem på deres plads

        telefon.animate([{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1 }], {
          duration: 1000,
        });
      } else {
        // Synlige telefoner glider til deres nye plads

        const afstand = placeringer[index].position - telefon.offsetLeft;

        telefon.animate([{ translate: afstand + "px 0" }, { translate: "0px 0" }], {
          duration: 1000,
          easing: "ease-in-out",
        });
      }
    });

    setTimeout(function () {
      skifter = false;
    }, 1000);
  }

  function naesteVideo() {
    flytTelefoner("naeste");
  }

  function forrigeVideo() {
    flytTelefoner("forrige");
  }

  // Manuel navigation

  naeste.addEventListener("click", naesteVideo);
  forrige.addEventListener("click", forrigeVideo);

  // Automatisk skift hvert sjette sekund

  let automatisk = setInterval(naesteVideo, 6000);

  // Pause og start

  pauseKnap.addEventListener("click", function () {
    if (automatisk) {
      clearInterval(automatisk);
      automatisk = null;
      pauseKnap.textContent = "Start";
    } else {
      automatisk = setInterval(naesteVideo, 6000);
      pauseKnap.textContent = "Pause";
    }
  });
}
