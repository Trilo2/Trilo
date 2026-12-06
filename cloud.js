/* =========================
   SAUVEGARDE DU PLAN DANS LE COMPTE — TRILO (branchement Firebase)
   Le plan est enregistré dans la collection privée "plans" (un document par
   utilisateur, lisible et modifiable seulement par lui : voir regles-firebase.txt).
   La logique est dans cloud-core.js.
========================= */
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

function lang() { try { return localStorage.getItem("triloLangue") || "fr"; } catch (e) { return "fr"; } }
function L(fr, en) { return lang() === "en" ? en : fr; }

let uidCourant = null;
let dernierEtat = "inconnu";

function afficher() {
  const el = document.getElementById("cloudEtat");
  if (!el) return;
  let aPlan = false;
  try { aPlan = !!localStorage.getItem("triloObjectif"); } catch (e) { /* ignore */ }
  if (!aPlan || dernierEtat === "inconnu") { el.hidden = true; return; }
  const textes = {
    ok: L("☁️ Ton plan est sauvegardé dans ton compte : tu le retrouves sur tous tes appareils.",
          "☁️ Your plan is saved in your account: you'll find it on all your devices."),
    local: L("💾 Ton plan est enregistré sur cet appareil. La sauvegarde dans ton compte n'est pas encore disponible.",
             "💾 Your plan is saved on this device. Saving it in your account isn't available yet."),
    "hors-ligne": L("📴 Pas de connexion : ton plan est enregistré sur cet appareil et sera sauvegardé dans ton compte dès que possible.",
                    "📴 No connection: your plan is saved on this device and will be saved in your account as soon as possible.")
  };
  el.textContent = textes[dernierEtat] || "";
  el.className = "cloud-etat cloud-" + dernierEtat;
  el.hidden = !textes[dernierEtat];
}

function rafraichirPages() {
  if (typeof window.rafraichirObjectif === "function") window.rafraichirObjectif();
  if (typeof window.rafraichirForme === "function") window.rafraichirForme();
}

const coeur = window.TriloCloudCore.creer({
  stockage: localStorage,
  lireDistant: async () => {
    const snap = await getDoc(doc(window._triloDb, "plans", uidCourant));
    return snap.exists() ? snap.data() : null;
  },
  ecrireDistant: async ({ donnees, majLe }) => {
    await setDoc(doc(window._triloDb, "plans", uidCourant), { uid: uidCourant, donnees, majLe, v: 1 });
  },
  surChangement: rafraichirPages,
  surEtat: (e) => {
    dernierEtat = e;
    if (e === "local") console.warn("Trilo : la sauvegarde du plan dans le compte est refusée (règles Firestore à mettre à jour, voir regles-firebase.txt).");
    afficher();
  }
});

window.TriloCloud = {
  synchroniser: (uid) => { uidCourant = uid; return coeur.synchroniser(uid); },
  pousserPlusTard: () => coeur.pousserPlusTard(),
  supprimer: () => coeur.supprimer(),
  afficher,
  get etat() { return coeur.etat; }
};

// script.js expose l'authentification : on attend qu'elle soit prête (10 s maximum)
let essais = 0;
const attente = setInterval(() => {
  essais++;
  if (window._triloAuth) {
    clearInterval(attente);
    onAuthStateChanged(window._triloAuth, (user) => {
      if (user) window.TriloCloud.synchroniser(user.uid);
      else { uidCourant = null; dernierEtat = "inconnu"; afficher(); }
    });
  } else if (essais > 100) {
    clearInterval(attente);
  }
}, 100);
