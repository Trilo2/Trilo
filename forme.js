/* =========================
   CARTE « MA FORME EN 3 SECONDES » — TRILO
   Affiche d'un coup d'œil : ta forme de la semaine, tes séances faites
   et ta prochaine séance. Lit le plan enregistré dans le navigateur.
   (utilisée sur le dashboard et sur la page Objectifs)
========================= */
(function () {
  "use strict";

  function lang() { return localStorage.getItem("triloLangue") || "fr"; }
  function L(fr, en) { return lang() === "en" ? en : fr; }
  function lire(cle) { try { return JSON.parse(localStorage.getItem(cle)); } catch (e) { return null; } }
  function esc(t) { return String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

  function dernierScore() {
    const sessions = lire("triloSessions");
    if (!Array.isArray(sessions) || !sessions.length) return null;
    const dernier = sessions[sessions.length - 1];
    if (typeof dernier.globalScore !== "number") return null;
    const avant = sessions.length > 1 ? sessions[sessions.length - 2].globalScore : null;
    return { score: Math.round(dernier.globalScore), delta: typeof avant === "number" ? Math.round(dernier.globalScore - avant) : null };
  }

  function quand(prochaine) {
    const T = window.TriloAdapt;
    if (prochaine.joursAvant <= 0) return L("Aujourd'hui", "Today");
    if (prochaine.joursAvant === 1) return L("Demain", "Tomorrow");
    const nom = T.dateDepuisCle(prochaine.date).toLocaleDateString(lang() === "en" ? "en-GB" : "fr-FR", { weekday: "long" });
    return nom.charAt(0).toUpperCase() + nom.slice(1);
  }

  function carteVide(message, lien, texteLien) {
    return `<div class="forme-card forme-vide"><span class="forme-vide-emoji">🎯</span><div><p>${message}</p><a href="${lien}">${texteLien} →</a></div></div>`;
  }

  function afficher() {
    const zone = document.getElementById("carteFormeZone");
    const T = window.TriloAdapt;
    if (!zone || !T) return;

    // Il faut être connecté (le plan est réservé aux membres)
    if (window._triloUserConnected !== true) { zone.innerHTML = ""; return; }

    const surPageObjectifs = !!document.getElementById("objectifZone");
    const obj = lire("triloObjectif");
    if (!obj) {
      zone.innerHTML = surPageObjectifs ? "" : carteVide(
        L("Choisis un objectif pour suivre ta forme et ta prochaine séance en un coup d'œil.", "Pick a goal to see your form and your next session at a glance."),
        "objectifs.html", L("Créer mon plan", "Create my plan"));
      return;
    }
    if (!Array.isArray(obj.jours) || !obj.jours.length) {
      zone.innerHTML = surPageObjectifs ? "" : carteVide(
        L("Ouvre ton plan pour activer le suivi de tes séances.", "Open your plan to turn on session tracking."),
        "objectifs.html", L("Ouvrir mon plan", "Open my plan"));
      return;
    }

    const f = T.calculerForme(obj.jours, T.cleDate(new Date()));
    const pct = f.ratio === null ? 0 : Math.round(f.ratio * 100);

    const etats = {
      bon:           { classe: "bon",   titre: L("En forme 💪", "In great shape 💪") },
      moyen:         { classe: "moyen", titre: L("À relancer 🙂", "Time to get going 🙂") },
      bas:           { classe: "bas",   titre: L("On repart doucement 🌱", "Easing back in 🌱") },
      inconnu:       { classe: "inconnu", titre: L("Valide tes séances", "Log your sessions") },
      "pas-commence": { classe: "inconnu", titre: L("Ton plan démarre bientôt", "Your plan starts soon") },
      termine:       { classe: "bon",   titre: L("Plan terminé 🎉", "Plan complete 🎉") }
    };
    const e = etats[f.etat] || etats.inconnu;

    let sous = "";
    if (f.etat === "pas-commence") {
      const debut = T.dateDepuisCle(obj.jours[0].date).toLocaleDateString(lang() === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "long" });
      sous = L(`Premier jour : ${debut}.`, `First day: ${debut}.`);
    } else if (f.etat === "termine") {
      sous = L("Bravo ! Crée un nouvel objectif pour continuer.", "Well done! Create a new goal to keep going.");
    } else if (f.etat === "inconnu") {
      sous = L("Touche une séance dans le calendrier pour dire si tu l'as faite.", "Tap a session in the calendar to say whether you did it.");
    } else {
      const suivies = f.fait + f.rate;
      sous = L(`${f.fait} séance${f.fait > 1 ? "s" : ""} faite${f.fait > 1 ? "s" : ""} sur ${suivies} ces 7 derniers jours`,
               `${f.fait} of ${suivies} sessions done in the last 7 days`);
      if (f.imprevu > 0) sous += L(` · ${f.imprevu} imprévu${f.imprevu > 1 ? "s" : ""} non compté${f.imprevu > 1 ? "s" : ""}`, ` · ${f.imprevu} setback${f.imprevu > 1 ? "s" : ""} not counted`);
    }

    // Les points de la semaine
    const symboles = { fait: "●", rate: "●", imprevu: "◌", "non-suivi": "○", "a-venir": "○" };
    const points = f.semaine.points.map(p => `<span class="forme-pt forme-pt-${p}">${symboles[p]}</span>`).join("");
    const semaine = f.semaine.points.length
      ? `<div class="forme-semaine"><span class="forme-pts" aria-hidden="true">${points}</span><span>${L("Cette semaine", "This week")} : <strong>${f.semaine.faites}/${f.semaine.prevues}</strong>${f.serie >= 2 ? ` · 🔥 ${L("série de", "streak of")} ${f.serie}` : ""}</span></div>`
      : "";

    // Prochaine séance
    let prochaine = `<div class="forme-next forme-next-vide">${L("Plus de séance prévue dans ton plan.", "No more sessions planned in your plan.")}</div>`;
    if (f.prochaine) {
      const s = f.prochaine.seance;
      const emoji = (s.libelle.match(/\p{Emoji}/u) || ["📋"])[0];
      const nom = T.traduireLibelle(s.libelle.replace(/\p{Emoji}/u, "").trim(), lang());
      prochaine = `<a class="forme-next" href="objectifs.html"><span class="forme-next-emoji">${emoji}</span><span class="forme-next-txt"><small>${L("Prochaine séance", "Next session")} · ${esc(quand(f.prochaine))}</small><strong>${esc(nom)}</strong></span><span class="forme-next-fleche">→</span></a>`;
    }

    const sc = dernierScore();
    const ligneScore = sc
      ? `<div class="forme-score">${L("Dernier score", "Latest score")} : <strong>${sc.score}/100</strong>${sc.delta !== null && sc.delta !== 0 ? ` <span class="${sc.delta > 0 ? "forme-up" : "forme-down"}">(${sc.delta > 0 ? "+" : ""}${sc.delta})</span>` : ""}</div>`
      : "";

    zone.innerHTML = `
      <section class="forme-card forme-${e.classe}">
        <div class="forme-haut">
          <div class="forme-ring" style="--p:${pct}" role="img" aria-label="${f.ratio === null ? "" : pct + " %"}"><span>${f.ratio === null ? "·" : pct + "%"}</span></div>
          <div class="forme-texte">
            <div class="forme-etat">${e.titre}</div>
            <div class="forme-sous">${sous}</div>
          </div>
        </div>
        ${semaine}
        ${prochaine}
        ${ligneScore}
      </section>`;
  }

  window.rafraichirForme = afficher;
  window.addEventListener("DOMContentLoaded", afficher);
  // La connexion est connue un peu après le chargement : on réessaie brièvement
  let essais = 0;
  const attente = setInterval(() => {
    essais++;
    if (window._triloUserConnected !== undefined || essais > 20) { clearInterval(attente); afficher(); }
  }, 300);
})();
