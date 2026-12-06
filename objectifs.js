/* =========================
   MODULE OBJECTIF + CALENDRIER COMBINÉ — TRILO
========================= */

// Helper langue : retourne fr ou en selon le choix de l'utilisateur
function objLang() {
  return localStorage.getItem("triloLangue") || "fr";
}
// L(fr, en) → retourne le bon texte
function L(fr, en) {
  return objLang() === "en" ? en : fr;
}

// Traduit les libellés de séance courants à l'affichage (EN seulement)
function trad_libelle(txt) {
  return window.TriloAdapt ? window.TriloAdapt.traduireLibelle(txt, objLang()) : txt;
}

// Programmes d'entraînement par type de course
const PROGRAMMES = {
  triathlon_xs: {
    label: "Triathlon XS (Découverte)",
    semaine: [
      { jour: "Lun", type: "repos",    libelle: "Repos" },
      { jour: "Mar", type: "natation", libelle: "🏊 Natation 30min", premium: "8×50m crawl + 4×100m allure modérée" },
      { jour: "Mer", type: "course",   libelle: "🏃 Course 30min",   premium: "Endurance 30min à 70% FCmax" },
      { jour: "Jeu", type: "repos",    libelle: "Repos" },
      { jour: "Ven", type: "vélo",     libelle: "🚴 Vélo 45min",     premium: "75% FCmax + 5×30s sprints" },
      { jour: "Sam", type: "brique",   libelle: "💪 Brique 30min",   premium: "20min vélo + 10min course" },
      { jour: "Dim", type: "natation", libelle: "🏊 Technique 20min", premium: "Éducatifs + 200m continu" }
    ]
  },
  triathlon_s: {
    label: "Triathlon Sprint (S)",
    semaine: [
      { jour: "Lun", type: "repos",    libelle: "Repos" },
      { jour: "Mar", type: "natation", libelle: "🏊 Natation 45min", premium: "400m échauf + 10×100m allure cible (récup 20s)" },
      { jour: "Mer", type: "course",   libelle: "🏃 Fractionné 45min", premium: "15min échauf + 6×800m allure 5km (récup 2min)" },
      { jour: "Jeu", type: "vélo",     libelle: "🚴 Vélo 1h",         premium: "1h endurance + 5×3min zone 4 (récup 3min)" },
      { jour: "Ven", type: "repos",    libelle: "Repos" },
      { jour: "Sam", type: "brique",   libelle: "💪 Brique 1h30",     premium: "1h vélo + 30min course en transition" },
      { jour: "Dim", type: "course",   libelle: "🏃 Sortie longue 1h", premium: "1h endurance 70% FCmax" }
    ]
  },
  triathlon_m: {
    label: "Triathlon Olympique (M)",
    semaine: [
      { jour: "Lun", type: "repos",    libelle: "Repos / Étirements" },
      { jour: "Mar", type: "natation", libelle: "🏊 Natation 1h",     premium: "500m échauf + 15×100m allure tempo + 300m calme" },
      { jour: "Mer", type: "course",   libelle: "🏃 Fractionné 1h",   premium: "20min échauf + 8×1km allure 10km (récup 2min)" },
      { jour: "Jeu", type: "vélo",     libelle: "🚴 Vélo 1h30",       premium: "Endurance + 4×8min à seuil (récup 4min)" },
      { jour: "Ven", type: "natation", libelle: "🏊 Technique 45min", premium: "Virages, départs, plongeons" },
      { jour: "Sam", type: "brique",   libelle: "💪 Brique 2h",       premium: "1h30 vélo + 30min course rapide" },
      { jour: "Dim", type: "course",   libelle: "🏃 Longue 1h30",     premium: "1h30 endurance + 3×5min allure tempo" }
    ]
  },
  triathlon_half: {
    label: "Half Ironman 70.3",
    semaine: [
      { jour: "Lun", type: "natation", libelle: "🏊 Natation 1h" },
      { jour: "Mar", type: "course",   libelle: "🏃 Tempo 1h15",      premium: "20min échauf + 40min allure semi + 15min retour" },
      { jour: "Mer", type: "vélo",     libelle: "🚴 Intervalles 2h",  premium: "1h endurance + 5×10min allure course + 30min" },
      { jour: "Jeu", type: "natation", libelle: "🏊 Endurance 1h"     },
      { jour: "Ven", type: "repos",    libelle: "Repos actif" },
      { jour: "Sam", type: "vélo",     libelle: "🚴 Sortie longue 3h", premium: "Endurance soutenue 2h en zone 2-3" },
      { jour: "Dim", type: "course",   libelle: "🏃 Longue 1h45",     premium: "1h45 allure marathon + ravitaillement" }
    ]
  },
  triathlon_ironman: {
    label: "Ironman",
    semaine: [
      { jour: "Lun", type: "repos",    libelle: "Repos" },
      { jour: "Mar", type: "course",   libelle: "🏃 Tempo 1h30",      premium: "30min échauf + 50min seuil + 10min retour" },
      { jour: "Mer", type: "vélo",     libelle: "🚴 Intervalles 2h30", premium: "1h endurance + 4×15min allure course" },
      { jour: "Jeu", type: "natation", libelle: "🏊 Endurance 1h30" },
      { jour: "Ven", type: "repos",    libelle: "Repos actif" },
      { jour: "Sam", type: "vélo",     libelle: "🚴 Très longue 5h",  premium: "Endurance + nutrition (60-80g glucides/h)" },
      { jour: "Dim", type: "course",   libelle: "🏃 Longue 2h30",     premium: "Sortie longue + dernier tiers à allure marathon" }
    ]
  },
  marathon: {
    label: "Marathon (42km)",
    semaine: [
      { jour: "Lun", type: "repos",    libelle: "Repos" },
      { jour: "Mar", type: "course",   libelle: "🏃 Footing 1h",      premium: "1h endurance fondamentale (70% FCmax)" },
      { jour: "Mer", type: "course",   libelle: "🏃 Fractionné 1h",   premium: "15min échauf + 10×400m VMA (récup 1min)" },
      { jour: "Jeu", type: "course",   libelle: "🏃 Récup 45min" },
      { jour: "Ven", type: "repos",    libelle: "Repos" },
      { jour: "Sam", type: "course",   libelle: "🏃 Tempo 1h15",      premium: "20min échauf + 45min allure marathon + 10min" },
      { jour: "Dim", type: "course",   libelle: "🏃 Longue 2h",       premium: "2h endurance + dernière demi-heure à allure marathon" }
    ]
  },
  semi: {
    label: "Semi-Marathon (21km)",
    semaine: [
      { jour: "Lun", type: "repos",    libelle: "Repos" },
      { jour: "Mar", type: "course",   libelle: "🏃 Footing 45min",   premium: "45min endurance fondamentale" },
      { jour: "Mer", type: "course",   libelle: "🏃 Fractionné 1h",   premium: "15min échauf + 6×1km allure 10km" },
      { jour: "Jeu", type: "repos",    libelle: "Repos" },
      { jour: "Ven", type: "course",   libelle: "🏃 Tempo 45min",     premium: "10min échauf + 25min allure semi" },
      { jour: "Sam", type: "repos",    libelle: "Repos / Étirements" },
      { jour: "Dim", type: "course",   libelle: "🏃 Longue 1h30",     premium: "1h30 endurance + 20min allure semi" }
    ]
  },
  course_libre: {
    label: "Course à pied",
    semaine: [
      { jour: "Lun", type: "repos",    libelle: "Repos" },
      { jour: "Mar", type: "course",   libelle: "🏃 Footing 45min",   premium: "45min endurance à 70% FCmax" },
      { jour: "Mer", type: "course",   libelle: "🏃 Fractionné 1h",   premium: "15min échauf + 8×400m VMA (récup 1min)" },
      { jour: "Jeu", type: "repos",    libelle: "Repos" },
      { jour: "Ven", type: "course",   libelle: "🏃 Tempo 45min",     premium: "10min échauf + 25min allure soutenue" },
      { jour: "Sam", type: "repos",    libelle: "Repos" },
      { jour: "Dim", type: "course",   libelle: "🏃 Sortie longue 1h15", premium: "1h15 endurance avec changements d'allure" }
    ]
  },
  velo_libre: {
    label: "Vélo",
    semaine: [
      { jour: "Lun", type: "repos",    libelle: "Repos" },
      { jour: "Mar", type: "vélo",     libelle: "🚴 Endurance 1h",    premium: "1h à 70% FCmax, cadence 90rpm" },
      { jour: "Mer", type: "vélo",     libelle: "🚴 Intervalles 1h",  premium: "15min échauf + 5×4min zone 4 (récup 3min)" },
      { jour: "Jeu", type: "repos",    libelle: "Repos" },
      { jour: "Ven", type: "vélo",     libelle: "🚴 Seuil 1h",        premium: "15min échauf + 3×10min au seuil" },
      { jour: "Sam", type: "repos",    libelle: "Repos" },
      { jour: "Dim", type: "vélo",     libelle: "🚴 Sortie longue 2h30", premium: "2h30 endurance avec relances" }
    ]
  },
  natation_libre: {
    label: "Natation",
    semaine: [
      { jour: "Lun", type: "repos",    libelle: "Repos" },
      { jour: "Mar", type: "natation", libelle: "🏊 Endurance 45min", premium: "400m échauf + 8×100m allure modérée" },
      { jour: "Mer", type: "natation", libelle: "🏊 Technique 45min", premium: "Éducatifs : rattrapé, doigts traînés, battements" },
      { jour: "Jeu", type: "repos",    libelle: "Repos" },
      { jour: "Ven", type: "natation", libelle: "🏊 Fractionné 1h",   premium: "10×100m allure cible (récup 20s)" },
      { jour: "Sam", type: "repos",    libelle: "Repos" },
      { jour: "Dim", type: "natation", libelle: "🏊 Longue 1h",       premium: "1500m continu + 4×50m sprint" }
    ]
  }
};

