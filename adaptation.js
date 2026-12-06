/* =========================
   ADAPTATION DU PLAN — TRILO
   Logique pure (aucun affichage) :
   - dates du plan (jour LOCAL, sans décalage UTC)
   - suivi des séances (fait / raté / imprévu)
   - bouton « J'ai un imprévu » : on rééquilibre la semaine avec des règles simples et prudentes
   - calcul de la forme et de la prochaine séance
   Utilisable dans le navigateur (window.TriloAdapt) et dans node (tests).

   Ce n'est PAS un avis médical : ce sont des règles de bon sens (pas de rattrapage
   à la hâte, pas de séance dure collée à une autre, au moins un jour de repos).
========================= */
(function (global) {
  "use strict";

  // ---------- Dates : toujours en heure locale ----------
  function cleDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  function dateDepuisCle(cle) {
    const [y, m, d] = cle.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  function ajouterJours(date, n) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
  }

  // ---------- Construction du plan ----------
  // Retourne [{ date: "YYYY-MM-DD", base: {type, libelle, premium?} }]
  function genererJours(obj, programmes) {
    const plan = programmes?.[obj.programme]?.semaine || [];
    if (!plan.length) return [];
    const debut = new Date(obj.dateDebut);
    const debutLocal = new Date(debut.getFullYear(), debut.getMonth(), debut.getDate());
    const jours = [];
    for (let k = 0; k < obj.semaines * 7; k++) {
      const s = plan[k % plan.length];
      const base = { type: s.type, libelle: s.libelle };
      if (s.premium) base.premium = s.premium;
      jours.push({ date: cleDate(ajouterJours(debutLocal, k)), base });
    }
    return jours;
  }

  // Ajoute obj.jours si besoin (anciens objectifs). Retourne true si on a (re)construit le plan.
  function assurerJours(obj, programmes) {
    if (!obj || !programmes?.[obj.programme]) return false;
    const attendu = obj.semaines * 7;
    if (Array.isArray(obj.jours) && obj.jours.length === attendu) return false;
    obj.jours = genererJours(obj, programmes);
    return true;
  }

  const effective = (jour) => jour.eff || jour.base;

  function indexAujourdhui(jours, aujourdhuiCle) {
    if (!jours.length) return -1;
    const i = jours.findIndex(j => j.date === aujourdhuiCle);
    if (i >= 0) return i;
    return aujourdhuiCle < jours[0].date ? -1 : jours.length; // avant le début / plan terminé
  }

  // ---------- Durée, intensité, charge ----------
  function minutes(libelle) {
    const t = String(libelle || "");
    let m = t.match(/(\d+)\s*h\s*(\d+)?/i);
    if (m) return parseInt(m[1], 10) * 60 + (m[2] ? parseInt(m[2], 10) : 0);
    m = t.match(/(\d+)\s*min/i);
    return m ? parseInt(m[1], 10) : 0;
  }

  // "repos" | "dure" (fractionné, tempo, sortie longue, brique…) | "souple" | "normale"
  function intensite(s) {
    if (!s || s.type === "repos") return "repos";
    if (s.type === "brique") return "dure";
    const l = String(s.libelle || "");
    if (/fractionn|interval|tempo|seuil|longue|vma/i.test(l)) return "dure";
    if (/footing|récup|recup|technique|endurance|étirement|actif|facile/i.test(l)) return "souple";
    return "normale";
  }

  const FACTEUR_CHARGE = { dure: 1.3, normale: 1.0, souple: 0.75, repos: 0 };
  function charge(s) {
    if (!s) return 0;
    return Math.round((minutes(s.libelle) + (s.extraMin || 0)) * FACTEUR_CHARGE[intensite(s)]);
  }
  function chargeBloc(jours, bloc, utiliserBase) {
    const a = bloc * 7, b = Math.min(a + 7, jours.length);
    let total = 0;
    for (let k = a; k < b; k++) {
      if (!utiliserBase && jours[k].statut === "imprevu") continue; // séance annulée : elle ne compte plus
      total += charge(utiliserBase ? jours[k].base : effective(jours[k]));
    }
    return total;
  }

  // ---------- « J'ai un imprévu » ----------
  // jours      : la liste du plan (obj.jours)
  // i          : index de la séance concernée
  // aujourdhui : index du jour courant (-1 si le plan n'a pas commencé)
  // On ne modifie jamais le passé ni la séance concernée : seulement les jours à venir.
  // Résultat : { action, changements:[{index, eff}], vers?, bonus?, sport?, allegee? }
  //   action = "repos" | "tombe" | "legere" | "prolongee" | "allegee"
  function adapterImprevu(jours, i, aujourdhui) {
    const res = { action: "tombe", changements: [] };
    const manque = effective(jours[i]);
    const int = intensite(manque);
    if (int === "repos") { res.action = "repos"; return res; }
    if (int === "souple") return res; // séance légère : pas besoin de la rattraper

    const debutPossible = Math.max(i, aujourdhui) + 1;
    const from = jours[i].date;

    // Sécurité : déjà 2 séances dures ratées ou reportées sur 7 jours → on allège, on ne rajoute rien
    let dursManques = 0;
    for (let k = Math.max(0, i - 6); k <= i; k++) {
      const j = jours[k];
      if ((j.statut === "rate" || j.statut === "imprevu") && intensite(effective(j)) === "dure") dursManques++;
    }
    if (int === "dure" && dursManques >= 2) {
      for (let j = debutPossible; j < Math.min(jours.length, i + 8); j++) {
        const sj = effective(jours[j]);
        if (intensite(sj) !== "dure" || sj.allegee) continue;
        res.action = "allegee";
        res.allegee = jours[j].date;
        res.changements.push({ index: j, eff: { ...sj, libelle: sj.libelle.replace(/\s*\(allégée\)$/, "") + " (allégée)", allegee: true, origine: "allegee", from } });
        return res;
      }
      return res; // rien à alléger : on laisse tomber
    }

    // 1) Une courte séance FACILE du même sport sur un jour de repos proche (jamais la séance d'origine :
    //    la rattraper d'un coup serait risqué). Il doit rester au moins un autre jour de repos dans la semaine.
    const LEGERES = { natation: ["🏊", "Natation facile"], "vélo": ["🚴", "Vélo facile"], course: ["🏃", "Footing facile"] };
    if (LEGERES[manque.type]) {
      const duree = Math.max(15, Math.min(30, Math.round((minutes(manque.libelle) * 0.4) / 5) * 5));
      for (let j = debutPossible; j <= i + 3 && j < jours.length; j++) {
        if (effective(jours[j]).type !== "repos") continue;
        const bloc = Math.floor(j / 7), a = bloc * 7, b = Math.min(a + 7, jours.length);
        let repos = 0;
        for (let k = a; k < b; k++) {
          if (k !== j && (effective(jours[k]).type === "repos" || k === i)) repos++;
        }
        if (repos < 1) continue;
        // plafond : la semaine ne dépasse jamais de plus de 10 % ce qui était prévu
        const ajout = Math.round(duree * FACTEUR_CHARGE.souple);
        if (chargeBloc(jours, bloc, false) + ajout > chargeBloc(jours, bloc, true) * 1.1) continue;
        const [emoji, nom] = LEGERES[manque.type];
        res.action = "legere";
        res.vers = jours[j].date;
        res.sport = manque.type;
        res.duree = duree;
        res.changements.push({ index: j, eff: {
          type: manque.type, libelle: `${emoji} ${nom} ${duree}min`,
          premium: "Allure très facile, tu peux parler sans effort. Une séance pour garder le rythme, pas un rattrapage.",
          origine: "legere", from
        } });
        return res;
      }
    }

    // 2) Sinon : un peu d'endurance facile en plus (max +10 min, +20 %) à la prochaine séance du même sport
    for (let j = debutPossible; j < Math.min(jours.length, i + 8); j++) {
      const sj = effective(jours[j]);
      if (sj.type !== manque.type || intensite(sj) === "dure") continue;
      const dureeJ = minutes(sj.libelle) + (sj.extraMin || 0);
      const bonus = Math.min(10, Math.round((dureeJ * 0.2) / 5) * 5);
      if (bonus < 5) continue;
      // plafond : la semaine ne dépasse jamais de plus de 10 % ce qui était prévu
      const bloc = Math.floor(j / 7);
      const prevu = chargeBloc(jours, bloc, true);
      const actuel = chargeBloc(jours, bloc, false);
      const ajout = Math.round(bonus * FACTEUR_CHARGE[intensite(sj)]);
      if (actuel + ajout > prevu * 1.1) continue;
      const extra = (sj.extraMin || 0) + bonus;
      res.action = "prolongee";
      res.vers = jours[j].date;
      res.bonus = bonus;
      res.sport = manque.type;
      res.changements.push({ index: j, eff: { ...sj, libelle: sj.libelle.replace(/\s*\+\d+min$/, "") + ` +${extra}min`, extraMin: extra, bonus, origine: "prolongee", from } });
      return res;
    }
    return res; // pas de séance adaptée : on laisse tomber, sans rien rajouter
  }

  // Applique un statut sur une séance. statut = "fait" | "rate" | "imprevu" | null (retire)
  function appliquerStatut(obj, i, statut, aujourdhui) {
    const jours = obj.jours;
    const jour = jours[i];
    // on commence par défaire une éventuelle adaptation faite pour ce jour
    annulerAdaptation(jours, i);
    if (!statut) { delete jour.statut; return { action: null, changements: [] }; }
    jour.statut = statut;
    if (statut !== "imprevu") return { action: null, changements: [] };
    const res = adapterImprevu(jours, i, aujourdhui);
    res.changements.forEach(c => { jours[c.index].eff = c.eff; });
    return res;
  }

  function annulerAdaptation(jours, i) {
    const from = jours[i].date;
    jours.forEach(j => { if (j.eff && j.eff.from === from) delete j.eff; });
  }

  // ---------- Forme et prochaine séance ----------
  // Retourne { etat, ratio, fait, rate, imprevu, serie, semaine:{faites, prevues, points[]}, prochaine }
  //  etat = "pas-commence" | "termine" | "inconnu" | "bon" | "moyen" | "bas"
  function calculerForme(jours, aujourdhuiCle) {
    const idx = indexAujourdhui(jours, aujourdhuiCle);
    const sortie = { etat: "inconnu", ratio: null, fait: 0, rate: 0, imprevu: 0, serie: 0, semaine: { faites: 0, prevues: 0, points: [] }, prochaine: null };
    if (!jours.length) return sortie;

    // Prochaine séance : aujourd'hui (si pas encore faite) ou plus tard
    for (let k = Math.max(idx, 0); k < jours.length; k++) {
      const s = effective(jours[k]);
      if (intensite(s) === "repos") continue;
      if (k === idx && jours[k].statut) continue; // déjà traitée aujourd'hui
      const joursAvant = Math.round((dateDepuisCle(jours[k].date) - dateDepuisCle(aujourdhuiCle)) / 86400000);
      sortie.prochaine = { index: k, date: jours[k].date, seance: s, joursAvant };
      break;
    }

    if (idx < 0) { sortie.etat = "pas-commence"; return sortie; }
    if (idx >= jours.length) { sortie.etat = "termine"; }

    // Forme : les 7 derniers jours (aujourd'hui compris si la séance a un statut)
    const fin = Math.min(idx, jours.length - 1);
    for (let k = Math.max(0, idx - 6); k <= fin; k++) {
      const j = jours[k];
      if (intensite(effective(j)) === "repos" || !j.statut) continue;
      if (j.statut === "fait") sortie.fait++;
      else if (j.statut === "rate") sortie.rate++;
      else if (j.statut === "imprevu") sortie.imprevu++;
    }
    const suivies = sortie.fait + sortie.rate; // un imprévu n'est jamais compté contre toi
    if (suivies > 0) {
      sortie.ratio = sortie.fait / suivies;
      if (sortie.etat !== "termine") sortie.etat = sortie.ratio >= 0.75 ? "bon" : sortie.ratio >= 0.4 ? "moyen" : "bas";
    }

    // Série : séances faites d'affilée (repos et imprévus ne cassent pas la série)
    for (let k = Math.min(idx, jours.length - 1); k >= 0; k--) {
      const j = jours[k];
      if (intensite(effective(j)) === "repos" || j.statut === "imprevu") continue;
      if (j.statut === "fait") sortie.serie++;
      else if (k === idx && !j.statut) continue; // la séance du jour n'est pas encore faite
      else break;
    }

    // Semaine du plan en cours
    if (idx < jours.length) {
      const bloc = Math.floor(idx / 7), a = bloc * 7, b = Math.min(a + 7, jours.length);
      for (let k = a; k < b; k++) {
        const j = jours[k];
        if (intensite(effective(j)) === "repos") continue;
        let etat = "a-venir";
        if (j.statut === "fait") etat = "fait";
        else if (j.statut === "rate") etat = "rate";
        else if (j.statut === "imprevu") etat = "imprevu";
        else if (k < idx) etat = "non-suivi";
        if (etat !== "imprevu") sortie.semaine.prevues++;
        if (etat === "fait") sortie.semaine.faites++;
        sortie.semaine.points.push(etat);
      }
    }
    return sortie;
  }

  // ---------- Libellés traduits (anglais seulement ; en français on garde le texte) ----------
  const DICO_EN = [
    ["Footing facile", "Easy run"], ["Natation facile", "Easy swim"], ["Vélo facile", "Easy ride"],
    ["allégée", "lighter"], ["Repos / Étirements", "Rest / Stretching"], ["Repos actif", "Active rest"],
    ["Repos", "Rest"], ["Natation", "Swimming"], ["Course", "Running"], ["Vélo", "Cycling"],
    ["Footing", "Easy run"], ["Fractionné", "Intervals"], ["Sortie longue", "Long ride/run"],
    ["Très longue", "Very long"], ["Longue", "Long"], ["Seuil", "Threshold"], ["Récup", "Recovery"],
    ["Technique", "Technique"], ["Intervalles", "Intervals"], ["Brique", "Brick"]
  ];
  function traduireLibelle(txt, lang) {
    if (lang !== "en") return txt;
    let out = String(txt || "");
    DICO_EN.forEach(([fr, en]) => { out = out.split(fr).join(en); });
    return out;
  }

  const api = {
    cleDate, dateDepuisCle, ajouterJours, traduireLibelle,
    genererJours, assurerJours, effective, indexAujourdhui,
    minutes, intensite, charge, chargeBloc,
    adapterImprevu, appliquerStatut, annulerAdaptation,
    calculerForme
  };
  global.TriloAdapt = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
