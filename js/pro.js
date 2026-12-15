// Kronos Pro : achat unique par la facturation Google Play (app Android), sans serveur.
// - App Android : cordova-plugin-purchase (objet global CdvPurchase injecté par Capacitor), comme Compagnon Leonida.
// - Site web : pas d'achat possible (mêmes plafonds que l'app gratuite, lien vers Google Play).
// Google Play fait foi : l'achat est revérifié au lancement, puis gardé sur l'appareil pour le stand sans réseau.
// L'état Pro n'est pas dans l'état de l'app : il ne part pas dans les sauvegardes et ne revient pas par un import.
import { isNative } from './native.js';

/** Identifiant du produit dans la Play Console (Monétiser › Produits ponctuels), achat unique. */
export const PRO_ID = 'kronos_pro';
const KEY = 'kronos.pro';

/**
 * Empreinte SHA-256 du code d'accès pour les examinateurs de Google (qui ne peuvent pas acheter).
 * Le code n'est pas dans le dépôt : il est donné seulement dans Play Console › Contenu de l'application › Accès à l'application.
 * Pour le changer : printf '%s' 'KRO-XXXX-XXXX' | sha256sum
 */
const REVIEW_SHA256 = 'fdd9d8e6b3a253426d6b2652cdd665e6cbead5b678fc461cffee95d87a67e662';

/** owned : acheté (Google Play) ; review : code d'examen ; available : facturation présente (null = pas encore vérifié). */
export const pro = { owned: false, review: false, checkedAt: null, price: null, available: null, busy: false };

try { Object.assign(pro, JSON.parse(localStorage.getItem(KEY) || '{}'), { available: null, busy: false }); } catch (e) { /* stockage indisponible */ }
function keep() {
  try { localStorage.setItem(KEY, JSON.stringify({ owned: pro.owned, review: pro.review, checkedAt: pro.checkedAt, price: pro.price })); } catch (e) { /* ignoré */ }
}

export const isPro = () => pro.owned || pro.review;

let store = null;
function nativeStore() {
  store = store || (async () => {
    // Le module est prêt peu après le démarrage de Capacitor : on l'attend au plus 5 s.
    for (let i = 0; i < 50 && !window.CdvPurchase; i++) await new Promise((r) => setTimeout(r, 100));
    const cdv = window.CdvPurchase;
    if (!cdv) return null;
    const st = cdv.store;
    st.verbosity = cdv.LogLevel.WARNING;
    st.register([{ id: PRO_ID, type: cdv.ProductType.NON_CONSUMABLE, platform: cdv.Platform.GOOGLE_PLAY }]);
    // Pas de serveur de validation : finish() confirme l'achat auprès de Google Play (sinon remboursé sous 3 jours).
    st.when().approved((t) => { t.finish(); });
    await st.initialize([cdv.Platform.GOOGLE_PLAY]);
    return { cdv, st };
  })().catch(() => null);
  return store;
}

/** Interroge Google Play (achat, prix). Hors ligne ou sans facturation : garde le dernier état connu. */
export async function refresh() {
  if (!isNative) { pro.available = false; return; }
  try {
    const s = await nativeStore();
    if (!s) { pro.available = false; return; }
    await s.st.update().catch(() => {});
    const p = s.st.get(PRO_ID, s.cdv.Platform.GOOGLE_PLAY);
    pro.available = true;
    if (p && p.pricing && p.pricing.price) pro.price = p.pricing.price;
    // Produit lu : l'état d'achat est fiable (un remboursement retire Pro). Sinon (hors ligne), on garde l'état connu.
    if (p) { pro.owned = s.st.owned(PRO_ID); pro.checkedAt = new Date().toISOString(); }
    keep();
  } catch (e) { /* hors ligne : dernier état connu */ }
}

/** Ouvre le paiement Google Play. Renvoie 'purchased' | 'canceled' | 'pending' | 'unavailable' | 'error'. */
export async function buy() {
  const s = isNative ? await nativeStore() : null;
  if (!s) return 'unavailable';
  pro.busy = true;
  try {
    const offer = s.st.get(PRO_ID, s.cdv.Platform.GOOGLE_PLAY);
    const o = offer && offer.getOffer();
    if (!o) return 'error';
    const err = await o.order();
    if (err) return err.code === s.cdv.ErrorCode.PAYMENT_CANCELLED ? 'canceled' : 'error';
    // L'achat est approuvé puis confirmé en arrière-plan : on attend qu'il apparaisse comme possédé.
    for (let i = 0; i < 30; i++) {
      if (s.st.owned(PRO_ID)) { pro.owned = true; pro.checkedAt = new Date().toISOString(); keep(); return 'purchased'; }
      await new Promise((r) => setTimeout(r, 500));
    }
    return 'pending';
  } catch (e) { return 'error'; } finally { pro.busy = false; }
}

/** Restaure un achat fait sur ce compte Google (nouveau téléphone, réinstallation). Renvoie vrai si Pro est actif. */
export async function restore() {
  const s = isNative ? await nativeStore() : null;
  if (!s) return false;
  try { await s.st.restorePurchases(); } catch (e) { /* ignoré */ }
  await refresh();
  return pro.owned;
}

/** Code d'accès d'examen : ouvre Pro sur cet appareil s'il est juste. */
export async function redeem(code) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(code).trim().toUpperCase()));
    const hex = [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
    if (hex !== REVIEW_SHA256) return false;
    pro.review = true; keep();
    return true;
  } catch (e) { return false; }
}
