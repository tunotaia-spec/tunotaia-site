// ==============================
// FORMULAIRE → GOOGLE SHEETS
// ==============================

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("songForm");
  const message = document.getElementById("message");
  const submitBtn = form ? form.querySelector("button[type='submit']") : null;

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const data = {
        secret: "TuNotaIA", // 🔑 même clé que dans ton Apps Script
        prenom: form.prenom.value,
        age: form.age.value,
        style: form.style.value,
        description: form.description.value,
        parent: form.parent.value,
        email: form.email.value,
        telephone: form.telephone.value,
      };

      // Feedback UX
      submitBtn.disabled = true;
      submitBtn.textContent = "⏳ Sending...";
      message.textContent = "";
      message.style.color = "#555";

      try {
        await fetch("https://script.google.com/macros/s/AKfycbygG4k_o2iud09NS8xktHHQWchwFRBV04cgS2E2siI6hTzW9KSbT3DaAyhbP7s7FGOnBQ/exec", {
          method: "POST",
          mode: "no-cors",
          body: JSON.stringify(data),
          headers: { "Content-Type": "application/json" },
        });

        message.textContent = "✅ Thank you! Your song has been saved 🎵";
        message.style.color = "green";
        form.reset();
      } catch (error) {
        console.error("Error:", error);
        message.textContent = "❌ Error while sending. Please try again later.";
        message.style.color = "red";
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send my song";
      }
    });
  }

  // ==============================
  // LECTURE AUDIO + ANIMATION
  // ==============================
  const player = document.getElementById('player');
  if (!player) return;

  const buttons = document.querySelectorAll('.btn-play');

  buttons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const src = btn.dataset.audio;
      if (!src) return;

      const absolute = new URL(src, window.location.href).href;
      if (player.src !== absolute) {
        player.src = src;
      }

      try {
        if (!player.paused && player.src === absolute) {
          await player.pause();
          btn.classList.remove('loading');
          btn.textContent = '▶ Écouter';
        } else {
          // Animation de chargement
          btn.classList.add('loading');
          btn.disabled = true;
          btn.textContent = '';

          // Lance la lecture
          await player.play();

          // Réinitialise les autres boutons
          buttons.forEach(b => {
            if (b !== btn) {
              b.classList.remove('loading');
              b.textContent = '▶ Écouter';
              b.disabled = false;
            }
          });

          // Met à jour l'état du bouton actif
          btn.classList.remove('loading');
          btn.textContent = '⏸ Pause';
          btn.disabled = false;

          // Quand la lecture se termine
          player.onended = () => {
            btn.textContent = '▶ Écouter';
            btn.classList.remove('loading');
          };
        }
      } catch (err) {
        console.error('Erreur lecture audio :', err);
        btn.textContent = '▶ Écouter';
        btn.classList.remove('loading');
        btn.disabled = false;
        alert("Impossible de lire l'audio. Vérifie le fichier et la console (F12).");
      }
    });
  });
});
