// App Android (Capacitor) : fonctions natives qui remplacent celles du navigateur.
// Sur le site (navigateur), isNative est faux et rien ici n'est utilisé : le site reste sans dépendance.
// Dans l'app, capacitor.js (ajouté par scripts/native-www.mjs) fournit window.Capacitor et registerPlugin.

const W = typeof window !== 'undefined' ? window : {};
const C = W.Capacitor;
export const isNative = !!(C && typeof C.isNativePlatform === 'function' && C.isNativePlatform());

/** Adresse publique du site : les pages ouvertes depuis l'app (confidentialité…) y sont lues à jour. */
export const PUBLIC_ORIGIN = 'https://helmet-legend.github.io/Kronos/';

/** Fiche de l'app sur Google Play (pour la noter). */
export const PLAY_URL = 'https://play.google.com/store/apps/details?id=io.github.helmet_legend.kronos';

const reg = (W.capacitorExports && W.capacitorExports.registerPlugin) || (C && C.registerPlugin);
const plugins = {};
/** Module natif par son nom (KeepAwake, Browser, Filesystem, Share, App), ou null sur le site. */
function plugin(name) {
  if (!isNative || !reg) return null;
  return plugins[name] || (plugins[name] = reg(name));
}

/** Écran toujours allumé (remplace navigator.wakeLock, absent de la vue web Android). */
export async function keepAwake(on) {
  const k = plugin('KeepAwake');
  if (!k) return false;
  try { await (on ? k.keepAwake() : k.allowSleep()); return true; } catch (e) { return false; }
}

/** Ouvre une page web dans un onglet Chrome intégré (sinon elle remplacerait l'app). */
export async function openExternal(url) {
  const b = plugin('Browser');
  if (b) { await b.open({ url, toolbarColor: '#05080F' }); return; }
  W.open(url, '_blank', 'noopener');
}

/**
 * Ouvre la fiche Google Play pour noter l'app. Dans l'app, la navigation vers une autre adresse est confiée
 * à Android (Capacitor lance un ACTION_VIEW) : l'app Play Store prend la main, sinon le navigateur.
 */
export function openPlayStore() {
  if (isNative) location.href = PLAY_URL;
  else W.open(PLAY_URL, '_blank', 'noopener');
}

/** Met l'app en arrière-plan (comme le bouton Accueil) ; elle garde son état. */
export function minimizeApp() {
  const app = plugin('App');
  if (app) app.minimizeApp();
}

/** Enregistre un fichier texte : feuille de partage Android (Fichiers, Drive, e-mail…). */
export async function saveTextFile(name, text) {
  const fs = plugin('Filesystem'), share = plugin('Share');
  if (!fs || !share) throw new Error('Enregistrement indisponible');
  const { uri } = await fs.writeFile({ path: name, data: text, directory: 'CACHE', encoding: 'utf8' });
  await share.share({ title: name, files: [uri], dialogTitle: 'Enregistrer la sauvegarde' });
}

/**
 * Comportements propres à l'app Android, installés une fois au démarrage :
 * - liens vers une autre page (site externe, page de confidentialité) ouverts dans un onglet Chrome intégré ;
 * - bouton retour : confié à onBack (fermer un panneau, revenir à Tir, demander un second appui avant de quitter).
 */
export function installNative(onBack) {
  if (!isNative) return;
  document.addEventListener('click', (e) => {
    const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.hasAttribute('download')) return;
    let u;
    try { u = new URL(a.getAttribute('href'), location.href); } catch (err) { return; }
    if (!/^https?:$/.test(u.protocol)) return;
    const local = u.host === location.host;
    if (local && a.target !== '_blank') return;
    e.preventDefault();
    openExternal(local ? PUBLIC_ORIGIN + u.pathname.replace(/^\//, '') : u.href);
  }, true);
  const app = plugin('App');
  if (app) app.addListener('backButton', () => onBack());
}