const TYPES_COULEURS = {
  natation: "#3b82f6",
  vélo:     "#10b981",
  course:   "#f59e0b",
  brique:   "#8b5cf6",
  repos:    "#4a6080"
};

// Génère les détails précis d'une séance selon son type et son libellé
// Génère les détails précis d'une séance selon son type et son libellé (bilingue)
function genererDetailsSeance(seance) {
  const type = seance.type;
  const libelle = seance.libelle || "";

  if (type === "repos") {
    return {
      titre: L("Jour de repos", "Rest day"),
      echauffement: null,
      corps: [
        L("Repos complet ou récupération active", "Complete rest or active recovery"),
        L("Étirements doux 10-15 min si tu veux", "Gentle stretching 10-15 min if you want"),
        L("Hydratation et bonne alimentation", "Hydration and good nutrition"),
        L("Dors suffisamment (8h+) pour récupérer", "Sleep enough (8h+) to recover")
      ],
      retour: null,
      conseil: L("Le repos fait partie de l'entraînement ! C'est pendant le repos que ton corps progresse.", "Rest is part of training! Your body improves during rest.")
    };
  }

  if (type === "natation") {
    if (libelle.includes("Technique")) {
      return {
        titre: L("Séance technique natation", "Swimming technique session"),
        echauffement: L("200m nage souple (crawl/dos alterné)", "200m easy swim (alternate freestyle/backstroke)"),
        corps: [
          L("4×50m éducatif rattrapé (récup 20s)", "4×50m catch-up drill (20s rest)"),
          L("4×50m éducatif doigts traînés (récup 20s)", "4×50m finger-drag drill (20s rest)"),
          L("4×50m battements avec planche (récup 20s)", "4×50m kick with board (20s rest)"),
          L("4×50m pull-buoy bras seuls (récup 20s)", "4×50m pull-buoy arms only (20s rest)"),
          L("200m nage complète en appliquant la technique", "200m full swim applying the technique")
        ],
        retour: L("100m nage très souple, respiration calme", "100m very easy swim, calm breathing"),
        conseil: L("Concentre-toi sur la qualité du geste, pas la vitesse. Allonge ton mouvement.", "Focus on stroke quality, not speed. Lengthen your movement.")
      };
    }
    if (libelle.includes("Fractionné")) {
      return {
        titre: L("Fractionné natation", "Swimming intervals"),
        echauffement: L("300m progressif + 4×25m accélérations", "300m progressive + 4×25m accelerations"),
        corps: [
          L("10×100m à allure cible (récup 20s entre chaque)", "10×100m at target pace (20s rest between each)"),
          L("Garde un rythme régulier sur chaque 100m", "Keep a steady rhythm on each 100m"),
          L("Si trop dur : 8×100m avec récup 30s", "If too hard: 8×100m with 30s rest")
        ],
        retour: L("200m nage souple en dos", "200m easy backstroke"),
        conseil: L("Vise une vitesse constante. Mieux vaut finir fort que partir trop vite.", "Aim for steady speed. Better to finish strong than start too fast.")
      };
    }
    return {
      titre: L("Endurance natation", "Swimming endurance"),
      echauffement: L("200m souple + 4×50m progressifs", "200m easy + 4×50m progressive"),
      corps: [
        L("Nage continue à allure modérée", "Continuous swim at moderate pace"),
        L("Respiration tous les 3 mouvements (bilatérale)", "Breathe every 3 strokes (bilateral)"),
        L("Reste régulier, sensation 'je pourrais tenir longtemps'", "Stay steady, feel like 'I could hold this for a long time'"),
        L("Alterne 200m crawl / 100m dos si tu fatigues", "Alternate 200m freestyle / 100m backstroke if you tire")
      ],
      retour: L("100m nage très souple", "100m very easy swim"),
      conseil: L("L'endurance se construit à allure facile. Tu dois pouvoir parler en nageant (presque !).", "Endurance builds at easy pace. You should almost be able to talk while swimming!")
    };
  }

  if (type === "vélo") {
    if (libelle.includes("Intervalles") || libelle.includes("Seuil")) {
      return {
        titre: L("Vélo intervalles / seuil", "Cycling intervals / threshold"),
        echauffement: L("15 min progressif, cadence 90 rpm", "15 min progressive, cadence 90 rpm"),
        corps: [
          L("Bloc principal : efforts soutenus à allure course", "Main block: sustained efforts at race pace"),
          L("Ex : 5×4 min en zone 4 (essoufflé mais contrôlé)", "Ex: 5×4 min in zone 4 (breathless but controlled)"),
          L("Récupération 3 min en roulant souple entre chaque", "Recovery 3 min easy spinning between each"),
          L("Reste assis, cadence régulière 85-95 rpm", "Stay seated, steady cadence 85-95 rpm")
        ],
        retour: L("10 min très souple, petit braquet", "10 min very easy, small gear"),
        conseil: L("Pendant les efforts tu dois être à ~85% de ton max. Tu peux dire 2-3 mots, pas plus.", "During efforts you should be at ~85% of your max. You can say 2-3 words, no more.")
      };
    }
    if (libelle.includes("longue") || libelle.includes("Longue")) {
      return {
        titre: L("Sortie longue vélo", "Long bike ride"),
        echauffement: L("20 min tranquille pour chauffer les jambes", "20 min easy to warm up the legs"),
        corps: [
          L("Roule à allure endurance (zone 2, conversation possible)", "Ride at endurance pace (zone 2, conversation possible)"),
          L("Garde une cadence fluide 85-90 rpm", "Keep a fluid cadence 85-90 rpm"),
          L("Mange/bois régulièrement (toutes les 30-45 min)", "Eat/drink regularly (every 30-45 min)"),
          L("Ajoute 2-3 accélérations de 3 min si tu te sens bien", "Add 2-3 accelerations of 3 min if you feel good")
        ],
        retour: L("10 min roulage souple", "10 min easy spinning"),
        conseil: L("L'objectif est l'endurance, pas la vitesse. Emporte de l'eau et un en-cas !", "The goal is endurance, not speed. Bring water and a snack!")
      };
    }
    return {
      titre: L("Endurance vélo", "Cycling endurance"),
      echauffement: L("10 min progressif", "10 min progressive"),
      corps: [
        L("Roule à allure régulière, zone 2-3", "Ride at steady pace, zone 2-3"),
        L("Cadence confortable autour de 90 rpm", "Comfortable cadence around 90 rpm"),
        L("Travaille ta position aérodynamique", "Work on your aero position"),
        L("Quelques sprints de 30s en fin si tu veux", "A few 30s sprints at the end if you want")
      ],
      retour: L("5 min souple", "5 min easy"),
      conseil: L("Garde une respiration régulière. Tu construis ta base d'endurance.", "Keep steady breathing. You're building your endurance base.")
    };
  }

  if (type === "course") {
    if (libelle.includes("Fractionné") || libelle.includes("VMA")) {
      return {
        titre: L("Fractionné course (VMA)", "Running intervals (VO2max)"),
        echauffement: L("15 min footing lent + 4 lignes droites + gammes", "15 min easy jog + 4 strides + drills"),
        corps: [
          L("Bloc rapide : ex 8×400m à allure 5km", "Fast block: ex 8×400m at 5km pace"),
          L("Récup : 1 min de marche/trot lent entre chaque", "Recovery: 1 min walk/slow jog between each"),
          L("Garde la même vitesse sur toutes les répétitions", "Keep the same speed on all reps"),
          L("Si trop dur : réduis à 6×400m", "If too hard: reduce to 6×400m")
        ],
        retour: L("10 min footing très lent", "10 min very slow jog"),
        conseil: L("Les fractionnés développent ta vitesse. Cours vite mais reste relâché dans le haut du corps.", "Intervals develop your speed. Run fast but stay relaxed in your upper body.")
      };
    }
    if (libelle.includes("Tempo")) {
      return {
        titre: L("Séance tempo course", "Running tempo session"),
        echauffement: L("15-20 min footing tranquille", "15-20 min easy jog"),
        corps: [
          L("Bloc tempo : 25-45 min à allure soutenue", "Tempo block: 25-45 min at sustained pace"),
          L("Allure 'confortablement dure' (tu peux dire 1 phrase courte)", "'Comfortably hard' pace (you can say one short sentence)"),
          L("Reste régulier, ne pars pas trop vite", "Stay steady, don't start too fast"),
          L("C'est l'allure que tu pourrais tenir ~1h en course", "It's the pace you could hold for ~1h in a race")
        ],
        retour: L("10 min footing lent", "10 min slow jog"),
        conseil: L("Le tempo améliore ton seuil. Tu dois finir en te disant 'j'aurais pu tenir un peu plus'.", "Tempo improves your threshold. You should finish thinking 'I could have held a bit longer'.")
      };
    }
    if (libelle.includes("Longue") || libelle.includes("longue")) {
      return {
        titre: L("Sortie longue course", "Long run"),
        echauffement: L("Commence directement en footing très lent", "Start directly with a very slow jog"),
        corps: [
          L("Cours à allure endurance fondamentale (lente !)", "Run at base endurance pace (slow!)"),
          L("Tu dois pouvoir parler facilement tout du long", "You should be able to talk easily throughout"),
          L("Augmente la durée progressivement chaque semaine", "Increase duration progressively each week"),
          L("Dernière partie : accélère légèrement si tu te sens bien", "Last part: speed up slightly if you feel good")
        ],
        retour: L("5 min marche + étirements", "5 min walk + stretching"),
        conseil: L("La sortie longue se court LENTEMENT. C'est la durée qui compte, pas la vitesse.", "The long run is run SLOWLY. It's the duration that counts, not the speed.")
      };
    }
    return {
      titre: L("Footing endurance", "Endurance jog"),
      echauffement: L("5 min marche rapide", "5 min brisk walk"),
      corps: [
        L("Footing à allure tranquille (zone 2)", "Easy-paced jog (zone 2)"),
        L("Respiration régulière, sans forcer", "Steady breathing, no strain"),
        L("Foulée souple et relâchée", "Smooth and relaxed stride"),
        L("Tu dois pouvoir tenir une conversation", "You should be able to hold a conversation")
      ],
      retour: L("Étirements légers 5-10 min", "Light stretching 5-10 min"),
      conseil: L("Le footing facile construit ta base. Ne te laisse pas tenter d'aller trop vite !", "Easy jogging builds your base. Don't be tempted to go too fast!")
    };
  }

  if (type === "brique") {
    return {
      titre: L("Séance brique (enchaînement)", "Brick session (back-to-back)"),
      echauffement: L("10 min vélo progressif", "10 min progressive cycling"),
      corps: [
        L("Partie vélo : roule à allure course", "Bike part: ride at race pace"),
        L("Transition rapide : pose le vélo, mets tes baskets vite", "Quick transition: drop the bike, get your shoes on fast"),
        L("Partie course : pars immédiatement courir", "Run part: start running immediately"),
        L("Tes jambes seront lourdes au début, c'est normal et voulu !", "Your legs will feel heavy at first, that's normal and intended!")
      ],
      retour: L("5 min marche + étirements", "5 min walk + stretching"),
      conseil: L("La brique habitue ton corps à courir après le vélo. C'est LA séance clé du triathlon.", "The brick gets your body used to running after cycling. It's THE key triathlon session.")
    };
  }

  return {
    titre: seance.libelle,
    echauffement: null,
    corps: [L("Séance d'entraînement", "Training session")],
    retour: null,
    conseil: ""
  };
}

