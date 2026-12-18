// EmailJS (sender idéerne til brugeren og leadet til Taking Care). Find de tre værdier i dit EmailJS-dashboard.
    const EMAILJS_SERVICE_ID = "service_aymmgxe";
    const EMAILJS_TEMPLATE_ID = "template_9qfomgt";
    const EMAILJS_LEAD_TEMPLATE_ID = "template_g6vbw0q"; // mail til info@takingcare.dk
    const EMAILJS_PUBLIC_KEY = "7WxPsIvYbH9U6CHWf";

    const QUESTIONS = [
      {
        key: "profile",
        header: "01 / 06 — HVEM ER DU?",
        title: "Hvad laver du?",
        options: [
          ["artist", "Artist / musiker"],
          ["brand", "Brand / virksomhed"],
          ["personal", "Personlig profil"],
        ],
      },
      {
        key: "goal",
        header: "02 / 06 — HVAD VIL DU?",
        title: "Hvad vil du gerne opnå?",
        options: [
          ["discover", "Blive opdaget af flere"],
          ["community", "Skabe stærkere relationer"],
          ["sell", "Sælge mit produkt eller min ydelse"],
          ["trust", "Blive taget mere seriøst"],
        ],
      },
      {
        key: "style",
        header: "03 / 06 — HVORDAN?",
        title: "Hvad har du mest lyst til?",
        options: [
          ["story", "Fortælle en historie"],
          ["fun", "Lave noget sjovt og uventet"],
          ["behind", "Vise det, der foregår bag kulissen"],
          ["learn", "Lære andre noget"],
        ],
      },
      {
        key: "format",
        header: "04 / 06 — FORMAT",
        title: "Hvad er nemmest for dig at lave?",
        options: [
          ["video", "Korte videoer"],
          ["photo", "Billeder"],
          ["text", "Tekst"],
          ["live", "Live eller lange optagelser"],
        ],
      },
      {
        key: "effort",
        header: "05 / 06 — TID",
        title: "Hvor meget tid har du?",
        options: [
          ["quick", "Højst 10 minutter"],
          ["medium", "Omkring en time"],
          ["big", "Jeg vil gerne lave noget større"],
        ],
      },
      {
        key: "face",
        header: "06 / 06 — DIG",
        title: "Hvor meget vil du selv være med?",
        options: [
          ["face", "Jeg vil gerne være i billedet"],
          ["voice", "Kun min stemme"],
          ["hidden", "Jeg vil helst holde mig udenfor"],
        ],
      },
    ];

    const INTROS = {
      artist: "Tre idéer, der passer til dig som artist. Tilpas dem, så de lyder som dig.",
      brand: "Tre idéer, der passer til jeres brand. Tilpas dem, så de lyder som jer.",
      personal: "Tre idéer, der passer til din profil. Tilpas dem, så de lyder som dig.",
    };

    const ORDER = ["story", "fun", "behind", "learn"];
    const SECOND = { discover: "fun", community: "story", sell: "learn", trust: "behind" };

    // Kerneidéer: profil → stil → to varianter
    const CORES = {
      artist: {
        story: [
          { t: "Sangen, du næsten ikke udgav", h: "Jeg var faktisk tæt på at slette den her sang.", a: "Vis en gammel demo, fortæl hvad der holdt dig tilbage, og lad folk høre resultatet." },
          { t: "Den mærkeligste inspiration", h: "Den her sang startede et ret mærkeligt sted.", a: "Fortæl om en uventet ting, person eller situation, der inspirerede et nummer." },
        ],
        fun: [
          { t: "Samme sang, mærkeligt sted", h: "Hvad hvis den her sang lød helt anderledes?", a: "Spil et kort stykke af et nummer på et uventet instrument eller på et skævt sted." },
          { t: "Du vælger næste cover", h: "Jeg spiller det, I stemmer på.", a: "Giv to eller tre forslag, og lav næste opslag med det, der vinder." },
        ],
        behind: [
          { t: "Fra idé til færdigt nummer", h: "Sådan blev den her sang til.", a: "Vis første idé, demo og den færdige version efter hinanden." },
          { t: "Lige før vi går på", h: "Sådan ser det ud, lige før en koncert.", a: "Vis lydprøven, nervøsiteten og de små ting bag scenen." },
        ],
        learn: [
          { t: "Det jeg ville ønske, jeg havde vidst", h: "Det her ville jeg gerne have vidst som nybegynder.", a: "Vis ét konkret trick fra dit musikliv, og forklar, hvorfor det virker for dig." },
          { t: "Sådan starter jeg en sang", h: "Jeg starter næsten altid det samme sted.", a: "Vis dit første skridt, når du skriver, og hvad du gør, når du går i stå." },
        ],
      },
      brand: {
        story: [
          { t: "Den første version", h: "Det her var faktisk vores første forsøg.", a: "Vis en prototype, en fejl eller en gammel idé, og fortæl, hvad I lærte." },
          { t: "Mennesket bag produktet", h: "Der er en person bag det her, som du måske ikke kender.", a: "Lad en fra virksomheden fortælle om en lille, uventet del af sit arbejde." },
        ],
        fun: [
          { t: "Kan du gætte, hvad det er?", h: "Kan du gætte, hvad det her bliver til?", a: "Vis et nærbillede eller en halvfærdig del, og afslør resultatet til sidst." },
          { t: "Vi kan ikke blive enige", h: "Vi er uenige herinde. Hjælp os.", a: "Vis to varianter af noget, og lad følgerne stemme." },
        ],
        behind: [
          { t: "Detaljen, ingen lægger mærke til", h: "Det her er en detalje, de fleste aldrig opdager.", a: "Vis en særlig detalje, og fortæl, hvorfor den blev lavet sådan." },
          { t: "En helt almindelig tirsdag", h: "Sådan ser en almindelig dag ud hos os.", a: "Vis fem små øjeblikke fra dagen, uden at stille dem op." },
        ],
        learn: [
          { t: "Sådan vælger du det rigtige", h: "Der er tre ting, du bør kigge efter.", a: "Giv tre konkrete tips til at vælge, også hvis det ikke er jer, de ender med at vælge." },
          { t: "Den fejl, vi ser mest", h: "Det her går galt oftere, end du tror.", a: "Forklar en almindelig fejl, og hvordan man undgår den." },
        ],
      },
      personal: {
        story: [
          { t: "Det, jeg har ændret mening om", h: "Jeg troede faktisk, at jeg skulle gøre det på en helt anden måde.", a: "Fortæl om en holdning eller vane, du har ændret, og hvad der fik dig til det." },
          { t: "En tanke fra ugen", h: "Jeg har tænkt over noget, jeg ikke havde regnet med at sige højt.", a: "Fortæl om én konkret tanke. Brug et eksempel, og drop den tvungne morale." },
        ],
        fun: [
          { t: "Ting jeg var sikker på", h: "Jeg var overbevist om det her i mange år.", a: "Tag tre små ting, du har taget fejl af, og fortæl dem med et smil." },
          { t: "Hjælp mig, jeg aner det ikke", h: "Jeg har et spørgsmål, jeg ikke selv kan svare på.", a: "Stil et spørgsmål, du selv er i tvivl om, og se, hvad andre siger." },
        ],
        behind: [
          { t: "Det ser lettere ud, end det er", h: "Det her er den del, man normalt ikke ser.", a: "Vis en udfordring eller et besværligt øjeblik fra dit arbejde eller din hverdag." },
          { t: "Mit skrivebord lige nu", h: "Det her er, hvad jeg faktisk arbejder på.", a: "Vis dit rodede skrivebord eller setup, og fortæl, hvad der er i gang." },
        ],
        learn: [
          { t: "Det har jeg lært i år", h: "Tre ting, jeg har lært det seneste år.", a: "Vælg tre små ting fra dit eget liv eller arbejde, og fortæl dem helt konkret." },
          { t: "Sådan gør jeg det i praksis", h: "Sådan gør jeg det faktisk.", a: "Vis en vane eller metode, du bruger, og hvordan den ser ud på en helt almindelig dag." },
        ],
      },
    };

    // Små tilføjelser, der tilpasser idéen til dine svar
    const MODS = {
      format: {
        video: "Optag det som en kort video på under et minut.",
        photo: "Lav det som tre til fem billeder med korte tekster.",
        text: "Skriv det som et opslag på fem til otte linjer.",
        live: "Tag det live, eller optag det i ét stræk uden at klippe.",
      },
      face: {
        face: "Vær selv med i billedet, det gør det mere personligt.",
        voice: "Brug kun din stemme, og vis det, du taler om.",
        hidden: "Hold dig selv udenfor billedet, og lad tingene tale.",
      },
      effort: {
        quick: "Det kan laves på omkring ti minutter.",
        medium: "Sæt en time af, så du kan prøve et par gange.",
        big: "Planlæg det som en lille produktion, gerne med en, der hjælper dig.",
      },
      goal: {
        discover: "Sørg for, at første sætning får folk til at stoppe op.",
        community: "Slut med et spørgsmål, og svar på kommentarerne.",
        sell: "Afslut med ét klart næste skridt, fx hvor man kan købe eller booke.",
        trust: "Vær konkret og ærlig om det, du ved, så folk kan mærke erfaringen.",
      },
    };

    // Vælger tre idéer ud fra alle seks svar
    function pickIdeas() {
      const v = (k) => answers[k].value;
      const p = v("profile"),
        g = v("goal"),
        s = v("style"),
        f = v("format"),
        e = v("effort"),
        c = v("face");
      let s2 = SECOND[g];
      if (s2 === s) s2 = ORDER[(ORDER.indexOf(s) + 1) % ORDER.length];
      const n = (Object.keys(MODS.format).indexOf(f) + Object.keys(MODS.effort).indexOf(e)) % 2;
      const picks = [CORES[p][s][n], CORES[p][s][1 - n], CORES[p][s2][n]];
      const extras = [[MODS.format[f]], f === "text" ? [MODS.effort[e]] : [MODS.face[c], MODS.effort[e]], [MODS.goal[g]]];
      return picks.map((x, i) => ({ title: x.t, hook: x.h, action: x.a, extra: extras[i].join(" ") }));
    }

    let leadData = { name: "", email: "", company: "" };
    let answers = {};
    let currentIdeas = [];

    // Bygger spørgsmålsskærmene
    const host = document.getElementById("questionsHost");
    QUESTIONS.forEach((q, i) => {
      const back = i === 0 ? "screenForm" : "q" + (i - 1);
      const section = document.createElement("section");
      section.className = "screen";
      section.id = "q" + i;
      section.innerHTML =
        '<div class="question"><div class="question-header">' +
        q.header +
        "</div><h2>" +
        q.title +
        "</h2>" +
        '<div class="options">' +
        q.options.map((o) => '<button class="option" data-value="' + o[0] + '">' + o[1] + "</button>").join("") +
        "</div></div>" +
        '<div class="nav-buttons"><button class="btn-back" data-back="' +
        back +
        '">← Tilbage</button></div>';
      host.appendChild(section);

      section.querySelectorAll(".option").forEach((btn) => {
        btn.addEventListener("click", () => {
          section.querySelectorAll(".option").forEach((b) => b.classList.remove("selected"));
          btn.classList.add("selected");
          answers[q.key] = { question: q.title, value: btn.dataset.value, label: btn.textContent.trim() };
          setTimeout(() => (i < QUESTIONS.length - 1 ? goToScreen("q" + (i + 1)) : showResults()), 300);
        });
      });
      section.querySelector(".btn-back").addEventListener("click", (e) => goToScreen(e.currentTarget.dataset.back));
    });

    function goToScreen(id) {
      document.querySelectorAll(".tc-playground-isolated .screen").forEach((s) => s.classList.remove("active"));
      const t = document.getElementById(id);
      if (t) t.classList.add("active");
    }

    function sendEmailJS(templateId, params) {
      return fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: templateId,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: params,
        }),
      });
    }

    // Sender navn, mail, svar og idéer til info@takingcare.dk
    function sendLead(answersText, ideasText) {
      return sendEmailJS(EMAILJS_LEAD_TEMPLATE_ID, {
        name: leadData.name,
        email: leadData.email,
        company: leadData.company || "-",
        answers: answersText,
        ideas: ideasText,
      }).catch(() => {});
    }

    const answersAsText = () =>
      QUESTIONS.map((q) => (answers[q.key] ? q.title + " → " + answers[q.key].label : ""))
        .filter(Boolean)
        .join("\n");
    const ideasAsText = () => currentIdeas.map((i, n) => n + 1 + ". " + i.title + '\n   Hook: "' + i.hook + '"\n   Sådan gør du: ' + i.action + "\n   Tilpasset dig: " + i.extra).join("\n\n");

    function showResults() {
      currentIdeas = pickIdeas();
      document.getElementById("resultsIntro").textContent = INTROS[answers.profile.value];
      document.getElementById("ideasList").innerHTML = currentIdeas
        .map(
          (i, n) =>
            '<div class="idea"><div class="idea-num">0' +
            (n + 1) +
            " / CONTENT IDÉ</div><h3>" +
            i.title +
            "</h3>" +
            '<p><strong>Hook:</strong> "' +
            i.hook +
            '"</p><p><strong>Sådan gør du:</strong> ' +
            i.action +
            "</p><p><strong>Tilpasset dig:</strong> " +
            i.extra +
            "</p></div>",
        )
        .join("");
      document.getElementById("sendEmail").value = leadData.email;
      document.getElementById("sendStatus").textContent = "";
      document.getElementById("sendBtn").disabled = false;

      // Send alle svar til Taking Care
      sendLead(answersAsText(), ideasAsText());

      goToScreen("screenResults");
    }

    function submitLead() {
      const nameInput = document.getElementById("userName");
      const emailInput = document.getElementById("userEmail");
      const error = document.getElementById("formError");
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();

      if (!name) {
        error.textContent = "Skriv dit navn.";
        nameInput.focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        error.textContent = "Skriv en gyldig e-mailadresse.";
        emailInput.focus();
        return;
      }
      error.textContent = "";

      leadData.name = name;
      leadData.email = email;
      leadData.company = document.getElementById("userCompany").value.trim();

      goToScreen("q0");
    }

    document.getElementById("startBtn").addEventListener("click", () => goToScreen("screenForm"));
    document.getElementById("leadBtn").addEventListener("click", submitLead);
    document.querySelectorAll("#leadForm .input-field").forEach((f) => {
      f.addEventListener("keydown", (e) => {
        if (e.key === "Enter") submitLead();
      });
    });

    document.getElementById("retryBtn").addEventListener("click", () => {
      answers = {};
      document.querySelectorAll(".tc-playground-isolated .option").forEach((b) => b.classList.remove("selected"));
      goToScreen("q0");
    });

    // Send idéerne til brugerens egen mail
    document.getElementById("sendBtn").addEventListener("click", function () {
      const input = document.getElementById("sendEmail");
      const status = document.getElementById("sendStatus");
      const btn = this;
      const email = input.value.trim();

      status.className = "status";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.textContent = "Skriv en gyldig e-mailadresse.";
        return;
      }

      if ([EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY].some((v) => v.startsWith("DIT_") || v.startsWith("DIN_"))) {
        status.textContent = "EmailJS er ikke sat op i koden endnu (Service ID, Template ID og Public Key mangler).";
        return;
      }

      btn.disabled = true;
      status.textContent = "Sender...";

      fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            to_email: email,
            name: leadData.name,
            ideas: ideasAsText(),
            answers: answersAsText(),
          },
        }),
      })
        .then((r) => {
          if (!r.ok)
            return r.text().then((t) => {
              throw new Error(t);
            });
          status.textContent = "Sendt! Tjek din indbakke (og evt. spam).";
          status.className = "status ok";
        })
        .catch((err) => {
          console.error("EmailJS fejl:", err);
          status.textContent = "Noget gik galt: " + (err && err.message ? err.message : "ukendt fejl") + " Prøv igen om lidt.";
          btn.disabled = false;
        });
    });
