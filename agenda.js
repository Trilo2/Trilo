/* =========================
   AGENDA (.ics) — TRILO
   Transforme le plan en fichier calendrier (Google Agenda, Apple, Outlook) avec un rappel.
   Ce n'est PAS une notification push : c'est ton agenda qui te prévient.
   Fonctionne dans le navigateur (window.TriloAgenda) et dans node (tests).
========================= */
(function (global) {
  "use strict";

  function p2(n) { return String(n).padStart(2, "0"); }
  function echapper(t) {
    return String(t == null ? "" : t).replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/;/g, "\;").replace(/,/g, "\\,");
  }
  // Pas de caractères de contrôle ; lignes pliées à 75 octets max (RFC 5545)
  function plier(ligne) {
    const enc = new TextEncoder();
    if (enc.encode(ligne).length <= 75) return ligne;
    const morceaux = [];
    let cur = "", len = 0, limite = 75;
    for (const ch of Array.from(ligne)) {
      const b = enc.encode(ch).length;
      if (len + b > limite) { morceaux.push(cur); cur = ch; len = b; limite = 74; }
      else { cur += ch; len += b; }
    }
    morceaux.push(cur);
    return morceaux.join("\r\n ");
  }
  function minutesDe(lib) {
    const t = String(lib || "");
    let m = t.match(/(\d+)\s*h\s*(\d+)?/i);
    if (m) return parseInt(m[1], 10) * 60 + (m[2] ? parseInt(m[2], 10) : 0);
    m = t.match(/(\d+)\s*min/i);
    return m ? parseInt(m[1], 10) : 45;
  }
  function nettoyer(lib) {
    // enlève l'emoji de début mais garde le texte
    return String(lib || "").replace(/^[^\p{L}\p{N}]+/u, "").trim();
  }
  function heureValide(h) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(h || "");
    if (!m) return null;
    const hh = +m[1], mm = +m[2];
    return hh < 24 && mm < 60 ? [hh, mm] : null;
  }

  // jours : [{date:"YYYY-MM-DD", base, eff?, statut?}] ; opts : {heure:"18:00", rappelMin:30, lang:"fr"|"en", titre, maintenant:Date, aujourdhui:"YYYY-MM-DD"}
  function genererICS(jours, opts) {
    opts = opts || {};
    const en = opts.lang === "en";
    const hm = heureValide(opts.heure) || [18, 0];
    const rappel = Number.isFinite(opts.rappelMin) ? Math.max(0, Math.min(1440, Math.round(opts.rappelMin))) : 30;
    const now = opts.maintenant || new Date();
    const stamp = `${now.getUTCFullYear()}${p2(now.getUTCMonth() + 1)}${p2(now.getUTCDate())}T${p2(now.getUTCHours())}${p2(now.getUTCMinutes())}${p2(now.getUTCSeconds())}Z`;
    const lignes = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Trilo//Plan//FR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "X-WR-CALNAME:" + echapper(opts.titre || (en ? "Trilo training plan" : "Plan d'entraînement Trilo"))];
    let n = 0;
    (jours || []).forEach(j => {
      const s = j.eff || j.base;
      if (!s || s.type === "repos") return;
      if (j.statut === "fait" || j.statut === "rate") return; // déjà passé ou raté : pas de rappel
      if (opts.aujourdhui && j.date < opts.aujourdhui) return;
      const [y, mo, d] = j.date.split("-").map(Number);
      if (!y || !mo || !d) return;
      const dur = Math.max(15, Math.min(300, minutesDe(s.libelle)));
      const debut = new Date(Date.UTC(y, mo - 1, d, hm[0], hm[1]));
      const fin = new Date(debut.getTime() + dur * 60000);
      const f = (x) => `${x.getUTCFullYear()}${p2(x.getUTCMonth() + 1)}${p2(x.getUTCDate())}T${p2(x.getUTCHours())}${p2(x.getUTCMinutes())}00`;
      const titre = "Trilo — " + nettoyer(s.libelle);
      let desc = en ? "Session from your Trilo plan." : "Séance de ton plan Trilo.";
      if (s.premium && opts.inclureDetail) desc += "\n" + s.premium;
      desc += en ? "\nListen to your body: shorten or skip if you feel pain or unusual fatigue." : "\nÉcoute ton corps : raccourcis ou saute la séance si tu as mal ou si tu es très fatigué.";
      lignes.push("BEGIN:VEVENT", `UID:trilo-${j.date}-${n}@trilo2.github.io`, `DTSTAMP:${stamp}`,
        // heure « flottante » (sans fuseau) : l'agenda l'affiche à l'heure locale de l'utilisateur
        `DTSTART:${f(debut)}`, `DTEND:${f(fin)}`, plier("SUMMARY:" + echapper(titre)), plier("DESCRIPTION:" + echapper(desc)),
        "BEGIN:VALARM", "ACTION:DISPLAY", plier("DESCRIPTION:" + echapper(titre)), `TRIGGER:-PT${rappel}M`, "END:VALARM", "END:VEVENT");
      n++;
    });
    lignes.push("END:VCALENDAR");
    return { texte: lignes.join("\r\n") + "\r\n", nombre: n };
  }

  function telecharger(jours, opts) {
    const r = genererICS(jours, opts);
    if (!r.nombre) return r;
    const blob = new Blob([r.texte], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "plan-trilo.ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    return r;
  }

  const api = { genererICS, telecharger, plier, echapper, minutesDe };
  global.TriloAgenda = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