function obtenirObjectif() {
  return JSON.parse(localStorage.getItem("triloObjectif")) || null;
}

// silencieux = true : simple mise à niveau ou changement de mois affiché → on ne
// touche pas à la date de modification et on n'envoie rien dans le compte.
function sauverObjectif(obj, silencieux) {
  if (!silencieux) obj.majLe = Date.now();
  localStorage.setItem("triloObjectif", JSON.stringify(obj));
  if (!silencieux && window.TriloCloud) window.TriloCloud.pousserPlusTard();
}

function supprimerObjectif() {
  localStorage.removeItem("triloObjectif");
  if (window.TriloCloud) window.TriloCloud.supprimer();
}

function majEtatCloud() {
  if (window.TriloCloud && window.TriloCloud.afficher) window.TriloCloud.afficher();
}

function getMeilleureSession(sport) {
  const sessions = JSON.parse(localStorage.getItem("triloSessions")) || [];
  let meilleure = null;
  sessions.forEach(s => {
    s.performances?.forEach(p => {
      if (p.sport === sport && (!meilleure || p.speed > meilleure.speed)) {
        meilleure = p;
      }
    });
  });
  return meilleure;
}

let _objTentatives = 0;
function afficherObjectif() {
  const zone = document.getElementById("objectifZone");
  if (!zone) return;

  // Vérifier connexion
  const estConnecte = window._triloUserConnected;
  if (estConnecte === undefined && _objTentatives < 10) {
    _objTentatives++;
    zone.innerHTML = `<div style="text-align:center;padding:20px;color:var(--text-muted);">⏳ Chargement...</div>`;
    setTimeout(afficherObjectif, 400);
    return;
  }

  // Après 10 tentatives OU si on a la réponse : on continue
  if (estConnecte !== true) {
    zone.innerHTML = `
      <div class="objectif-locked">
        🔒 <strong>Connecte-toi pour définir ton objectif</strong>
        <p style="margin-top:8px;font-size:13px;color:var(--text-muted);">L'objectif personnalisé et le calendrier d'entraînement sont réservés aux membres Trilo.</p>
      </div>
    `;
    return;
  }

  const obj = obtenirObjectif();

  if (!obj) {
    // Formulaire complet
    zone.innerHTML = `
      <p class="objectif-intro">${L("Définis ton objectif et Trilo te crée un plan d'entraînement personnalisé avec un calendrier semaine par semaine.", "Set your goal and Trilo creates a personalized training plan with a week-by-week calendar.")}</p>

      <div class="objectif-form-complet">

        <div class="cal-field">
          <label>🎯 ${L("Type de course visée (facultatif)", "Target race type (optional)")}</label>
          <select id="objProgramme">
            <option value="">${L("— Plan adapté à mon sport —", "— Plan suited to my sport —")}</option>
            <option value="triathlon_xs">Triathlon XS (${L("Découverte", "Beginner")})</option>
            <option value="triathlon_s">Triathlon Sprint (S)</option>
            <option value="triathlon_m">${L("Triathlon Olympique (M)", "Olympic Triathlon (M)")}</option>
            <option value="triathlon_half">Half Ironman 70.3</option>
            <option value="triathlon_ironman">Ironman</option>
            <option value="marathon">Marathon (42km)</option>
            <option value="semi">${L("Semi-Marathon (21km)", "Half-Marathon (21km)")}</option>
          </select>
        </div>

        <div class="cal-field">
          <label>🏊🚴🏃 ${L("Sport à analyser (perf actuelle)", "Sport to analyze (current perf)")}</label>
          <select id="objSport">
            <option value="course">🏃 ${L("Course à pied", "Running")}</option>
            <option value="vélo">🚴 ${L("Vélo", "Cycling")}</option>
            <option value="natation">🏊 ${L("Natation", "Swimming")}</option>
          </select>
        </div>

        <div class="objectif-fields">
          <input id="objDistance" type="number" placeholder="${L("Distance", "Distance")}" step="0.1">
          <span id="objUnite" style="color:var(--text-muted);align-self:center;">km</span>
          <input id="objTemps" type="text" placeholder="${L("Temps cible (facultatif, ex: 50:00)", "Target time (optional, ex: 50:00)")}">
        </div>

        <div class="cal-field">
          <label>👥 ${L("Catégorie d'âge (facultatif)", "Age category (optional)")}</label>
          <select id="objCategorie">
            <option value="">${L("— Choisis ta catégorie —", "— Choose your category —")}</option>
            <option value="Benjamins">${L("Benjamins (12-13 ans)", "U13 (12-13 yrs)")}</option>
            <option value="Minimes">${L("Minimes (14-15 ans)", "U15 (14-15 yrs)")}</option>
            <option value="Cadets">${L("Cadets (16-17 ans)", "U17 (16-17 yrs)")}</option>
            <option value="Juniors">${L("Juniors (18-19 ans)", "Juniors (18-19 yrs)")}</option>
            <option value="Seniors">${L("Seniors (20-39 ans)", "Seniors (20-39 yrs)")}</option>
            <option value="Masters">${L("Masters (40+ ans)", "Masters (40+ yrs)")}</option>
          </select>
        </div>

        <div class="cal-field">
          <label>📅 ${L("Durée du plan d'entraînement", "Training plan duration")}</label>
          <select id="objSemaines">
            <option value="4">4 ${L("semaines", "weeks")}</option>
            <option value="8" selected>8 ${L("semaines", "weeks")}</option>
            <option value="12">12 ${L("semaines (recommandé)", "weeks (recommended)")}</option>
            <option value="16">16 ${L("semaines", "weeks")}</option>
          </select>
        </div>

        <button id="objSaveBtn" class="objectif-save-btn">🚀 ${L("Générer mon plan", "Generate my plan")}</button>
      </div>
    `;

    document.getElementById("objSport")?.addEventListener("change", (e) => {
      const unite = document.getElementById("objUnite");
      if (unite) unite.textContent = e.target.value === "natation" ? "m" : "km";
    });

    document.getElementById("objSaveBtn")?.addEventListener("click", () => {
      let programme   = document.getElementById("objProgramme").value;
      const sport     = document.getElementById("objSport").value;
      const distance  = parseFloat(document.getElementById("objDistance").value);
      const tempsStr  = document.getElementById("objTemps").value;
      const categorie = document.getElementById("objCategorie").value;
      const semaines  = parseInt(document.getElementById("objSemaines").value);

      if (!distance || distance <= 0) return alert("Entre une distance valide !");

      // Si aucun type de course choisi, adapter le plan au sport sélectionné
      if (!programme) {
        if (sport === "course")   programme = "course_libre";
        else if (sport === "vélo") programme = "velo_libre";
        else                       programme = "natation_libre";
      }

      // Temps facultatif
      let tempsMin = 0;
      if (tempsStr) {
        const parts = tempsStr.split(":");
        if (parts.length === 2) tempsMin = Number(parts[0]) + Number(parts[1])/60;
        else if (parts.length === 3) tempsMin = Number(parts[0])*60 + Number(parts[1]) + Number(parts[2])/60;
        else return alert("Format temps invalide ! Ex: 50:00 ou 1:30:00");

        if (tempsMin <= 0) return alert("Temps invalide !");
      }

      sauverObjectif({
        programme, sport, distance, tempsMin, categorie, semaines,
        dateDebut: new Date().toISOString(),
        moisAffiche: new Date().getMonth(),
        anneeAffichee: new Date().getFullYear()
      });
      afficherObjectif();
    });

    majEtatCloud();
    return;
  }

  // Plan jour par jour (suivi des séances). Les anciens objectifs sont mis à niveau ici.
  if (window.TriloAdapt && window.TriloAdapt.assurerJours(obj, PROGRAMMES)) sauverObjectif(obj, true);

  // Objectif défini : afficher le récap + calendrier
  const { sport, distance, tempsMin, categorie, programme, semaines } = obj;
  const unite = sport === "natation" ? "m" : "km";
  const sportEmoji = sport === "natation" ? "🏊" : sport === "vélo" ? "🚴" : "🏃";

  const aTemps = tempsMin && tempsMin > 0;

  // Calculer vitesse cible et progression (seulement si temps défini)
  let vitesseCible = 0;
  let pctProgression = 0;
  let statut = "non-evalue";

  if (aTemps) {
    if (sport === "natation") vitesseCible = distance / tempsMin;
    else vitesseCible = distance / (tempsMin / 60);

    const meilleure = getMeilleureSession(sport);
    if (meilleure) {
      pctProgression = Math.min(100, Math.round((meilleure.speed / vitesseCible) * 100));
      if (meilleure.speed >= vitesseCible) statut = "atteint";
      else if (pctProgression >= 90) statut = "proche";
      else if (pctProgression >= 70) statut = "bon-debut";
      else statut = "loin";
    }
  } else {
    statut = "sans-temps";
  }

  const colors = {
    "atteint": "#10b981", "proche": "#00d4ff", "bon-debut": "#f59e0b",
    "loin": "#ef4444", "non-evalue": "#4a6080", "sans-temps": "#8b5cf6"
  };
  const messages = {
    "atteint": "🎉 Objectif atteint !",
    "proche": "💪 Tu y es presque !",
    "bon-debut": "👍 Bon début !",
    "loin": "🔥 Le chemin est long mais faisable",
    "non-evalue": "📊 Fais une analyse pour voir ta progression",
    "sans-temps": "🎯 Objectif sans temps cible — concentre-toi sur la distance"
  };

  // Format temps
  let tempsAffiche = "";
  if (aTemps) {
    const h = Math.floor(tempsMin / 60);
    const m = Math.floor(tempsMin % 60);
    tempsAffiche = h > 0 ? `${h}h${m.toString().padStart(2,"0")}min` : `${m}min`;
  }

  const titreObjectif = programme && PROGRAMMES[programme]
    ? PROGRAMMES[programme].label
    : `Objectif ${sport === "natation" ? "Natation" : sport === "vélo" ? "Vélo" : "Course"}`;

  let html = `
    <div class="objectif-recap">
      <div class="objectif-cible">
        <span class="objectif-sport-emoji">${sportEmoji}</span>
        <div>
          <h3>${titreObjectif}</h3>
          <p>${distance}${unite}${aTemps ? ` en ${tempsAffiche}` : ""}${categorie ? ` · ${categorie}` : ""}</p>
        </div>
      </div>

      ${aTemps ? `
      <div class="objectif-progress-zone">
        <div class="objectif-progress-bar">
          <div class="objectif-progress-fill" style="width:${pctProgression}%;background:${colors[statut]};"></div>
        </div>
        <p class="objectif-progress-text" style="color:${colors[statut]};">
          <strong>${pctProgression}%</strong> — ${messages[statut]}
        </p>
      </div>
      ` : `
      <div class="objectif-progress-zone">
        <p class="objectif-progress-text" style="color:${colors[statut]};">
          ${messages[statut]}
        </p>
      </div>
      `}
    </div>
  `;

  // Calendrier intégré SEULEMENT si un programme est choisi
  if (programme && PROGRAMMES[programme]) {
    html += genererHTMLCalendrier(obj);
  }

  if (programme && PROGRAMMES[programme] && window.TriloAgenda) {
    html += `
      <div class="agenda-bloc" id="agendaBloc">
        <strong>📅 ${L("Rappels dans ton agenda", "Reminders in your calendar")}</strong>
        <p>${L("Télécharge ton plan : chaque séance arrive dans Google Agenda, Apple Calendrier ou Outlook, avec un rappel.", "Download your plan: each session lands in Google Calendar, Apple Calendar or Outlook, with a reminder.")}</p>
        <div class="agenda-ligne">
          <label for="agendaHeure">${L("Heure", "Time")}</label>
          <input type="time" id="agendaHeure" value="${localStorage.getItem("triloAgendaHeure") || "18:00"}">
          <button type="button" id="agendaBtn" class="objectif-save-btn">⬇️ ${L("Ajouter à mon agenda (.ics)", "Add to my calendar (.ics)")}</button>
        </div>
        <p class="agenda-note" id="agendaNote">${L("Ce sont des rappels de ton agenda, pas des notifications de Trilo. Si tu changes ton plan (imprévu), retélécharge le fichier.", "These are reminders from your calendar, not Trilo notifications. If your plan changes (setback), download the file again.")}</p>
      </div>`;
  }

  html += `<button id="objDeleteBtn" class="objectif-delete-btn">🔄 Définir un nouvel objectif</button>`;

  zone.innerHTML = html;

  // Events nav calendrier
  document.getElementById("calPrevBtn")?.addEventListener("click", () => {
    const o = obtenirObjectif();
    o.moisAffiche--;
    if (o.moisAffiche < 0) { o.moisAffiche = 11; o.anneeAffichee--; }
    sauverObjectif(o, true);
    afficherObjectif();
  });

  document.getElementById("calNextBtn")?.addEventListener("click", () => {
    const o = obtenirObjectif();
    o.moisAffiche++;
    if (o.moisAffiche > 11) { o.moisAffiche = 0; o.anneeAffichee++; }
    sauverObjectif(o, true);
    afficherObjectif();
  });

  document.getElementById("agendaBtn")?.addEventListener("click", () => {
    const o = obtenirObjectif();
    const heure = document.getElementById("agendaHeure")?.value || "18:00";
    try { localStorage.setItem("triloAgendaHeure", heure); } catch (e) {}
    const aujourdhui = window.TriloAdapt ? window.TriloAdapt.cleDate(new Date()) : null;
    const r = window.TriloAgenda.telecharger(o.jours || [], { heure, lang: objLang(), aujourdhui, inclureDetail: window._triloIsPremium === true });
    const note = document.getElementById("agendaNote");
    if (note && !r.nombre) note.textContent = L("Aucune séance à venir à ajouter.", "No upcoming session to add.");
    else if (note) note.textContent = L(`✅ ${r.nombre} séances prêtes : ouvre le fichier téléchargé pour les ajouter à ton agenda.`, `✅ ${r.nombre} sessions ready: open the downloaded file to add them to your calendar.`);
  });

  document.getElementById("objDeleteBtn")?.addEventListener("click", () => {
    if (confirm(L("Supprimer ton objectif et ton calendrier ?", "Delete your goal and your calendar?"))) {
      supprimerObjectif();
      afficherObjectif();
    }
  });

  if (typeof window.rafraichirForme === "function") window.rafraichirForme();
  majEtatCloud();
}

