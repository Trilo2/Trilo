/* =========================
   SAUVEGARDE DU PLAN DANS LE COMPTE — TRILO (logique)
   Garde le plan d'entraînement (et le suivi des séances) identique sur tous
   les appareils de l'utilisateur connecté.

   Règles :
   - le plus récent gagne (champ majLe = date de dernière modification) ;
   - un plan qui appartient à un AUTRE compte (appareil partagé) n'est jamais
     envoyé dans le compte courant ;
   - si la sauvegarde en ligne ne marche pas, le plan reste sur l'appareil
     et on le dit honnêtement (état "local").

   Ce fichier ne connaît pas Firebase : il reçoit deux fonctions (lire / écrire)
   → il est testable sans réseau. cloud.js le branche sur Firestore.
========================= */
(function (racine) {
  "use strict";

  const CLE_PLAN = "triloObjectif";
  const CLE_PROPRIO = "triloObjectifUid";          // à quel compte appartient le plan local
  const CLE_SUPPR = "triloObjectifSupprimeLe";     // date de suppression locale (pour propager)
  const CLE_SAUVEGARDE = "triloObjectifSauvegarde"; // ancien plan local remplacé par celui du compte

  function creer(opt) {
    const stockage = opt.stockage;
    const maintenant = opt.maintenant || (() => Date.now());
    const delai = opt.delai === undefined ? 800 : opt.delai;
    let uid = null;
    let synchronise = false;
    let minuteur = null;
    let enCours = Promise.resolve();
    const api = { etat: "inconnu" }; // inconnu | ok | local | hors-ligne

    function lireLocal() {
      try { return JSON.parse(stockage.getItem(CLE_PLAN)); } catch (e) { return null; }
    }
    function nombre(cle) {
      const n = Number(stockage.getItem(cle));
      return Number.isFinite(n) ? n : 0;
    }
    function definirEtat(e) {
      api.etat = e;
      if (opt.surEtat) opt.surEtat(e);
    }
    function classerErreur(e) {
      const code = String((e && e.code) || e || "");
      return /permission|denied|unauthenticated/i.test(code) ? "local" : "hors-ligne";
    }

    async function envoyerLocal() {
      const local = lireLocal();
      if (local) {
        if (!local.majLe) { local.majLe = maintenant(); stockage.setItem(CLE_PLAN, JSON.stringify(local)); }
        await opt.ecrireDistant({ donnees: JSON.stringify(local), majLe: local.majLe });
      } else {
        const t = nombre(CLE_SUPPR) || maintenant();
        await opt.ecrireDistant({ donnees: null, majLe: t });
      }
    }

    async function _synchroniser(nouvelUid) {
      uid = nouvelUid;
      if (!uid) return;
      try {
        const distant = await opt.lireDistant();
        let local = lireLocal();
        const proprio = stockage.getItem(CLE_PROPRIO);

        // Plan (ou suppression) d'un autre compte sur le même appareil : on ne le copie
        // jamais dans ce compte
        if (proprio && proprio !== uid) {
          stockage.removeItem(CLE_PLAN);
          stockage.removeItem(CLE_SUPPR);
          local = null;
        }
        // Ancien plan sans propriétaire : il appartient à la personne qui se connecte
        if (local && !proprio) stockage.setItem(CLE_PROPRIO, uid);
        if (!local) stockage.setItem(CLE_PROPRIO, uid);

        const majLocale = Math.max(local ? (local.majLe || 0) : 0, nombre(CLE_SUPPR));
        let changement = false;

        if (!distant) {
          if (local || nombre(CLE_SUPPR)) await envoyerLocal();
        } else if ((distant.majLe || 0) > majLocale) {
          if (distant.donnees) {
            if (local) stockage.setItem(CLE_SAUVEGARDE, JSON.stringify(local));
            stockage.setItem(CLE_PLAN, distant.donnees);
            stockage.removeItem(CLE_SUPPR);
          } else {
            stockage.removeItem(CLE_PLAN);
            stockage.setItem(CLE_SUPPR, String(distant.majLe));
          }
          changement = true;
        } else if ((distant.majLe || 0) < majLocale) {
          await envoyerLocal();
        }

        synchronise = true;
        definirEtat("ok");
        if (changement && opt.surChangement) opt.surChangement();
      } catch (e) {
        definirEtat(classerErreur(e));
      }
    }

    api.synchroniser = function (nouvelUid) {
      if (synchronise && nouvelUid === uid) return enCours;
      enCours = enCours.then(() => _synchroniser(nouvelUid));
      return enCours;
    };

    // À appeler après chaque modification du plan (déjà enregistré en local)
    api.pousserPlusTard = function () {
      if (!uid || !synchronise) return; // la prochaine synchronisation comparera les dates
      clearTimeout(minuteur);
      minuteur = setTimeout(() => {
        enCours = enCours.then(async () => {
          try { await envoyerLocal(); definirEtat("ok"); }
          catch (e) { definirEtat(classerErreur(e)); }
        });
      }, delai);
    };

    // À appeler quand l'utilisateur supprime son plan (on propage la suppression)
    api.supprimer = function () {
      stockage.setItem(CLE_SUPPR, String(maintenant()));
      if (!uid || !synchronise) return Promise.resolve();
      clearTimeout(minuteur);
      enCours = enCours.then(async () => {
        try { await envoyerLocal(); definirEtat("ok"); }
        catch (e) { definirEtat(classerErreur(e)); }
      });
      return enCours;
    };

    // Attendre que tout soit parti (utile pour les tests)
    api.terminer = function () { return enCours; };
    return api;
  }

  const exporte = { creer, CLE_PLAN, CLE_PROPRIO, CLE_SUPPR, CLE_SAUVEGARDE };
  if (typeof module !== "undefined" && module.exports) module.exports = exporte;
  if (racine) racine.TriloCloudCore = exporte;
})(typeof window !== "undefined" ? window : null);
