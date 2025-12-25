(() => {
  // Footer year
  const yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const btn = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (btn && nav) {
    btn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Contact form UX (works with Formspree or fallback mailto)
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  if (form) {
    form.addEventListener("submit", async (e) => {
      // If user didn't replace Formspree URL, fallback to mailto
      const action = form.getAttribute("action") || "";
      const usesFormspree =
        action.includes("formspree.io") && !action.includes("YOUR_FORM_ID");

      if (!usesFormspree) {
        e.preventDefault();

        const name = document.getElementById("name")?.value?.trim() || "";
        const email = document.getElementById("email")?.value?.trim() || "";
        const topic = document.getElementById("topic")?.value || "";
        const industry = document.getElementById("industry")?.value || "";
        const message = document.getElementById("message")?.value?.trim() || "";

        const subject = encodeURIComponent(
          `Upit - ${topic || "Daily Drive Technologies"}`
        );
        const body = encodeURIComponent(
          `Ime/Firma: ${name}\nEmail: ${email}\nTema: ${topic}\nIndustrija: ${industry}\n\nPoruka:\n${message}`
        );

        // Zameni email adresu po potrebi
        window.location.href = `mailto:hello@daily-drive.tech?subject=${subject}&body=${body}`;
        if (status)
          status.textContent =
            "Otvoren je email klijent. Pošalji poruku odatle.";
        return;
      }

      // For Formspree: optional nicer message without leaving the page
      e.preventDefault();
      const formData = new FormData(form);

      try {
        const res = await fetch(action, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });

        if (res.ok) {
          form.reset();
          if (status)
            status.textContent =
              "Hvala! Poruka je poslata. Javljamo se uskoro.";
        } else {
          if (status)
            status.textContent =
              "Ups—nije uspelo slanje. Pokušaj ponovo ili pošalji email direktno.";
        }
      } catch {
        if (status)
          status.textContent =
            "Greška u mreži. Pokušaj ponovo ili pošalji email direktno.";
      }
    });
  }
})();
