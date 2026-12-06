/* =========================
   INSTALLATION SUR LE TÉLÉPHONE (PWA) — TRILO
   - Android / Chrome / Edge : bouton « Installer » (événement beforeinstallprompt)
   - iPhone / iPad (Safari) : Apple ne permet pas le bouton, on explique « Partager → Sur l'écran d'accueil »
   Ne s'affiche jamais si l'app est déjà installée, et se tait 30 jours si on la ferme.
========================= */
(function () {
  "use strict";
  const CLE = "triloPwaFerme";
  const L = (fr, en) => { try { return localStorage.getItem("triloLangue") === "en" ? en : fr; } catch (e) { return fr; } };
  const lire = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
  }

  const installee = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const ua = navigator.userAgent || "";
  const estIOS = /iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const estSafariIOS = estIOS && /safari/i.test(ua) && !/crios|fxios|edgios|opios/i.test(ua);
  let invite = null;

  function ferme30j() { const t = parseInt(lire(CLE) || "0", 10); return t && Date.now() - t < 30 * 864e5; }
  function retirer() { const b = document.getElementById("pwaBanniere"); if (b) b.remove(); }

  function afficher(mode) {
    if (installee() || ferme30j() || document.getElementById("pwaBanniere")) return;
    const b = document.createElement("div");
    b.id = "pwaBanniere"; b.className = "pwa-banniere"; b.setAttribute("role", "dialog");
    const texte = mode === "ios"
      ? L("📲 Installe Trilo : touche <strong>Partager</strong> (le carré avec la flèche) puis <strong>« Sur l'écran d'accueil »</strong>.",
          "📲 Install Trilo: tap <strong>Share</strong> (the square with an arrow) then <strong>“Add to Home Screen”</strong>.")
      : L("📲 Installe Trilo sur ton téléphone pour l'ouvrir comme une vraie appli.", "📲 Install Trilo on your phone to open it like a real app.");
    b.innerHTML = `<span class="pwa-texte">${texte}</span>` +
      (mode === "ios" ? "" : `<button type="button" id="pwaInstaller" class="pwa-btn">${L("Installer", "Install")}</button>`) +
      `<button type="button" id="pwaFermer" class="pwa-x" aria-label="${L("Fermer", "Close")}">✕</button>`;
    document.body.appendChild(b);
    document.getElementById("pwaFermer").addEventListener("click", () => { ecrire(CLE, String(Date.now())); retirer(); });
    const bi = document.getElementById("pwaInstaller");
    if (bi) bi.addEventListener("click", async () => {
      if (!invite) return retirer();
      invite.prompt();
      try { await invite.userChoice; } catch (e) {}
      invite = null; retirer();
    });
  }

  // On attend que le tutoriel de première visite soit passé, pour ne pas empiler les fenêtres
  function quandCalme(fn) {
    const essai = () => { if (document.getElementById("tutoOverlay") || document.querySelector(".tuto-overlay, #tutoModal")) return setTimeout(essai, 4000); fn(); };
    setTimeout(essai, 8000);
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault(); invite = e;
    quandCalme(() => { if (invite) afficher("android"); });
  });
  window.addEventListener("appinstalled", () => { invite = null; retirer(); });

  if (estSafariIOS && !installee()) quandCalme(() => afficher("ios"));

  // Pour les tests / un bouton « Installer » placé ailleurs
  window.TriloPwa = { afficher, estIOS: () => estIOS, installee };
})();