// ===== SUIVI DES SÉANCES + « J'AI UN IMPRÉVU » =====
function jourLabel(cle) {
  const d = window.TriloAdapt.dateDepuisCle(cle);
  return d.toLocaleDateString(objLang() === "en" ? "en-GB" : "fr-FR", { weekday: "long", day: "numeric", month: "long" });
}

function nomSport(type) {
  const noms = {
    natation: L("natation", "swimming"), "vélo": L("vélo", "cycling"),
    course: L("course à pied", "running"), brique: L("brique", "brick")
  };
  return noms[type] || type;
}

// Explique en une phrase ce que Trilo a fait pour un imprévu
function texteAdaptation(a) {
  switch (a.action) {
    case "legere":
      return L(`Je ne rattrape pas toute la séance : ce serait risqué. À la place, j'ai mis une séance facile de ${a.duree} min de ${nomSport(a.sport)} le ${jourLabel(a.vers)}, pour garder ton rythme.`,
               `I'm not making up the whole session: that would be risky. Instead I added an easy ${a.duree}-minute ${nomSport(a.sport)} session on ${jourLabel(a.vers)} to keep your rhythm.`);
    case "prolongee":
      return L(`Je ne rattrape pas la séance. J'ai seulement ajouté +${a.bonus} min d'endurance facile à ta prochaine séance de ${nomSport(a.sport)} (${jourLabel(a.vers)}).`,
               `I'm not making up the session. I only added +${a.bonus} min of easy endurance to your next ${nomSport(a.sport)} session (${jourLabel(a.vers)}).`);
    case "allegee":
      return L(`Tu as déjà manqué 2 grosses séances cette semaine : je n'ajoute rien et j'ai allégé la séance du ${jourLabel(a.allegee)}. Fais seulement les deux tiers des séries.`,
               `You've already missed 2 big sessions this week: I'm adding nothing and I made the ${jourLabel(a.allegee)} session lighter. Do only two thirds of the sets.`);
    case "repos":
      return L("C'est un jour de repos, il n'y a rien à adapter.", "It's a rest day, there's nothing to adapt.");
    default:
      return L("Pas de rattrapage : une séance ratée ne se rattrape pas, et tout entasser serait risqué. Ta semaine ne change pas.",
               "No catch-up: a missed session can't be made up, and cramming everything in would be risky. Your week doesn't change.");
  }
}

