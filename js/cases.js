// Videoer i case-galleriet

const caseKort = document.querySelectorAll(".case-kort");

const mobil = window.matchMedia("(max-width: 900px)");
const reduceret = window.matchMedia("(prefers-reduced-motion: reduce)");

// Afspil alle videoer

function afspilAlle() {
  if (reduceret.matches) return;

  caseKort.forEach(function (kort) {
    kort
      .querySelector("video")
      .play()
      .catch(function () {});
  });
}

// Afspil kun den valgte video

function afspilVideo(aktivtKort) {
  caseKort.forEach(function (kort) {
    const video = kort.querySelector("video");

    if (kort === aktivtKort && !reduceret.matches) {
      video.play().catch(function () {});
    } else {
      video.pause();
    }
  });
}

// Desktop - hover

caseKort.forEach(function (kort) {
  kort.addEventListener("mouseenter", function () {
    if (!mobil.matches) {
      afspilVideo(kort);
    }
  });

  kort.addEventListener("mouseleave", function () {
    if (!mobil.matches) {
      afspilAlle();
    }
  });

  kort.addEventListener("focus", function () {
    if (!mobil.matches) {
      afspilVideo(kort);
    }
  });

  kort.addEventListener("blur", function () {
    if (!mobil.matches) {
      afspilAlle();
    }
  });
});

// Mobil - afspil den synlige case

function mobilCases() {
  if (!mobil.matches) return;

  let aktivCase = null;

  caseKort.forEach(function (kort) {
    const placering = kort.getBoundingClientRect();

    if (placering.top < window.innerHeight * 0.45 && placering.bottom > window.innerHeight * 0.45) {
      aktivCase = kort;
    }
  });

  afspilVideo(aktivCase);
}

// Start videoer

function startCases() {
  if (mobil.matches) {
    mobilCases();
  } else {
    afspilAlle();
  }
}

window.addEventListener("scroll", mobilCases);
window.addEventListener("resize", startCases);

startCases();
