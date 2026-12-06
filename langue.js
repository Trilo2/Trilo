/* =========================
   SYSTÈME DE LANGUE FR/EN — TRILO
   Traduit les textes marqués data-i18n
========================= */

const TRADUCTIONS = {
  // Navbar
  "nav.accueil":     { fr: "🏠 Accueil",     en: "🏠 Home" },
  "nav.analyser":    { fr: "📊 Analyser",    en: "📊 Analyze" },
  "nav.calculateur": { fr: "🧮 Calculateur", en: "🧮 Calculator" },
  "nav.blog":        { fr: "📝 Blog",        en: "📝 Blog" },
  "nav.jeux":        { fr: "🎮 Jeux",        en: "🎮 Games" },

  // Import GPX/TCX
  "import.title":    { fr: "Importer depuis ta montre ou Strava", en: "Import from your watch or Strava" },
  "import.sub":      { fr: "Garmin, Polar, Suunto, Strava... Importe ton activité (.fit, .gpx ou .tcx) et les champs se remplissent tout seuls !", en: "Garmin, Polar, Suunto, Strava... Import your activity (.fit, .gpx or .tcx) and the fields fill in automatically!" },
  "import.btn":      { fr: "📂 Choisir un fichier (.fit / .gpx / .tcx)", en: "📂 Choose a file (.fit / .gpx / .tcx)" },

  // Dénivelé + conditions
  "sport.elev":      { fr: "Dénivelé positif (m) · optionnel", en: "Elevation gain (m) · optional" },
  "an.ph.elev":      { fr: "Ex : 150", en: "Ex: 150" },
  "meteo.title":     { fr: "CONDITIONS", en: "CONDITIONS" },
  "meteo.label":     { fr: "Météo pendant l'effort · optionnel", en: "Weather during the effort · optional" },
  "meteo.normal":    { fr: "Conditions normales", en: "Normal conditions" },
  "meteo.chaleur":   { fr: "Forte chaleur (plus de 28°C)", en: "Hot (over 28°C / 82°F)" },
  "meteo.vent":      { fr: "Vent fort", en: "Strong wind" },
  "meteo.pluie":     { fr: "Pluie", en: "Rain" },
  "meteo.froid":     { fr: "Froid (moins de 5°C)", en: "Cold (under 5°C / 41°F)" },
  "meteo.help":      { fr: "Ces conditions rendent l'effort plus difficile : Trilo ajuste légèrement ton score pour être plus juste.", en: "These conditions make the effort harder: Trilo slightly adjusts your score to be fairer." },
  "perf.title":      { fr: "TON PROFIL", en: "YOUR PROFILE" },
  "perf.age":        { fr: "Ton âge · optionnel", en: "Your age · optional" },
  "perf.ph.age":     { fr: "Ex : 35", en: "Ex: 35" },
  "perf.sexe":       { fr: "Sexe · optionnel", en: "Sex · optional" },
  "perf.nd":         { fr: "Je ne précise pas", en: "Prefer not to say" },
  "perf.homme":      { fr: "Homme", en: "Male" },
  "perf.femme":      { fr: "Femme", en: "Female" },
  "perf.help":       { fr: "Trilo calcule en plus un score ajusté à ton profil (estimation). Ton score principal et le classement ne changent pas. Ces infos restent sur ton appareil.", en: "Trilo also calculates a profile-adjusted score (estimate). Your main score and the leaderboard don't change. This info stays on your device." },

  // Page Jeux
  "jeux.title":      { fr: "Jeux Trilo", en: "Trilo Games" },
  "jeux.sub":        { fr: "Un nouveau défi chaque jour ! Reviens demain pour de nouvelles questions.", en: "A new challenge every day! Come back tomorrow for new questions." },
  "jeux.tab.quiz":   { fr: "❓ Quiz du jour", en: "❓ Daily quiz" },
  "jeux.tab.vf":     { fr: "✅ Vrai ou Faux", en: "✅ True or False" },
  "jeux.points":     { fr: "points aujourd'hui", en: "points today" },
  "jeux.streak":     { fr: "🔥 Jours de suite", en: "🔥 Day streak" },
  "jeux.record":     { fr: "⭐ Record points", en: "⭐ Points record" },
  "jeux.share":      { fr: "📋 Partager mon score", en: "📋 Share my score" },
  "jeux.next":       { fr: "Prochain quiz dans", en: "Next quiz in" },
  "jeux.next.vf":    { fr: "Nouveau défi demain", en: "New challenge tomorrow" },
  "jeux.vf.total":   { fr: "bonnes réponses", en: "correct answers" },
  "nav.objectifs":   { fr: "🎯 Objectifs",   en: "🎯 Goals" },
  "nav.dashboard":   { fr: "📈 Dashboard",   en: "📈 Dashboard" },
  "nav.profil":      { fr: "👤 Profil",      en: "👤 Profile" },
  "nav.premium":     { fr: "⭐ Premium",      en: "⭐ Premium" },

  // Landing
  "landing.subtitle":   { fr: "Analyse. Progresse. Domine.", en: "Analyze. Progress. Dominate." },
  "landing.desc":       { fr: "Un coach gratuit pour triathlètes : analyse tes séances de natation, vélo et course à pied, reçois des conseils simples et suis ta progression.", en: "A free coach for triathletes: analyse your swim, bike and run sessions, get simple advice and track your progress." },
  "landing.cta.free":   { fr: "🚀 Commencer gratuitement", en: "🚀 Start for free" },
  "landing.cta.premium":{ fr: "⭐ Passer Premium",          en: "⭐ Go Premium" },
  "landing.cta.analyse":{ fr: "📊 Analyser ma séance",      en: "📊 Analyse my session" },
  "landing.cta.exemple":{ fr: "Voir un exemple ↓",          en: "See an example ↓" },
  "etape.title":        { fr: "Comment ça marche ?",        en: "How does it work?" },
  "etape.1.t":          { fr: "Entre ta séance",            en: "Enter your session" },
  "etape.1.d":          { fr: "Distance et temps, ou un fichier de ta montre (.FIT, .GPX, .TCX).", en: "Distance and time, or a file from your watch (.FIT, .GPX, .TCX)." },
  "etape.2.t":          { fr: "Reçois ton score",           en: "Get your score" },
  "etape.2.d":          { fr: "Un score sur 100 par discipline, avec des conseils simples.", en: "A score out of 100 for each sport, with simple advice." },
  "etape.3.t":          { fr: "Suis ta progression",        en: "Track your progress" },
  "etape.3.d":          { fr: "Crée un objectif, suis ton plan et vois ta forme semaine après semaine.", en: "Set a goal, follow your plan and see your form week after week." },
  "ex.titre":           { fr: "Exemple de résultat",        en: "Example result" },
  "ex.swim":            { fr: "🏊 Natation · 1 000 m en 25:00", en: "🏊 Swim · 1,000 m in 25:00" },
  "ex.bike":            { fr: "🚴 Vélo · 30 km en 1h15",    en: "🚴 Bike · 30 km in 1h15" },
  "ex.run":             { fr: "🏃 Course · 5 km en 27:30",  en: "🏃 Run · 5 km in 27:30" },
  "ex.global":          { fr: "Score global",               en: "Overall score" },
  "ex.level":           { fr: "Niveau 3 🔥 Bon niveau",     en: "Level 3 🔥 Good level" },
  "ex.top":             { fr: "💚 Ton sport dominant : vélo", en: "💚 Your top sport: bike" },
  "ex.note":            { fr: "Exemple avec des valeurs inventées : ton score sera calculé avec tes vraies performances.", en: "Example with made-up values: your score will be calculated from your real performances." },
  "ex.cta":             { fr: "Calculer mon score →",       en: "Calculate my score →" },
  "landing.explore":    { fr: "🧭 Explore Trilo",           en: "🧭 Explore Trilo" },

  // Cartes navigation
  "card.analyser.title":  { fr: "Analyser",  en: "Analyze" },
  "card.analyser.desc":   { fr: "Calcule ton score sur 100 et reçois des conseils IA", en: "Calculate your score out of 100 and get AI tips" },
  "card.objectifs.title": { fr: "Objectifs", en: "Goals" },
  "card.objectifs.desc":  { fr: "Fixe un objectif et obtiens ton plan d'entraînement", en: "Set a goal and get your training plan" },
  "card.dashboard.title": { fr: "Dashboard", en: "Dashboard" },
  "card.dashboard.desc":  { fr: "Suis ta progression, tes stats et tes badges", en: "Track your progress, stats and badges" },
  "card.premium.title":   { fr: "Premium",   en: "Premium" },
  "card.premium.desc":    { fr: "Débloque le classement et les fonctions avancées", en: "Unlock the leaderboard and advanced features" },

  // Comment ça marche
  "how.title":   { fr: "📖 Comment ça marche ?", en: "📖 How does it work?" },
  "how.step1":   { fr: "Crée ton compte",        en: "Create your account" },
  "how.step1d":  { fr: "Inscris-toi en 30 secondes avec un email et un pseudo", en: "Sign up in 30 seconds with an email and a username" },
  "how.step2":   { fr: "Entre tes performances", en: "Enter your performances" },
  "how.step2d":  { fr: "Renseigne distance et temps pour natation, vélo et course", en: "Enter distance and time for swim, bike and run" },
  "how.step3":   { fr: "Analyse et progresse",   en: "Analyze and progress" },
  "how.step3d":  { fr: "Reçois ton score sur 100, des conseils IA et des badges", en: "Get your score out of 100, AI tips and badges" },
  "how.step4":   { fr: "Navigue avec le menu",   en: "Navigate with the menu" },
  "how.step4d":  { fr: "Utilise les onglets en haut pour accéder à toutes les fonctionnalités", en: "Use the top tabs to access all features" },

  // Connexion
  "login.title":     { fr: "Connexion Trilo",     en: "Trilo Login" },
  "login.email":     { fr: "Email",               en: "Email" },
  "login.password":  { fr: "Mot de passe",        en: "Password" },
  "login.signup":    { fr: "Créer un compte",     en: "Sign up" },
  "login.login":     { fr: "Connexion",           en: "Log in" },
  "login.forgot":    { fr: "Mot de passe oublié ?", en: "Forgot password?" },
  "login.logout":    { fr: "Se déconnecter",      en: "Log out" },
  "login.pseudo":    { fr: "Ton pseudo",          en: "Your username" },
  "login.age":       { fr: "Ton âge",             en: "Your age" },

  // Sports
  "sport.natation":  { fr: "NATATION", en: "SWIMMING" },
  "sport.velo":      { fr: "VÉLO",     en: "CYCLING" },
  "sport.course":    { fr: "COURSE",   en: "RUNNING" },
  "sport.distM":     { fr: "Distance en mètres",     en: "Distance in meters" },
  "sport.distKm":    { fr: "Distance en kilomètres", en: "Distance in kilometers" },
  "sport.temps":     { fr: "Temps",    en: "Time" },
  "sport.analyser":  { fr: "📊 Analyser mes performances", en: "📊 Analyze my performances" },
  "sport.reset":     { fr: "🗑 Réinitialiser", en: "🗑 Reset" },

  // Calculateur
  "calc.title":      { fr: "Calculateur d'allure", en: "Pace calculator" },
  "calc.subtitle":   { fr: "Calcule ton allure, ta vitesse et tes temps de passage — gratuit, sans compte", en: "Calculate your pace, speed and split times — free, no account" },
  "calc.distance":   { fr: "Distance (km)",        en: "Distance (km)" },
  "calc.temps":      { fr: "Temps (mm:ss ou hh:mm:ss)", en: "Time (mm:ss or hh:mm:ss)" },
  "calc.btn":        { fr: "🧮 Calculer mon allure", en: "🧮 Calculate my pace" },

  // Premium
  "premium.title":   { fr: "Trilo Premium", en: "Trilo Premium" },
  "premium.desc":    { fr: "Débloque tout le potentiel de Trilo et passe au niveau supérieur.", en: "Unlock Trilo's full potential and level up." },
  "premium.btn":     { fr: "🚀 Passer à Premium", en: "🚀 Go Premium" },

  // Page headers
  "header.analyser": { fr: "Analyser mes performances", en: "Analyze my performances" },
  "header.objectifs":{ fr: "Mes objectifs",   en: "My goals" },
  "header.dashboard":{ fr: "Mon dashboard",   en: "My dashboard" },
  "header.profil":   { fr: "Mon profil",      en: "My profile" },
  "header.premium":  { fr: "Trilo Premium",   en: "Trilo Premium" },

  // Page Analyser — complet
  "an.header.sub":   { fr: "Entre tes temps et distances pour obtenir ton score Trilo", en: "Enter your times and distances to get your Trilo score" },
  "an.age.info":     { fr: "L'âge permet de te comparer à ta catégorie", en: "Age lets you compare yourself to your category" },
  "an.format":       { fr: "Format conseillé : 4:30, 20:00 ou 1:15:00", en: "Recommended format: 4:30, 20:00 or 1:15:00" },
  "an.noscore":      { fr: "Aucun score", en: "No score yet" },
  "an.message":      { fr: "Entre tes performances puis clique sur analyser.", en: "Enter your performances then click analyze." },
  "an.coach.title":  { fr: "Coach IA Trilo", en: "Trilo AI Coach" },
  "an.coach.sub":    { fr: "Analyse intelligente de tes performances.", en: "Smart analysis of your performances." },
  "an.coach.empty":  { fr: "Fais une analyse pour recevoir ton coaching IA.", en: "Run an analysis to get your AI coaching." },
  "an.v2.title":     { fr: "Analyse Trilo V2", en: "Trilo Analysis V2" },
  "an.v2.sub":       { fr: "Tableau de bord complet de ta dernière séance.", en: "Complete dashboard of your last session." },
  "an.v2.score":     { fr: "🎯 Score Trilo global", en: "🎯 Global Trilo Score" },
  "an.v2.niveau":    { fr: "Niveau : en attente d'analyse", en: "Level: waiting for analysis" },
  "an.v2.fort":      { fr: "🟢 Point fort", en: "🟢 Strength" },
  "an.v2.faible":    { fr: "🟡 À améliorer", en: "🟡 To improve" },
  "an.v2.nonlance":  { fr: "Analyse non lancée", en: "Analysis not started" },
  "an.v2.conseil":   { fr: "🧠 Conseil IA", en: "🧠 AI Tip" },
  "an.v2.conseiltxt":{ fr: "Entre tes performances pour recevoir un conseil.", en: "Enter your performances to get a tip." },
  "an.v2.records":   { fr: "🏆 Records personnels", en: "🏆 Personal records" },
  "an.v2.bestsport": { fr: "Meilleur sport :", en: "Best sport:" },
  "an.v2.disttot":   { fr: "Distance totale :", en: "Total distance:" },
  "an.v2.bestscore": { fr: "Meilleur score :", en: "Best score:" },
  "an.v2.prog":      { fr: "📈 Progression", en: "📈 Progress" },
  "an.v2.progtxt":   { fr: "Progression :", en: "Progress:" },
  "an.ph.swimdist":  { fr: "Ex : 200", en: "Ex: 200" },
  "an.ph.swimtime":  { fr: "Ex : 4:30", en: "Ex: 4:30" },
  "an.ph.bikedist":  { fr: "Ex : 10", en: "Ex: 10" },
  "an.ph.time2":     { fr: "Ex : 20:00", en: "Ex: 20:00" },
  "an.ph.rundist":   { fr: "Ex : 5", en: "Ex: 5" },

  // Landing — Features
  "feat.free":         { fr: "GRATUIT", en: "FREE" },
  "feat.premium":      { fr: "PREMIUM", en: "PREMIUM" },
  "feat.analyse":      { fr: "Analyse des perfs", en: "Performance analysis" },
  "feat.analyse.d":    { fr: "Score détaillé sur 100 pour chaque discipline", en: "Detailed score out of 100 for each discipline" },
  "feat.streaks":      { fr: "Streaks", en: "Streaks" },
  "feat.streaks.d":    { fr: "Garde ta motivation chaque jour", en: "Keep your motivation every day" },
  "feat.gps":          { fr: "Parcours GPS", en: "GPS routes" },
  "feat.gps.d":        { fr: "Trouve des itinéraires près de chez toi", en: "Find routes near you" },
  "feat.coach":        { fr: "Coach IA", en: "AI Coach" },
  "feat.coach.d":      { fr: "Analyse intelligente et conseils personnalisés", en: "Smart analysis and personalized tips" },
  "feat.race":         { fr: "Mode Race", en: "Race Mode" },
  "feat.race.d":       { fr: "Compare-toi aux courses officielles", en: "Compare yourself to official races" },
  "feat.dash":         { fr: "Dashboard avancé", en: "Advanced dashboard" },
  "feat.dash.d":       { fr: "Stats complètes et graphique d'évolution", en: "Full stats and progress chart" },
  "feat.rank":         { fr: "Classement mondial", en: "World leaderboard" },
  "feat.rank.d":       { fr: "Compare-toi aux meilleurs triathlètes Trilo", en: "Compare yourself to the best Trilo triathletes" },

  // FAQ
  "faq.q1":   { fr: "Trilo est-il vraiment gratuit ?", en: "Is Trilo really free?" },
  "faq.a1":   { fr: "Oui ! Toutes les fonctionnalités principales sont gratuites : analyse des perfs, score sur 100, Coach IA basique, badges, streak, parcours GPS, calendrier d'entraînement, historique. Seules quelques fonctionnalités avancées nécessitent l'abonnement Premium.", en: "Yes! All main features are free: performance analysis, score out of 100, basic AI Coach, badges, streak, GPS routes, training calendar, history. Only a few advanced features require the Premium subscription." },
  "faq.q2":   { fr: "Comment fonctionne le score sur 100 ?", en: "How does the score out of 100 work?" },
  "faq.a2":   { fr: "Le score Trilo est calculé en comparant ta vitesse à des références : 45 m/min pour la natation, 22 km/h pour le vélo, 12 km/h pour la course. Plus tu es proche ou au-dessus, plus ton score est élevé. Au-dessus de 80, tu es Élite ! Tu peux aussi renseigner ton âge et ton sexe pour obtenir un score ajusté à ton profil (estimation) ; le classement garde le score principal.", en: "The Trilo score compares your speed to references: 45 m/min for swimming, 22 km/h for cycling, 12 km/h for running. The closer or higher you are, the higher your score. Above 80, you're Elite! You can also enter your age and sex to get a profile-adjusted score (estimate); the leaderboard keeps the main score." },
  "faq.q3":   { fr: "Mes données sont-elles en sécurité ?", en: "Is my data safe?" },
  "faq.a3":   { fr: "Oui. Tes données sont stockées chez Google Firebase (serveurs sécurisés conformes RGPD). Trilo ne vend jamais tes données. Tu peux demander leur suppression à tout moment.", en: "Yes. Your data is stored on Google Firebase (secure GDPR-compliant servers). Trilo never sells your data. You can request deletion at any time." },
  "faq.q4":   { fr: "Le coach IA est-il vraiment intelligent ?", en: "Is the AI coach really smart?" },
  "faq.a4":   { fr: "Le Coach IA analyse tes performances et te donne des conseils adaptés à ton niveau et à tes points forts/faibles. Le mode Premium offre une analyse encore plus détaillée.", en: "The AI Coach analyzes your performances and gives tips suited to your level and strengths/weaknesses. Premium offers even more detailed analysis." },
  "faq.q5":   { fr: "Puis-je utiliser Trilo sur mon téléphone ?", en: "Can I use Trilo on my phone?" },
  "faq.a5":   { fr: "Oui ! Trilo est une PWA, tu peux l'installer sur ton téléphone comme une vraie app. Va sur le site depuis ton mobile et clique sur 'Ajouter à l'écran d'accueil'.", en: "Yes! Trilo is a PWA, you can install it on your phone like a real app. Go to the site from your mobile and click 'Add to home screen'." },
  "faq.q6":   { fr: "Comment fonctionne le classement mondial ?", en: "How does the world leaderboard work?" },
  "faq.a6":   { fr: "Le classement mondial compare ton meilleur score à celui de tous les autres utilisateurs. Avec Premium, tu peux te comparer à ta catégorie d'âge.", en: "The world leaderboard compares your best score to all other users. With Premium, you can compare yourself to your age category." },
  "faq.q7":   { fr: "Quelle est la différence entre les programmes d'entraînement ?", en: "What's the difference between training programs?" },
  "faq.a7":   { fr: "Trilo propose 7 programmes : Triathlon XS/S/M, Half Ironman, Ironman, Marathon et Semi. Chacun a son planning hebdomadaire avec natation, vélo, course et repos adaptés.", en: "Trilo offers 7 programs: Triathlon XS/S/M, Half Ironman, Ironman, Marathon and Half-Marathon. Each has its weekly schedule with adapted swim, bike, run and rest days." },
  "faq.q8":   { fr: "Qui a créé Trilo ?", en: "Who created Trilo?" },
  "faq.a8":   { fr: "Trilo a été créé par Eliott Metais, 13 ans, passionné de triathlon, pour aider les triathlètes de tous niveaux à progresser. L'objectif : démocratiser l'analyse de performance sportive et la rendre accessible à tous.", en: "Trilo was created by Eliott Metais, 13 years old, a triathlon enthusiast, to help triathletes of all levels progress. The goal: make sports performance analysis accessible to everyone." },
  "faq.a8.more": { fr: "En savoir plus sur Trilo →", en: "Learn more about Trilo →" },
  "faq.title":{ fr: "❓ Questions fréquentes", en: "❓ Frequently asked questions" },

  // Calculateur — complet
  "calc.placeholder":{ fr: "Entre ta distance et ton temps, puis clique sur Calculer.", en: "Enter your distance and time, then click Calculate." },
  "calc.info.title": { fr: "Comment calculer son allure de course ?", en: "How to calculate your running pace?" },
  "calc.info.p1":    { fr: "L'allure de course se mesure en minutes par kilomètre (min/km). Pour la calculer, on divise le temps total par la distance parcourue. Par exemple, si tu cours 10 km en 50 minutes, ton allure est de 5:00 min/km.", en: "Running pace is measured in minutes per kilometer (min/km). To calculate it, divide the total time by the distance covered. For example, if you run 10 km in 50 minutes, your pace is 5:00 min/km." },
  "calc.info.p2":    { fr: "La vitesse, elle, s'exprime en kilomètres par heure (km/h). Une allure de 5:00 min/km correspond à une vitesse de 12 km/h. Ce calculateur fait les deux conversions automatiquement et te montre tes temps de passage sur les distances classiques : 1 km, 5 km, 10 km, semi-marathon et marathon.", en: "Speed is expressed in kilometers per hour (km/h). A pace of 5:00 min/km equals a speed of 12 km/h. This calculator does both conversions automatically and shows your split times over classic distances: 1 km, 5 km, 10 km, half-marathon and marathon." },
  "calc.info.p3":    { fr: "Que tu prépares ta première course ou que tu vises un record personnel, connaître ton allure cible est essentiel pour bien gérer ton effort le jour J.", en: "Whether you're preparing for your first race or aiming for a personal record, knowing your target pace is essential to manage your effort on race day." },

  // Page « Prépare ta course »
  "course.title":    { fr: "Prépare ta course", en: "Get ready for race day" },
  "course.subtitle": { fr: "Transitions, matériel, météo, nutrition : la « 4e discipline » du triathlon — gratuit, sans compte", en: "Transitions, gear, weather, nutrition: triathlon's \"fourth discipline\" — free, no account needed" },
  "course.info.title":{ fr: "Pourquoi préparer ses transitions ?", en: "Why prepare your transitions?" },
  "course.info.p1":  { fr: "En triathlon, le chronomètre tourne aussi dans le parc à vélos. T1 est la transition entre la natation et le vélo, T2 celle entre le vélo et la course à pied. Un sac bien préparé et quelques réflexes simples évitent de perdre du temps, et surtout de stresser le matin de la course.", en: "In triathlon the clock keeps running in the bike park too. T1 is the swim-to-bike transition, T2 the bike-to-run one. A well-packed bag and a few simple habits save time and, above all, stress on race morning." },
  "course.info.p2":  { fr: "La checklist de cette page s'adapte à ta distance (du XS à l'Ironman), à la température prévue, à la pluie et à la température de l'eau. La nutrition, elle, se calcule à partir de la durée que tu vises sur le vélo et en course à pied.", en: "The checklist on this page adapts to your distance (from XS to Ironman), the expected temperature, rain and water temperature. Nutrition is calculated from the time you expect on the bike and on the run." },
  "course.faq.q1":   { fr: "Que veulent dire T1 et T2 en triathlon ?", en: "What do T1 and T2 mean in triathlon?" },
  "course.faq.a1":   { fr: "T1 est la transition entre la natation et le vélo, T2 la transition entre le vélo et la course à pied. Elles se déroulent dans le parc à vélos et comptent dans ton temps total.", en: "T1 is the transition between the swim and the bike, T2 the transition between the bike and the run. They take place in the bike park and count towards your total time." },
  "course.faq.q2":   { fr: "Combien de glucides par heure faut-il en triathlon ?", en: "How many carbs per hour do you need in triathlon?" },
  "course.faq.a2":   { fr: "Pour un adulte entraîné, les repères habituels vont d'environ 30 à 60 g de glucides par heure sur un effort de 1 h à 2 h 30, et jusqu'à 60 à 90 g par heure sur les très longues distances à vélo. Ce sont des repères généraux : teste toujours ta nutrition à l'entraînement et demande conseil à un médecin ou à un professionnel si tu as un doute.", en: "For a trained adult, the usual guidelines are around 30 to 60 g of carbs per hour for efforts of 1 h to 2 h 30, and up to 60 to 90 g per hour on very long bike rides. These are general guidelines: always test your nutrition in training and ask a doctor or a professional if you have any doubt." },
  "course.faq.q3":   { fr: "La combinaison néoprène est-elle obligatoire ?", en: "Is a wetsuit compulsory?" },
  "course.faq.a3":   { fr: "Non. Son usage dépend de la température de l'eau et du règlement de la course : vérifie toujours celui de ton épreuve.", en: "No. Whether it is allowed depends on the water temperature and the race rules: always check your event's rules." },
  "obj.course.title":{ fr: "Prépare ta course", en: "Get ready for race day" },
  "obj.course.sub":  { fr: "Checklist T1/T2 selon la météo et calcul de nutrition — gratuit", en: "T1/T2 checklist based on the weather and nutrition calculator — free" },
  "footer.course":   { fr: "Préparer sa course", en: "Race preparation" },
  "calc.ph.dist":    { fr: "Ex : 10", en: "Ex: 10" },
  "calc.ph.temps":   { fr: "Ex : 50:00", en: "Ex: 50:00" },

  // Objectifs — complet
  "obj.header.sub":  { fr: "Définis ton objectif et reçois un plan d'entraînement personnalisé", en: "Set your goal and get a personalized training plan" },
  "obj.card.title":  { fr: "Mon objectif & plan d'entraînement", en: "My goal & training plan" },
  "obj.card.sub":    { fr: "Définis ton objectif et reçois un calendrier personnalisé.", en: "Set your goal and get a personalized calendar." },

  // Dashboard — complet
  "dash.header.sub": { fr: "Suis ta progression, tes stats et tes badges", en: "Track your progress, stats and badges" },
  "dash.best":       { fr: "🏅 Meilleur score", en: "🏅 Best score" },
  "dash.avg":        { fr: "📈 Score moyen", en: "📈 Average score" },
  "dash.sessions":   { fr: "🔥 Séances", en: "🔥 Sessions" },
  "dash.sport":      { fr: "💪 Sport dominant", en: "💪 Top sport" },
  "dash.dist.title": { fr: "Distance totale parcourue", en: "Total distance covered" },
  "dash.dist.sub":   { fr: "Tous tes kilomètres depuis le début sur Trilo.", en: "All your kilometers since the start on Trilo." },
  "dash.streak.title":{ fr: "Streak d'entraînement", en: "Training streak" },
  "dash.streak.sub": { fr: "Entraîne-toi chaque jour pour garder ta flamme !", en: "Train every day to keep your flame alive!" },
  "dash.hist.title": { fr: "Historique des séances", en: "Session history" },
  "dash.hist.sub":   { fr: "Toutes tes performances enregistrées.", en: "All your recorded performances." },
  "dash.hist.clear": { fr: "🗑 Vider l'historique", en: "🗑 Clear history" },
  "dash.gps.title":  { fr: "Parcours GPS", en: "GPS routes" },
  "dash.gps.sub":    { fr: "Trouve un parcours running ou vélo près de chez toi.", en: "Find a running or cycling route near you." },
  "dash.gps.pos":    { fr: "📍 Ma position", en: "📍 My location" },
  "dash.gps.search": { fr: "🔍 Rechercher", en: "🔍 Search" },
  "dash.badges.title":{ fr: "Badges Trilo", en: "Trilo Badges" },
  "dash.badges.sub": { fr: "Débloque des badges selon tes performances.", en: "Unlock badges based on your performances." },

  // Profil — complet
  "prof.header.sub": { fr: "Tes meilleurs temps, tes stats et tes badges", en: "Your best times, stats and badges" },
  "prof.amis.title": { fr: "Mes amis", en: "My friends" },
  "prof.amis.sub":   { fr: "Ajoute tes amis et défie-les dans un classement privé !", en: "Add your friends and challenge them in a private leaderboard!" },

  // Premium — complet
  "prem.header.sub": { fr: "Passe au niveau supérieur et débloque tout le potentiel de Trilo", en: "Level up and unlock Trilo's full potential" },
  "prem.desc":       { fr: "Débloque tout le potentiel de Trilo et passe au niveau supérieur.", en: "Unlock Trilo's full potential and level up." },
  "prem.f1":         { fr: "Mode Race", en: "Race Mode" },
  "prem.f1d":        { fr: "Compare-toi aux temps des courses officielles", en: "Compare yourself to official race times" },
  "prem.f2":         { fr: "Coach IA avancé", en: "Advanced AI Coach" },
  "prem.f2d":        { fr: "Analyse détaillée et recommandations personnalisées", en: "Detailed analysis and personalized recommendations" },
  "prem.f3":         { fr: "Dashboard complet", en: "Full dashboard" },
  "prem.f3d":        { fr: "Toutes tes stats avec graphiques par sport", en: "All your stats with charts by sport" },
  "prem.f4":         { fr: "Classement mondial", en: "World leaderboard" },
  "prem.f4d":        { fr: "Compare-toi à tous les utilisateurs Trilo", en: "Compare yourself to all Trilo users" },
  "prem.f5":         { fr: "Comparaison par catégorie", en: "Category comparison" },
  "prem.f5d":        { fr: "Mesure-toi à ta tranche d'âge (Junior, Senior, Master...)", en: "Measure up against your age group (Junior, Senior, Master...)" },
  "prem.f6":         { fr: "Détails des séances", en: "Session details" },
  "prem.f6d":        { fr: "Programme jour par jour : séries, allures, récupération", en: "Day-by-day program: sets, paces, recovery" },
  "prem.btn":        { fr: "🚀 Passer à Premium", en: "🚀 Go Premium" },
  "prem.permonth":   { fr: "/mois", en: "/month" },
  "prem.f7":         { fr: "Prédicteur de temps", en: "Time predictor" },
  "prem.f7d":        { fr: "Estime tes temps sur 5km, 10km, semi et marathon", en: "Estimate your times on 5km, 10km, half and marathon" },
  "prem.f8":         { fr: "Export PDF", en: "PDF export" },
  "prem.f8d":        { fr: "Génère un beau rapport de tes performances à partager", en: "Generate a nice report of your performances to share" },
  "prem.f9":        { fr: "Plan qui s'adapte", en: "Adaptive plan" },
  "prem.f9d":        { fr: "Bouton « J'ai un imprévu » : ton calendrier se réorganise simplement quand la vie change tes plans", en: "\"Something came up\" button: your calendar simply reshuffles when life changes your plans" },
  "prem.offre.badge":{ fr: "🎁 OFFRE DE LANCEMENT", en: "🎁 LAUNCH OFFER" },
  "prem.offre.txt":  { fr: "Premium GRATUIT À VIE pour les 5 premières personnes qui créent un compte ! Sois rapide, les places sont limitées.", en: "FREE Premium FOR LIFE for the first 5 people who create an account! Be quick, spots are limited." },
  "offre.banniere":     { fr: "Premium GRATUIT À VIE pour les 5 premiers inscrits ! Places limitées.", en: "FREE Premium FOR LIFE for the first 5 sign-ups! Limited spots." },
  "offre.banniere.btn": { fr: "J'en profite →", en: "Get it →" },
  "prem.price":      { fr: "Bientôt disponible · Sans engagement · Annulable à tout moment", en: "Coming soon · No commitment · Cancel anytime" },

  // Footer
  "footer.soon":     { fr: "Bientôt", en: "Coming soon" },
  "footer.soon.txt": { fr: "Nos réseaux sociaux arrivent bientôt ! Reste connecté pour suivre l'aventure Trilo.", en: "Our social media is coming soon! Stay tuned to follow the Trilo adventure." },

  // Carte de progression
  "prog.title":      { fr: "Ma progression annuelle", en: "My yearly progress" },
  "prog.sub":        { fr: "Chaque carré représente un jour. Plus tu t'entraînes, plus c'est vert !", en: "Each square is a day. The more you train, the greener it gets!" },

  // Export PDF
  "dash.export.title": { fr: "Exporter mes performances", en: "Export my performances" },
  "dash.export.sub":   { fr: "Génère un beau rapport PDF de tes statistiques Trilo.", en: "Generate a nice PDF report of your Trilo stats." }
};