// Retrouve l'adaptation faite pour un imprévu (pour la réafficher dans la séance)
function adaptationStockee(jours, dateStr) {
  const k = jours.findIndex(j => j.eff && j.eff.from === dateStr);
  if (k < 0) return { action: "tombe" };
  const e = jours[k].eff;
  return { action: e.origine, vers: jours[k].date, allegee: jours[k].date, bonus: e.bonus, duree: window.TriloAdapt.minutes(e.libelle), sport: e.type };
}

function banniereImprevu(a, dateStr) {
  return `
    <div class="cal-banniere">
      <strong>🔄 ${L("J'ai adapté ta semaine", "I adapted your week")}</strong>
      <p>${texteAdaptation(a)}</p>
      <p class="cal-banniere-prudence">${L("Si ton imprévu est une blessure ou une maladie, ignore ces ajouts et repose-toi.", "If your setback is an injury or illness, ignore these additions and rest.")}</p>
      <button class="cal-banniere-btn" onclick="window._triloStatut('${dateStr}', null)">↩️ ${L("Annuler", "Undo")}</button>
    </div>`;
}

function fermerPopupSeance() {
  document.getElementById("seancePopup")?.classList.remove("seance-popup-show");
}

// statut : "fait" | "rate" | "imprevu" | null (retirer)
window._triloStatut = function(dateStr, statut) {
  const T = window.TriloAdapt;
  const obj = obtenirObjectif();
  if (!T || !obj || !obj.jours) return;
  const idx = obj.jours.findIndex(j => j.date === dateStr);
  if (idx < 0) return;

  // « J'ai un imprévu » : réservé à Premium
  if (statut === "imprevu" && window._triloIsPremium !== true) {
    const zone = document.getElementById("popupImprevuLock");
    if (zone) zone.style.display = "block";
    return;
  }

  const aujourdhui = T.indexAujourdhui(obj.jours, T.cleDate(new Date()));
  const res = T.appliquerStatut(obj, idx, statut, aujourdhui);
  sauverObjectif(obj);
  if (statut === "imprevu") window._triloBanniere = banniereImprevu(res, dateStr);
  fermerPopupSeance();
  afficherObjectif();
};

