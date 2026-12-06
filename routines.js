/* =========================
   ROUTINES RENFORCEMENT / MOBILITÉ — TRILO
   Des routines courtes (≈10 min) liées aux grosses séances du calendrier :
   - après une grosse séance (le soir même ou le lendemain)
   - le jour de repos qui suit une grosse séance
   Ce sont des exercices généraux et doux, pas un programme médical.
========================= */
(function (global) {
  "use strict";

  const ROUTINES = {
    course: {
      emoji: "🦶", duree: 10,
      titre: { fr: "Pieds, mollets et hanches", en: "Feet, calves and hips" },
      exos: [
        { fr: "Rouler la plante du pied sur une balle : 1 min par pied", en: "Roll the sole of your foot on a ball: 1 min per foot" },
        { fr: "Élévations de mollets lentes : 2 × 12", en: "Slow calf raises: 2 × 12" },
        { fr: "Étirement des mollets contre un mur : 2 × 30 s par jambe", en: "Calf stretch against a wall: 2 × 30 s per leg" },
        { fr: "Pont fessier : 2 × 12", en: "Glute bridge: 2 × 12" },
        { fr: "Étirement des hanches en fente basse : 30 s par côté", en: "Hip stretch in a low lunge: 30 s per side" }
      ]
    },
    velo: {
      emoji: "🧱", duree: 10,
      titre: { fr: "Gainage et hanches", en: "Core and hips" },
      exos: [
        { fr: "Planche : 3 × 30 s", en: "Plank: 3 × 30 s" },
        { fr: "Planche sur le côté : 2 × 20 s par côté", en: "Side plank: 2 × 20 s per side" },
        { fr: "Fentes arrière : 2 × 8 par jambe", en: "Reverse lunges: 2 × 8 per leg" },
        { fr: "Étirement des hanches en fente basse : 30 s par côté", en: "Hip stretch in a low lunge: 30 s per side" },
        { fr: "Mobilité du dos « chat-vache » : 8 répétitions", en: "Cat-cow back mobility: 8 reps" }
      ]
    },
    natation: {
      emoji: "💪", duree: 10,
      titre: { fr: "Épaules et haut du dos", en: "Shoulders and upper back" },
      exos: [
        { fr: "Rotations d'épaules avec un élastique : 2 × 12", en: "Shoulder rotations with a band: 2 × 12" },
        { fr: "« Y-T-W » allongé sur le ventre : 2 × 8", en: "Y-T-W lying face down: 2 × 8" },
        { fr: "Étirement des pectoraux contre un mur : 2 × 30 s par côté", en: "Chest stretch against a wall: 2 × 30 s per side" },
        { fr: "Rotation du haut du dos : 8 par côté", en: "Upper-back rotation: 8 per side" },
        { fr: "Planche : 2 × 30 s", en: "Plank: 2 × 30 s" }
      ]
    },
    brique: {
      emoji: "🔗", duree: 10,
      titre: { fr: "Jambes et dos après une brique", en: "Legs and back after a brick" },
      exos: [
        { fr: "Élévations de mollets lentes : 2 × 12", en: "Slow calf raises: 2 × 12" },
        { fr: "Pont fessier : 2 × 12", en: "Glute bridge: 2 × 12" },
        { fr: "Planche : 3 × 30 s", en: "Plank: 3 × 30 s" },
        { fr: "Étirement des hanches en fente basse : 30 s par côté", en: "Hip stretch in a low lunge: 30 s per side" },
        { fr: "Étirement des mollets contre un mur : 30 s par jambe", en: "Calf stretch against a wall: 30 s per leg" }
      ]
    },
    repos: {
      emoji: "🧘", duree: 10,
      titre: { fr: "Mobilité douce", en: "Gentle mobility" },
      exos: [
        { fr: "Cercles de hanches : 8 dans chaque sens", en: "Hip circles: 8 in each direction" },
        { fr: "Mobilité du dos « chat-vache » : 8 répétitions", en: "Cat-cow back mobility: 8 reps" },
        { fr: "Fente basse avec rotation du buste : 5 par côté", en: "Low lunge with a torso twist: 5 per side" },
        { fr: "Flexion avant, bras et nuque relâchés : 1 min", en: "Forward fold, arms and neck relaxed: 1 min" },
        { fr: "Respiration lente et profonde : 1 min", en: "Slow, deep breathing: 1 min" }
      ]
    }
  };

  const QUAND = {
    apres: { fr: "À faire le soir même ou le lendemain de cette séance", en: "To do the evening of this session or the day after" },
    lendemain: { fr: "Le jour idéal : ton corps vient de fournir un gros effort", en: "The ideal day: your body has just made a big effort" },
    repos: { fr: "Pour bien récupérer pendant ce jour de repos", en: "To recover well during this rest day" }
  };
  const PRUDENCE = {
    fr: "Va doucement et arrête si tu as mal. Si une douleur dure plus de quelques jours, parle-en à un médecin ou à ton coach.",
    en: "Go gently and stop if it hurts. If pain lasts more than a few days, talk to a doctor or your coach."
  };

  // seance     : la séance du jour { type, libelle }
  // precedente : la séance de la veille (ou null)
  // lang       : "fr" | "en"
  // Retourne { emoji, titre, quand, duree, exos[], prudence } ou null s'il n'y a pas de routine à proposer
  function pour(seance, precedente, lang) {
    if (!seance || !global.TriloAdapt) return null;
    const l = lang === "en" ? "en" : "fr";
    const int = global.TriloAdapt.intensite(seance);
    let cle = null, quand = null;

    if (int === "dure" && ROUTINES[seance.type]) {
      cle = seance.type; quand = "apres";
    } else if (int === "repos") {
      const intHier = precedente ? global.TriloAdapt.intensite(precedente) : "repos";
      if (intHier === "dure" && ROUTINES[precedente.type]) { cle = precedente.type; quand = "lendemain"; }
      else { cle = "repos"; quand = "repos"; }
    }
    if (!cle) return null;
    const r = ROUTINES[cle];
    return {
      emoji: r.emoji, duree: r.duree, titre: r.titre[l], quand: QUAND[quand][l],
      exos: r.exos.map(e => e[l]), prudence: PRUDENCE[l]
    };
  }

  const api = { pour, ROUTINES };
  global.TriloRoutines = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
