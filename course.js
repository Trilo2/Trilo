/* =========================
   PRÉPARE TA COURSE — TRILO
   La « 4e discipline » : transitions, matériel, météo, nutrition.
   - Checklist qui s'adapte à la distance, à la météo et à l'eau
   - Calcul de nutrition et d'hydratation (repères généraux)
   Tout reste dans ton navigateur (rien n'est envoyé).
========================= */
(function () {
  "use strict";

  function lang() { return localStorage.getItem("triloLangue") || "fr"; }
  function L(fr, en) { return lang() === "en" ? en : fr; }

  // ---------- Formats (distances habituelles : vérifie celles de ta course) ----------
  const FORMATS = [
    { id: "xs",   nom: "XS",                    natation: 400,  velo: 10,  course: 2.5,  veloMin: 25,  courseMin: 20 },
    { id: "s",    nom: "Sprint (S)",            natation: 750,  velo: 20,  course: 5,    veloMin: 45,  courseMin: 30 },
    { id: "m",    get nom() { return L("Olympique (M)", "Olympic (M)"); }, natation: 1500, velo: 40,  course: 10,   veloMin: 90,  courseMin: 55 },
    { id: "half", nom: "Half / 70.3",           natation: 1900, velo: 90,  course: 21.1, veloMin: 180, courseMin: 120 },
    { id: "full", nom: "Ironman",               natation: 3800, velo: 180, course: 42.2, veloMin: 390, courseMin: 270 }
  ];
  const INDEX_FORMAT = { xs: 0, s: 1, m: 2, half: 3, full: 4 };

  // ---------- État (mémorisé dans le navigateur) ----------
  const CLE = "triloCourse";
  const DEFAUT = { format: "s", temp: "doux", pluie: false, eau: "fraiche", intensite: "moderee", poids: "", age: "", veloMin: null, courseMin: null, checks: {} };
  let etat = Object.assign({}, DEFAUT);
  try { etat = Object.assign({}, DEFAUT, JSON.parse(localStorage.getItem(CLE) || "{}")); } catch (e) { /* ignore */ }
  if (!etat.checks || typeof etat.checks !== "object") etat.checks = {};
  function sauver() { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) { /* stockage indisponible */ } }

  function formatActuel() { return FORMATS.find(f => f.id === etat.format) || FORMATS[1]; }

  // ---------- Checklist ----------
  // si(c) : l'objet n'apparaît que si la condition est vraie. c = contexte de la course
  const GROUPES = [
    { id: "sac",   titre: () => L("🎒 La veille : le sac", "🎒 The day before: your bag") },
    { id: "t1",    titre: () => L("🏊→🚴 T1 : de la natation au vélo", "🏊→🚴 T1: swim to bike") },
    { id: "t2",    titre: () => L("🚴→🏃 T2 : du vélo à la course", "🚴→🏃 T2: bike to run") },
    { id: "apres", titre: () => L("🏁 Après la course", "🏁 After the race") }
  ];

  const ITEMS = [
    // --- Le sac ---
    { id: "tenue",   g: "sac", fr: "Tenue de triathlon (trifonction) ou maillot + short", en: "Triathlon suit (trisuit) or swimsuit + shorts" },
    { id: "lunettes",g: "sac", fr: "Lunettes de natation (+ une paire de rechange). Le bonnet est en général fourni", en: "Swim goggles (+ a spare pair). The swim cap is usually provided" },
    { id: "neo",     g: "sac", si: c => c.neoprene, fr: "Combinaison néoprène (autorisée ou non selon la température de l'eau : vérifie le règlement de la course)", en: "Wetsuit (allowed or not depending on water temperature: check the race rules)" },
    { id: "bonnet2", g: "sac", si: c => c.eau === "froide", fr: "2e bonnet (ou bonnet néoprène) et chaussons si l'eau est froide", en: "2nd cap (or neoprene cap) and booties if the water is cold" },
    { id: "velo",    g: "sac", fr: "Vélo révisé : pneus gonflés, freins et vitesses qui fonctionnent", en: "Bike checked: tyres pumped, brakes and gears working" },
    { id: "casque",  g: "sac", fr: "Casque homologué (obligatoire)", en: "Approved helmet (compulsory)" },
    { id: "crevaison", g: "sac", si: c => c.idx >= 1, fr: "Chambre à air, démonte-pneus et mini-pompe", en: "Spare tube, tyre levers and mini pump" },
    { id: "chaussures", g: "sac", fr: "Chaussures de course avec lacets élastiques (et chaussures de vélo si tu en as)", en: "Running shoes with elastic laces (and cycling shoes if you have them)" },
    { id: "dossard", g: "sac", fr: "Pièce d'identité, licence ou pass compétition, dossard et ceinture porte-dossard", en: "ID, licence or race pass, bib and race belt" },
    { id: "gourdes", g: "sac", fr: "Gourde(s) remplie(s) pour le vélo", en: "Filled bottle(s) for the bike" },
    { id: "nutri",   g: "sac", si: c => c.idx >= 2, fr: "Gels ou barres selon ton plan de nutrition (voir plus bas)", en: "Gels or bars following your nutrition plan (see below)" },
    { id: "vaseline",g: "sac", fr: "Crème anti-frottements (aisselles, cou, pieds)", en: "Anti-chafe cream (armpits, neck, feet)" },
    { id: "serviette", g: "sac", fr: "Petite serviette pour t'essuyer les pieds en T1", en: "Small towel to dry your feet in T1" },
    { id: "creme",   g: "sac", si: c => c.chaud, fr: "Crème solaire", en: "Sunscreen" },
    { id: "casquette", g: "sac", si: c => c.chaud, fr: "Casquette et lunettes de soleil", en: "Cap and sunglasses" },
    { id: "coupevent", g: "sac", si: c => c.froid || c.pluie, fr: "Coupe-vent léger ou gilet pour le vélo", en: "Light windbreaker or vest for the bike" },
    { id: "gants",   g: "sac", si: c => c.froid, fr: "Gants légers et manchettes", en: "Light gloves and arm warmers" },
    { id: "chaussettes", g: "sac", si: c => c.froid || c.pluie, fr: "Chaussettes sèches de rechange", en: "Dry spare socks" },
    { id: "poubelle",g: "sac", si: c => c.pluie, fr: "Grand sac poubelle pour protéger tes affaires de la pluie", en: "Large bin bag to keep your gear dry" },

    // --- T1 ---
    { id: "t1_neo",  g: "t1", si: c => c.neoprene, fr: "Descends la combinaison jusqu'à la taille dès la sortie de l'eau, retire-la en arrivant à ton emplacement", en: "Peel the wetsuit down to your waist as soon as you leave the water, take it off at your spot" },
    { id: "t1_casque", g: "t1", fr: "Casque mis et attaché AVANT de toucher ton vélo (sinon pénalité possible)", en: "Helmet on and clipped BEFORE touching your bike (otherwise a penalty is possible)" },
    { id: "t1_dossard", g: "t1", fr: "Dossard placé comme le demande le règlement de ta course", en: "Bib placed as your race rules require" },
    { id: "t1_soleil", g: "t1", si: c => c.chaud, fr: "Lunettes de soleil sur le casque, prêtes à enfiler", en: "Sunglasses on the helmet, ready to put on" },
    { id: "t1_veste", g: "t1", si: c => c.froid || c.pluie, fr: "Enfile ton coupe-vent (et tes gants s'il fait froid)", en: "Put on your windbreaker (and gloves if it's cold)" },
    { id: "t1_nutri", g: "t1", si: c => c.idx >= 1, fr: "Gourde et gels fixés sur le vélo, à portée de main", en: "Bottle and gels attached to the bike, within reach" },
    { id: "t1_sortie", g: "t1", fr: "Cours à côté du vélo jusqu'à la ligne de montée, puis monte seulement après", en: "Run beside your bike to the mount line, only get on after it" },

    // --- T2 ---
    { id: "t2_velo", g: "t2", fr: "Raccroche ton vélo au bon emplacement, puis retire ton casque (jamais avant)", en: "Rack your bike at the right spot, then take your helmet off (never before)" },
    { id: "t2_chaussures", g: "t2", fr: "Chaussures de course prêtes, lacets élastiques déjà serrés", en: "Running shoes ready, elastic laces already tight" },
    { id: "t2_dossard", g: "t2", fr: "Dossard tourné devant pour la course à pied (si le règlement le demande)", en: "Bib turned to the front for the run (if the rules require it)" },
    { id: "t2_casquette", g: "t2", si: c => c.chaud, fr: "Casquette sur la tête", en: "Cap on" },
    { id: "t2_gel", g: "t2", si: c => c.idx >= 2, fr: "Gel ou ravitaillement pour la course à pied", en: "Gel or fuel for the run" },

    // --- Après ---
    { id: "ap_boire", g: "apres", fr: "Boire et manger quelque chose dans les 30 minutes", en: "Drink and eat something within 30 minutes" },
    { id: "ap_marche", g: "apres", fr: "Marcher tranquillement 5 à 10 minutes avant de t'asseoir", en: "Walk gently for 5 to 10 minutes before sitting down" },
    { id: "ap_chaud", g: "apres", si: c => c.froid || c.pluie, fr: "Enfiler des vêtements secs et chauds tout de suite", en: "Put on dry, warm clothes straight away" },
    { id: "ap_velo", g: "apres", fr: "Récupérer ton vélo et tes affaires (respecte les horaires de sortie du parc à vélos)", en: "Collect your bike and gear (respect the bike park exit times)" }
  ];

  function contexte() {
    return {
      idx: INDEX_FORMAT[etat.format] ?? 1,
      chaud: etat.temp === "chaud", froid: etat.temp === "froid", pluie: !!etat.pluie,
      eau: etat.eau, neoprene: etat.eau !== "chaude"
    };
  }

  function conseilsMeteo() {
    const t = [];
    if (etat.temp === "chaud") t.push(L("Chaleur : bois dès le matin, mouille ta casquette aux ravitaillements, pars un peu moins vite et garde de la marge pour la course à pied.", "Heat: drink from the morning, wet your cap at aid stations, start a bit slower and keep something in the tank for the run."));
    if (etat.temp === "froid") t.push(L("Froid : garde tes vêtements au chaud jusqu'au dernier moment, échauffe-toi plus longtemps et protège tes mains et tes pieds sur le vélo.", "Cold: keep your clothes warm until the last moment, warm up longer and protect your hands and feet on the bike."));
    if (etat.pluie) t.push(L("Pluie : freine plus tôt, évite les lignes blanches et les plaques, prends les virages plus doucement et sors du parc à vélos avec prudence.", "Rain: brake earlier, avoid white lines and manhole covers, take corners more gently and leave the bike park carefully."));
    if (etat.eau === "froide") t.push(L("Eau froide : entre dans l'eau avant le départ pour t'habituer, souffle dans l'eau et commence tranquillement.", "Cold water: get in before the start to adapt, blow bubbles and start gently."));
    return t;
  }

  // ---------- Nutrition (repères généraux pour adultes entraînés) ----------
  function plageGlucides(min, sport) {
    if (sport === "velo") {
      if (min < 45) return [0, 0];
      if (min < 75) return [15, 30];
      if (min < 150) return [30, 60];
      return [60, 90];
    }
    if (min < 30) return [0, 0];
    if (min < 60) return [0, 30];
    if (min < 150) return [30, 60];
    return [40, 60];
  }
  function cible(plage, intensite) {
    const f = { facile: 0, moderee: 0.5, soutenue: 1 }[intensite] ?? 0.5;
    return Math.round((plage[0] + (plage[1] - plage[0]) * f) / 5) * 5;
  }
  function eauParHeure() {
    if (etat.temp === "chaud") return 700;
    if (etat.temp === "froid") return 400;
    return etat.pluie ? 450 : 500;
  }
  function duree(min) {
    const h = Math.floor(min / 60), m = Math.round(min % 60);
    return h > 0 ? `${h}h${String(m).padStart(2, "0")}` : `${m} min`;
  }

  function ageValide(a) {
    a = Number(a);
    return Number.isFinite(a) && a >= 5 && a <= 100 ? Math.round(a) : 0;
  }
  // Âge saisi sur cette page, sinon âge du profil (section « Ton profil » de la page Analyser)
  function ageActuel() {
    const saisi = ageValide(etat.age);
    if (saisi) return saisi;
    try { return ageValide((JSON.parse(localStorage.getItem("triloProfilPerf") || "{}")).age); } catch (e) { return 0; }
  }

  function blocSegment(emoji, nom, min, sport) {
    const plage = plageGlucides(min, sport);
    const h = min / 60;
    const eau = eauParHeure();
    let glucides;
    if (plage[1] === 0) {
      glucides = `<p>${L("Pas besoin de manger : de l'eau suffit (et une gorgée de boisson sucrée si tu en as envie).", "No need to eat: water is enough (and a sip of sports drink if you like).")}</p>`;
    } else {
      const g = cible(plage, etat.intensite);
      const total = Math.round((g * h) / 5) * 5;
      const gels = Math.max(1, Math.round(total / 25));
      const par20 = Math.round(g / 3);
      glucides = `
        <p>${L("Glucides", "Carbs")} : <strong>≈ ${g} g/h</strong> <span class="nutri-plage">(${L("repère", "range")} ${plage[0]}–${plage[1]} g/h)</span></p>
        <p>${L("Au total", "In total")} : ≈ ${total} g ${L("soit environ", "about")} <strong>${gels} ${L(gels > 1 ? "gels de 25 g" : "gel de 25 g", gels > 1 ? "25 g gels" : "25 g gel")}</strong> ${L("ou équivalent", "or equivalent")}</p>
        <p>${L("Toutes les 20 min", "Every 20 min")} : ≈ ${par20} g ${L("de glucides", "of carbs")}</p>`;
    }
    const eauTotal = Math.round((eau * h) / 50) * 50;
    return `
      <div class="nutri-seg">
        <h4>${emoji} ${nom} · ${duree(min)}</h4>
        ${glucides}
        <p>${L("Eau", "Water")} : <strong>≈ ${eau} ml/h</strong> ${L("soit", "i.e.")} ≈ ${eauTotal} ml ${L("au total", "in total")}</p>
      </div>`;
  }

  function minutesVelo() { return etat.veloMin || formatActuel().veloMin; }
  function minutesCourse() { return etat.courseMin || formatActuel().courseMin; }

  // Champs de saisie (affichés une seule fois, pour ne pas perdre le focus)
  function champsNutrition() {
    return `
      <div class="course-grid">
        <div class="course-field">
          <label for="cVeloMin">🚴 ${L("Durée du vélo (min)", "Bike time (min)")}</label>
          <input id="cVeloMin" type="number" inputmode="numeric" min="5" max="900" step="5" value="${minutesVelo()}">
        </div>
        <div class="course-field">
          <label for="cCourseMin">🏃 ${L("Durée de la course à pied (min)", "Run time (min)")}</label>
          <input id="cCourseMin" type="number" inputmode="numeric" min="5" max="600" step="5" value="${minutesCourse()}">
        </div>
        <div class="course-field">
          <label for="cIntensite">${L("Intensité visée", "Target intensity")}</label>
          <select id="cIntensite">
            <option value="facile" ${etat.intensite === "facile" ? "selected" : ""}>${L("Facile (je finis la course)", "Easy (I just want to finish)")}</option>
            <option value="moderee" ${etat.intensite === "moderee" ? "selected" : ""}>${L("Modérée", "Moderate")}</option>
            <option value="soutenue" ${etat.intensite === "soutenue" ? "selected" : ""}>${L("Soutenue (je veux performer)", "Hard (I want to perform)")}</option>
          </select>
        </div>
        <div class="course-field">
          <label for="cAge">${L("Ton âge · facultatif", "Your age · optional")}</label>
          <input id="cAge" type="number" inputmode="numeric" min="5" max="100" step="1" value="${ageActuel() || ""}" placeholder="${L("Ex : 30", "Ex: 30")}">
        </div>
        <div class="course-field">
          <label for="cPoids">${L("Ton poids (kg) · facultatif", "Your weight (kg) · optional")}</label>
          <input id="cPoids" type="number" inputmode="numeric" min="20" max="200" step="1" value="${etat.poids || ""}" placeholder="${L("Ex : 65", "Ex: 65")}">
        </div>
      </div>`;
  }

  // Résultats (recalculés à chaque changement)
  function resultatsNutrition() {
    const age = ageActuel();

    // Moins de 16 ans : pas de chiffres, seulement des conseils simples
    if (age > 0 && age < 16) {
      return `
        <div class="course-avert course-avert-jeune">
          <strong>🌱 ${L("Tu as moins de 16 ans", "You are under 16")}</strong>
          <p>${L("Les quantités de glucides et d'eau calculées ici sont faites pour des adultes entraînés : je ne te les affiche pas. Pour ta nutrition de course, demande conseil à ton entraîneur ou à ton médecin.", "The carb and water amounts calculated here are designed for trained adults, so I don't show them for you. For your race nutrition, ask your coach or your doctor.")}</p>
          <ul>
            <li>${L("Mange un vrai repas environ 3 heures avant le départ (pâtes, riz, pain, fruit).", "Eat a proper meal about 3 hours before the start (pasta, rice, bread, fruit).")}</li>
            <li>${L("Bois régulièrement, par petites gorgées, pendant le vélo et la course.", "Drink regularly, in small sips, during the bike and the run.")}</li>
            <li>${L("Si ta course dure plus d'une heure, une banane ou une barre que tu connais déjà.", "If your race lasts more than an hour, a banana or a bar you already know.")}</li>
            <li>${L("Rien de nouveau le jour de la course : teste tout à l'entraînement.", "Nothing new on race day: test everything in training.")}</li>
          </ul>
        </div>`;
    }

    const poids = Number(etat.poids);
    const repas = poids >= 20 && poids <= 200
      ? `<div class="nutri-seg"><h4>🍝 ${L("Repas avant la course", "Pre-race meal")}</h4><p>${L("3 heures avant : repas riche en glucides et pauvre en graisses et en fibres (riz, pâtes blanches, pain, banane), environ", "3 hours before: a meal rich in carbs and low in fat and fibre (rice, white pasta, bread, banana), about")} <strong>${Math.round(poids * 2 / 5) * 5} g ${L("de glucides", "of carbs")}</strong> (≈ 2 g/kg).</p></div>`
      : "";

    const jeune = age >= 16 && age < 18
      ? `<div class="course-avert course-avert-jeune"><strong>🌱 ${L("Tu as moins de 18 ans", "You are under 18")}</strong> — ${L("ces repères sont faits pour des adultes entraînés. Parle de ta nutrition à ton entraîneur ou à ton médecin.", "these guidelines are designed for trained adults. Talk about your nutrition with your coach or doctor.")}</div>`
      : "";

    return `
      ${jeune}
      <div class="nutri-resultats">
        ${blocSegment("🚴", L("Vélo", "Bike"), minutesVelo(), "velo")}
        ${blocSegment("🏃", L("Course à pied", "Run"), minutesCourse(), "course")}
        ${repas}
      </div>
      <ul class="course-conseils">
        <li>${L("Commence à manger dans les 10 à 15 premières minutes du vélo : c'est le moment le plus facile après la natation.", "Start eating in the first 10 to 15 minutes of the bike: it's the easiest moment after the swim.")}</li>
        <li>${L("Au-delà d'1h30 d'effort ou par forte chaleur, pense au sel (boisson isotonique ou pastilles de sel), environ 300 à 600 mg de sodium par heure.", "Beyond 1h30 of effort or in hot weather, think about salt (isotonic drink or salt tablets), around 300 to 600 mg of sodium per hour.")}</li>
        <li>${L("Repères : un gel ≈ 25 g de glucides, une banane ≈ 25 g, une barre de céréales ≈ 25 à 30 g, 500 ml de boisson sportive ≈ 30 g.", "Guide: a gel ≈ 25 g of carbs, a banana ≈ 25 g, a cereal bar ≈ 25 to 30 g, 500 ml of sports drink ≈ 30 g.")}</li>
      </ul>`;
  }

  // ---------- Affichage ----------
  function options(liste, valeur) {
    return liste.map(([v, label]) => `<option value="${v}" ${v === valeur ? "selected" : ""}>${label}</option>`).join("");
  }

  function render() {
    const app = document.getElementById("courseApp");
    if (!app) return;
    const f = formatActuel();
    const c = contexte();
    const items = ITEMS.filter(i => !i.si || i.si(c));
    const faits = items.filter(i => etat.checks[i.id]).length;
    const pct = items.length ? Math.round((faits / items.length) * 100) : 0;
    const meteo = conseilsMeteo();

    const groupes = GROUPES.map(g => {
      const liste = items.filter(i => i.g === g.id);
      if (!liste.length) return "";
      return `
        <div class="check-groupe">
          <h4>${g.titre()}</h4>
          ${liste.map(i => `
            <label class="check-item ${etat.checks[i.id] ? "check-fait" : ""}">
              <input type="checkbox" data-check="${i.id}" ${etat.checks[i.id] ? "checked" : ""}>
              <span>${L(i.fr, i.en)}</span>
            </label>`).join("")}
        </div>`;
    }).join("");

    app.innerHTML = `
      <section class="course-card">
        <h2>🏁 ${L("Ta course", "Your race")}</h2>
        <div class="course-grid">
          <div class="course-field">
            <label for="cFormat">${L("Format", "Format")}</label>
            <select id="cFormat">${options(FORMATS.map(x => [x.id, x.nom]), etat.format)}</select>
          </div>
          <div class="course-field">
            <label for="cTemp">${L("Température prévue", "Expected temperature")}</label>
            <select id="cTemp">${options([
              ["chaud", L("☀️ Chaud (plus de 25 °C)", "☀️ Hot (over 25 °C / 77 °F)")],
              ["doux", L("🌤️ Doux (12 à 25 °C)", "🌤️ Mild (12 to 25 °C)")],
              ["froid", L("🥶 Froid (moins de 12 °C)", "🥶 Cold (under 12 °C / 54 °F)")]
            ], etat.temp)}</select>
          </div>
          <div class="course-field">
            <label for="cEau">${L("Eau (natation)", "Water (swim)")}</label>
            <select id="cEau">${options([
              ["chaude", L("Chaude (plus de 22 °C)", "Warm (over 22 °C / 72 °F)")],
              ["fraiche", L("Fraîche (16 à 22 °C)", "Cool (16 to 22 °C)")],
              ["froide", L("Froide (moins de 16 °C)", "Cold (under 16 °C / 61 °F)")]
            ], etat.eau)}</select>
          </div>
          <label class="course-pluie">
            <input id="cPluie" type="checkbox" ${etat.pluie ? "checked" : ""}> 🌧️ ${L("Pluie ou route mouillée", "Rain or wet roads")}
          </label>
        </div>
        <p class="course-dist">🏊 ${f.natation} m · 🚴 ${f.velo} km · 🏃 ${f.course} km <small>(${L("distances habituelles : vérifie celles de ta course", "usual distances: check your race's")})</small></p>
        ${meteo.length ? `<div class="course-meteo"><strong>${L("Selon la météo", "According to the weather")}</strong><ul>${meteo.map(m => `<li>${m}</li>`).join("")}</ul></div>` : ""}
      </section>

      <section class="course-card">
        <div class="check-head">
          <h2>✅ ${L("Checklist", "Checklist")}</h2>
          <span class="check-compteur"><strong>${faits}/${items.length}</strong> ${L("prêts", "ready")}</span>
        </div>
        <div class="check-barre"><div class="check-barre-fill" style="width:${pct}%"></div></div>
        ${groupes}
        <button id="cReset" class="course-btn-reset" type="button">↺ ${L("Tout décocher", "Uncheck all")}</button>
      </section>

      <section class="course-card">
        <h2>🍌 ${L("Nutrition et hydratation", "Nutrition and hydration")}</h2>
        <div id="cNutriChamps">${champsNutrition()}</div>
        <div id="cNutriRes">${resultatsNutrition()}</div>
        <div class="course-avert">
          <p>⚠️ ${L("Ce sont des repères généraux pour des adultes entraînés, pas un avis médical. Teste tout à l'entraînement : jamais de nouveauté le jour de la course. En cas de maladie (diabète, problème digestif…), demande conseil à ton médecin.", "These are general guidelines for trained adults, not medical advice. Test everything in training: nothing new on race day. If you have a medical condition (diabetes, digestive problems…), ask your doctor.")}</p>
        </div>
      </section>

      <section class="course-card">
        <h2>🧠 ${L("Les 5 réflexes de transition", "The 5 transition habits")}</h2>
        <ol class="course-reflexes">
          <li>${L("Repère ton emplacement avec des points fixes (arbre, panneau, couleur) : tout se ressemble quand on arrive essoufflé.", "Spot your rack with fixed landmarks (tree, sign, colour): everything looks the same when you arrive out of breath.")}</li>
          <li>${L("Prépare ton matériel dans l'ordre où tu vas t'en servir.", "Lay out your gear in the order you'll use it.")}</li>
          <li>${L("Casque d'abord à la sortie de l'eau, et retiré en dernier à l'arrivée du vélo.", "Helmet first after the swim, and last to come off after the bike.")}</li>
          <li>${L("Ne cours jamais avec ton vélo avant la ligne de montée : monte après.", "Never ride before the mount line: get on after it.")}</li>
          <li>${L("Entraîne-toi aux transitions : les secondes gagnées là sont gratuites.", "Practise your transitions: seconds saved there are free.")}</li>
        </ol>
        <p class="course-lien-analyse">${L("Pour savoir où tu en es avant la course :", "To see where you stand before the race:")} <a href="analyser.html">${L("analyse tes performances →", "analyse your performance →")}</a></p>
      </section>`;

    brancher();
  }

  function brancher() {
    const q = id => document.getElementById(id);
    q("cFormat")?.addEventListener("change", e => { etat.format = e.target.value; etat.veloMin = null; etat.courseMin = null; sauver(); render(); });
    q("cTemp")?.addEventListener("change", e => { etat.temp = e.target.value; sauver(); render(); });
    q("cEau")?.addEventListener("change", e => { etat.eau = e.target.value; sauver(); render(); });
    q("cPluie")?.addEventListener("change", e => { etat.pluie = e.target.checked; sauver(); render(); });
    q("cIntensite")?.addEventListener("change", e => { etat.intensite = e.target.value; sauver(); majNutrition(); });
    q("cVeloMin")?.addEventListener("change", e => { const v = Number(e.target.value); etat.veloMin = v >= 5 && v <= 900 ? v : null; sauver(); majNutrition(); });
    q("cCourseMin")?.addEventListener("change", e => { const v = Number(e.target.value); etat.courseMin = v >= 5 && v <= 600 ? v : null; sauver(); majNutrition(); });
    q("cAge")?.addEventListener("change", e => { etat.age = ageValide(e.target.value) || ""; sauver(); majNutrition(); });
    q("cPoids")?.addEventListener("change", e => { etat.poids = e.target.value; sauver(); majNutrition(); });
    document.querySelectorAll("[data-check]").forEach(box => {
      box.addEventListener("change", e => {
        const id = e.target.getAttribute("data-check");
        if (e.target.checked) etat.checks[id] = true; else delete etat.checks[id];
        sauver(); render();
      });
    });
    q("cReset")?.addEventListener("click", () => { etat.checks = {}; sauver(); render(); });
  }

  // Met à jour seulement les résultats de nutrition (les champs gardent leur focus)
  function majNutrition() {
    const zone = document.getElementById("cNutriRes");
    if (zone) zone.innerHTML = resultatsNutrition();
  }

  window.rafraichirCourse = render;
  if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", render);
  else render();
})();