function genererHTMLCalendrier(obj) {
  const T = window.TriloAdapt;
  const isPremium = window._triloIsPremium === true;
  const moisNoms = objLang() === "en"
    ? ["January","February","March","April","May","June","July","August","September","October","November","December"]
    : ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
  const jourNoms = objLang() === "en"
    ? ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]
    : ["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"];

  const mois  = obj.moisAffiche;
  const annee = obj.anneeAffichee;
  const jours = obj.jours || [];
  const index = {};
  jours.forEach((j, i) => { index[j.date] = i; });
  const aujourdhui = T.cleDate(new Date());

  // Message « J'ai adapté ta semaine » : affiché une seule fois
  const banniere = window._triloBanniere || "";
  window._triloBanniere = "";

  const premierJour = new Date(annee, mois, 1);
  const dernierJour = new Date(annee, mois + 1, 0);
  const decalage = (premierJour.getDay() + 6) % 7;

  let html = `
    <div style="margin-top:24px;padding-top:24px;border-top:1px solid var(--border);">
      <h4 style="font-family:'Bebas Neue',sans-serif;font-size:16px;letter-spacing:3px;color:var(--text-muted);margin-bottom:14px;">📅 ${L("CALENDRIER D'ENTRAÎNEMENT", "TRAINING CALENDAR")}</h4>

      ${banniere}

      <div class="cal-header">
        <button id="calPrevBtn" class="cal-nav-btn">←</button>
        <h3>${moisNoms[mois]} ${annee}</h3>
        <button id="calNextBtn" class="cal-nav-btn">→</button>
      </div>

      <div class="cal-legende">
        <span>✅ ${L("faite", "done")}</span><span>❌ ${L("ratée", "missed")}</span><span>🔄 ${L("imprévu", "setback")}</span><span>✨ ${L("séance adaptée", "adapted session")}</span>
        <span class="cal-legende-aide">${L("Touche une séance pour la valider", "Tap a session to log it")}</span>
      </div>

      <div class="cal-grid">
        ${jourNoms.map(j => `<div class="cal-day-name">${j}</div>`).join("")}
  `;

  for (let i = 0; i < decalage; i++) {
    html += `<div class="cal-cell cal-empty"></div>`;
  }

  // Stocker les séances pour le popup (clic)
  window._triloSeancesCal = {};

  for (let d = 1; d <= dernierJour.getDate(); d++) {
    const dateStr = T.cleDate(new Date(annee, mois, d));
    const idx = index[dateStr];
    const isToday = dateStr === aujourdhui;

    if (idx !== undefined) {
      const jour = jours[idx];
      const seance = T.effective(jour);
      const color = TYPES_COULEURS[seance.type] || "#4a6080";
      const detail = isPremium && seance.premium
        ? `<div class="cal-cell-detail">${seance.premium}</div>`
        : seance.premium ? `<div class="cal-cell-locked">🔒</div>` : "";
      const reposClass = seance.type === "repos" ? "cal-cell-repos" : "";
      const badge = jour.statut === "fait" ? "✅" : jour.statut === "rate" ? "❌" : jour.statut === "imprevu" ? "🔄" : "";
      const statutClass = jour.statut ? ` cal-st-${jour.statut}` : "";
      const adaptClass = jour.eff ? " cal-adapt" : "";
      const cellId = `cal-${dateStr}`;
      window._triloSeancesCal[cellId] = { dateStr, jour: d, idx };
      html += `
        <div class="cal-cell cal-cell-clickable ${isToday ? "cal-today" : ""} ${reposClass}${statutClass}${adaptClass}" style="border-left:3px solid ${color};" onclick="window._triloOuvrirSeance('${cellId}')">
          <div class="cal-cell-day">${d}${badge ? `<span class="cal-badge">${badge}</span>` : ""}${jour.eff ? `<span class="cal-badge">✨</span>` : ""}</div>
          <div class="cal-cell-label">${trad_libelle(seance.libelle)}</div>
          ${detail}
        </div>
      `;
    } else {
      html += `<div class="cal-cell ${isToday ? "cal-today" : ""}"><div class="cal-cell-day">${d}</div></div>`;
    }
  }

  html += `</div>`;

  if (!isPremium) {
    html += `
      <div class="cal-premium-teaser">
        🔒 <strong>Trilo Premium</strong> : ${L("détails de chaque séance (séries, allures, récupération) et bouton « J'ai un imprévu » qui adapte ta semaine", "full details of each session (sets, paces, recovery) and the “I have a setback” button that adapts your week")}
      </div>
    `;
  }

  html += `</div>`;
  return html;
}

