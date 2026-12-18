const kontaktformular = document.querySelector("#kontaktformular");
const kontaktStatus = document.querySelector("#kontakt-status");

kontaktformular.addEventListener("submit", async function (event) {
  event.preventDefault();

  const knap = kontaktformular.querySelector("button");
  const formularData = new FormData(kontaktformular);

  knap.disabled = true;
  kontaktStatus.textContent = "Sender din besked...";

  try {
    const svar = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        service_id: "INDSÆT-SERVICE-ID",
        template_id: "INDSÆT-TEMPLATE-ID",
        user_id: "INDSÆT-PUBLIC-KEY",
        template_params: Object.fromEntries(formularData),
      }),
    });

    if (!svar.ok) {
      throw new Error("Beskeden kunne ikke sendes");
    }

    kontaktStatus.textContent = "Tak for din besked! Vi vender tilbage hurtigst muligt.";

    kontaktformular.reset();
  } catch (fejl) {
    kontaktStatus.textContent = "Noget gik galt. Prøv igen, eller skriv til info@takingcare.dk.";
  } finally {
    knap.disabled = false;
  }
});