function getLangue() {
  return localStorage.getItem("triloLangue") || "fr";
}

function setLangue(langue) {
  localStorage.setItem("triloLangue", langue);
  appliquerLangue();
}

function appliquerLangue() {
  const langue = getLangue();

  // Traduire tous les éléments avec data-i18n
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const cle = el.getAttribute("data-i18n");
    if (TRADUCTIONS[cle]) {
      el.textContent = TRADUCTIONS[cle][langue];
    }
  });

  // Traduire les placeholders avec data-i18n-ph
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    const cle = el.getAttribute("data-i18n-ph");
    if (TRADUCTIONS[cle]) {
      el.placeholder = TRADUCTIONS[cle][langue];
    }
  });

  // Mettre à jour le bouton de langue
  const btn = document.getElementById("langueBtn");
  if (btn) btn.textContent = langue === "fr" ? "EN" : "FR";

  // Mettre à jour l'attribut lang du HTML
  document.documentElement.lang = langue;

  // Régénérer le contenu JS qui dépend de la langue
  if (typeof window.rafraichirObjectif === "function") window.rafraichirObjectif();
  if (typeof window.rafraichirProfil === "function") window.rafraichirProfil();
  if (typeof window.rafraichirForme === "function") window.rafraichirForme();
  if (typeof window.rafraichirCourse === "function") window.rafraichirCourse();
  if (window.TriloCloud && typeof window.TriloCloud.afficher === "function") window.TriloCloud.afficher();
  if (typeof window.rafraichirAmis === "function") window.rafraichirAmis();
  if (typeof window.rafraichirProgression === "function") window.rafraichirProgression();
  if (typeof window.rafraichirExport === "function") window.rafraichirExport();
}

// Appliquer la langue immédiatement et brancher le bouton
function initLangue() {
  appliquerLangue();
  const btn = document.getElementById("langueBtn");
  if (btn && !btn._triloBound) {
    btn._triloBound = true;
    btn.addEventListener("click", () => {
      const nouvelle = getLangue() === "fr" ? "en" : "fr";
      setLangue(nouvelle);
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initLangue);
} else {
  initLangue();
}

window.appliquerLangue = appliquerLangue;