// Ouvrir le popup détaillé d'une séance
window._triloOuvrirSeance = function(cellId) {
  const T = window.TriloAdapt;
  const data = window._triloSeancesCal?.[cellId];
  const obj = obtenirObjectif();
  if (!data || !obj || !obj.jours || !T) return;

  const isPremium = window._triloIsPremium === true;
  const jours = obj.jours;
  const jourPlan = jours[data.idx];
  const seance = T.effective(jourPlan);
  const jour = data.jour;
  const details = genererDetailsSeance(seance);
  const color = TYPES_COULEURS[seance.type] || "#4a6080";
  const aujourdhui = T.cleDate(new Date());
  const estRepos = seance.type === "repos";

  let popup = document.getElementById("seancePopup");
  if (!popup) {
    popup = document.createElement("div");
    popup.id = "seancePopup";
    popup.className = "seance-popup";
    document.body.appendChild(popup);
  }

  // Contenu détaillé
  let contenuDetails = "";

  if (estRepos) {
    contenuDetails = `
      <div class="seance-popup-section">
        <ul>${details.corps.map(c => `<li>${c}</li>`).join("")}</ul>
      </div>
    `;
  } else if (isPremium) {
    // Premium : tous les détails
    contenuDetails = `
      ${details.echauffement ? `
      <div class="seance-popup-section">
        <h4>🔥 ${L("Échauffement", "Warm-up")}</h4>
        <p>${details.echauffement}</p>
      </div>` : ""}
      <div class="seance-popup-section">
        <h4>💪 ${L("Corps de séance", "Main set")}</h4>
        <ul>${details.corps.map(c => `<li>${c}</li>`).join("")}</ul>
      </div>
      ${details.retour ? `
      <div class="seance-popup-section">
        <h4>🧊 ${L("Retour au calme", "Cool-down")}</h4>
        <p>${details.retour}</p>
      </div>` : ""}
    `;
  } else {
    // Gratuit : aperçu + teaser premium
    contenuDetails = `
      <div class="seance-popup-section">
        <h4>💪 ${L("Aperçu", "Preview")}</h4>
        <p>${seance.premium || seance.libelle}</p>
      </div>
      <div class="seance-popup-premium">
        🔒 <strong>${L("Passe Premium", "Go Premium")}</strong> ${L("pour voir le détail complet : échauffement, séries précises, allures et retour au calme.", "to see the full details: warm-up, precise sets, paces and cool-down.")}
      </div>
    `;
  }

  // Séance adaptée par Trilo : on explique pourquoi
  let blocAdapt = "";
  if (jourPlan.eff) {
    const pourquoi = {
      legere: L("Séance facile ajoutée pour garder ton rythme après un imprévu.", "Easy session added to keep your rhythm after a setback."),
      prolongee: L("Un peu d'endurance facile ajoutée après un imprévu.", "A little easy endurance added after a setback."),
      allegee: L("Séance allégée : tu as manqué 2 grosses séances. Fais environ les deux tiers des séries.", "Lighter session: you missed 2 big sessions. Do about two thirds of the sets.")
    }[jourPlan.eff.origine];
    if (pourquoi) blocAdapt = `<div class="seance-popup-adapt">✨ ${pourquoi}</div>`;
  }

  // Routine de renforcement / mobilité liée à la séance
  let blocRoutine = "";
  const routine = window.TriloRoutines
    ? window.TriloRoutines.pour(seance, data.idx > 0 ? T.effective(jours[data.idx - 1]) : null, objLang())
    : null;
  if (routine) {
    blocRoutine = `
      <div class="seance-popup-routine">
        <h4>${routine.emoji} ${L("Routine conseillée", "Suggested routine")} · ${routine.duree} min</h4>
        <p class="routine-titre"><strong>${routine.titre}</strong> — ${routine.quand}</p>
        <ul>${routine.exos.map(e => `<li>${e}</li>`).join("")}</ul>
        <p class="routine-prudence">${routine.prudence}</p>
      </div>`;
  }

  // Suivi : fait / ratée / imprévu
  let blocSuivi = "";
  if (!estRepos) {
    const futur = jourPlan.date > aujourdhui;
    const st = jourPlan.statut;
    if (!st) {
      blocSuivi = `
        <div class="seance-suivi">
          <h4>${L("Comment ça s'est passé ?", "How did it go?")}</h4>
          <div class="seance-suivi-btns">
            ${futur ? "" : `<button class="suivi-btn suivi-fait" onclick="window._triloStatut('${jourPlan.date}','fait')">✅ ${L("Faite", "Done")}</button>
            <button class="suivi-btn suivi-rate" onclick="window._triloStatut('${jourPlan.date}','rate')">❌ ${L("Ratée", "Missed")}</button>`}
            <button class="suivi-btn suivi-imprevu" onclick="window._triloStatut('${jourPlan.date}','imprevu')">🔄 ${L("J'ai un imprévu", "I have a setback")}${isPremium ? "" : " 🔒"}</button>
          </div>
          <div id="popupImprevuLock" class="seance-popup-premium" style="display:none;margin-top:10px;">
            🔒 <strong>${L("Fonction Premium", "Premium feature")}</strong> — ${L("quand tu as un imprévu, Trilo recalcule ta semaine sans te mettre en danger.", "when you have a setback, Trilo recalculates your week without putting you at risk.")}
            <a href="premium.html" style="color:var(--accent);">${L("Découvrir Premium", "Discover Premium")}</a>
          </div>
        </div>`;
    } else {
      const libStatut = { fait: L("✅ Séance faite", "✅ Session done"), rate: L("❌ Séance ratée", "❌ Session missed"), imprevu: L("🔄 Imprévu", "🔄 Setback") }[st];
      blocSuivi = `
        <div class="seance-suivi">
          <h4>${libStatut}</h4>
          ${st === "imprevu" ? `<p class="seance-suivi-texte">${texteAdaptation(adaptationStockee(jours, jourPlan.date))}</p>` : ""}
          <div class="seance-suivi-btns">
            <button class="suivi-btn" onclick="window._triloStatut('${jourPlan.date}', null)">↩️ ${st === "imprevu" ? L("Annuler l'imprévu (plan d'origine)", "Undo the setback (original plan)") : L("Retirer", "Remove")}</button>
          </div>
        </div>`;
    }
  }

  popup.innerHTML = `
    <div class="seance-popup-overlay" onclick="document.getElementById('seancePopup').classList.remove('seance-popup-show')"></div>
    <div class="seance-popup-content" style="border-top:4px solid ${color};">
      <button class="seance-popup-close" onclick="document.getElementById('seancePopup').classList.remove('seance-popup-show')">✕</button>
      <div class="seance-popup-header">
        <span class="seance-popup-emoji">${seance.libelle.match(/\p{Emoji}/u)?.[0] || "📋"}</span>
        <div>
          <h3>${details.titre}</h3>
          <p>${L("Jour", "Day")} ${jour} · ${trad_libelle(seance.libelle.replace(/\p{Emoji}/u, "").trim())}</p>
        </div>
      </div>
      ${blocAdapt}
      ${contenuDetails}
      ${details.conseil ? `
      <div class="seance-popup-conseil">
        <strong>💡 ${L("Conseil du coach", "Coach tip")}</strong>
        <p>${details.conseil}</p>
      </div>` : ""}
      ${blocRoutine}
      ${blocSuivi}
    </div>
  `;

  popup.classList.add("seance-popup-show");
};

window.rafraichirObjectif = function() {
  _objTentatives = 0;
  afficherObjectif();
};
window.rafraichirCalendrier = afficherObjectif;
