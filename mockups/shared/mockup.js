// Shared behavior for the design mockups. Nothing here ships to the real site.
(function () {
  // Signup forms aren't connected to Brevo yet: say so instead of submitting.
  document.querySelectorAll("form[data-mock]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let note = form.querySelector(".mockup-notice");
      if (!note) {
        note = document.createElement("p");
        note.className = "mockup-notice";
        note.setAttribute("role", "status");
        form.appendChild(note);
      }
      note.textContent = "Mockup only: this form isn't connected yet. Nothing was sent.";
    });
  });

  // Draw every chart placeholder on the page.
  document.querySelectorAll("[data-chart='sewer-rate']").forEach((el) => {
    window.VVC.sewerRateChart(el, window.VVC_DATA.sewerRate);
  });
})();
