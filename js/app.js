// Kronos — application. État unique, rendu complet à chaque changement (l'app est petite).
import * as native from './native.js';
import { h, icon } from './ui/dom.js';
import * as store from './data/store.js';
import * as M from './data/model.js';
import { solve } from './engine/solver.js';
import { stationFromQnh } from './engine/atmo.js';
import { cranAnglesCached, cranTable } from './engine/tangent.js';
import { renderTir } from './ui/tir.js';
import { renderTable } from './ui/table.js';
import { renderArmes } from './ui/armes.js';
import { renderReglages } from './ui/reglages.js';
import { renderTar } from './ui/tar.js';
import { profileSheet, meteoSheet, shotsSheet, confirmSheet } from './ui/sheets.js';
import { onboardingOverlay, helpSheet } from './ui/aide.js';
import * as pro from './pro.js';

const VERSION = '0.18.1';

export const app = {
  state: M.defaultState(),
  view: 'tir',        // tir | tar | table | armes | reglages
  match: null,        // épreuve TAR en cours (non enregistrée) : { eventId, start, pausedAt, paused, lastPhase }
  tarShots: [],       // impacts touchés sur l'écran TAR (mm, origine au centre de la cible)
  tarSel: null,       // impact sélectionné sur l'écran TAR
  armeId: null,       // fiche d'arme ouverte dans l'onglet Armes
  sheet: null,        // { key, build: () => Element }
  sheetEl: null,
  toast: '',
  wake: null,
  persisted: null,   // résultat de navigator.storage.persist()
  updateReady: false, // une nouvelle version a pris la main : bandeau « Mettre à jour »
  updateLater: false,
  version: VERSION
};

let saveTimer = null, toastTimer = null;

/** Applique une transformation d'état, sauvegarde (différée) et redessine. */
export function set(fn) {
  const prev = app.state;
  let next = fn(prev);
  // Rappel de sauvegarde : on compte les modifications des armes, munitions, compteurs et séances.
  if (next.guns !== prev.guns) next = { ...next, settings: { ...next.settings, changesSinceBackup: (next.settings.changesSinceBackup || 0) + 1 } };
  app.state = next;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { saveTimer = null; store.save(app.state); }, 250);
  render();
}

/** Retour haptique bref (Android ; sans effet sur iPhone en application web). */
export function buzz() {
  try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) { /* ignoré */ }
}

/** Enregistre tout de suite une sauvegarde en attente (application masquée ou fermée). */
function flushSave() {
  if (!saveTimer) return;
  clearTimeout(saveTimer); saveTimer = null;
  store.save(app.state);
}

export function ui(o) { Object.assign(app, o); render(); }

export function toast(msg) {
  clearTimeout(toastTimer);
  app.toast = msg; render();
  toastTimer = setTimeout(() => { app.toast = ''; render(); }, 2800);
}

export function openSheet(key, build) { app.sheet = { key, build }; app.sheetEl = null; render(); }
export function closeSheet() { app.sheet = null; app.sheetEl = null; render(); }
export function confirm(o) { openSheet('confirm', () => confirmSheet(o)); }

/** Conditions de tir à utiliser pour le calcul. */
export function metForCalc(s) {
  const m = s.met;
  return { t: m.t, p: m.pMode === 'qnh' ? stationFromQnh(m.p, m.alt || 0) : m.p, rh: m.rh };
}

/** Résout le profil actif pour une liste de distances. */
export function compute(s, distances) {
  const g = M.activeGun(s), l = M.activeLoad(g);
  const args = { gun: { sightH: g.sightH, zero: g.zero, twist: g.twist, twistDir: g.twistDir }, sight: g.sight, load: l, met: metForCalc(s), shot: s.shot };
  return { gun: g, load: l, args, res: solve({ ...args, distances }) };
}

/**
 * Hausse graduée : angles des crans, cran conseillé pour la distance d et cran utilisé (choisi ou conseillé).
 * Renvoie null si l'arme n'a pas de hausse graduée.
 */
export function cranInfo(s, args, gun, d) {
  const t = gun.sight.kind === 'iron' && gun.sight.tangent;
  if (!t) return null;
  const angles = cranAnglesCached(args, t);
  if (!angles.size) return null;
  const best = cranTable(args, angles, [d])[0];
  const rec = best ? best.cran : null;
  const used = s.shot.cran && angles.has(s.shot.cran) ? s.shot.cran : rec;
  return { angles, list: [...angles.keys()], rec, used, alpha: used !== null ? angles.get(used).alpha : null, st: used !== null ? angles.get(used).st : 'calc' };
}

/* ---------- Écran toujours allumé (Wake Lock) ---------- */
async function requestWake() {
  if (!app.state.settings.wakeLock || (app.view !== 'tir' && app.view !== 'tar') || document.visibilityState !== 'visible') return;
  if (app.wake) return;
  // app Android : écran allumé natif (la vue web n'a pas navigator.wakeLock)
  if (native.isNative) { if (await native.keepAwake(true)) app.wake = { native: true }; return; }
  if (!('wakeLock' in navigator)) return;
  try { app.wake = await navigator.wakeLock.request('screen'); app.wake.addEventListener('release', () => { app.wake = null; }); } catch (e) { app.wake = null; }
}
function releaseWake() {
  if (!app.wake) return;
  if (app.wake.native) native.keepAwake(false); else app.wake.release().catch(() => {});
  app.wake = null;
}

/* ---------- Rendu ---------- */
const TABS = [['tir', 'Tir'], ['tar', 'TAR'], ['table', 'Table'], ['armes', 'Armes'], ['reglages', 'Réglages']];
const THEMES = { dark: ['light', 'sun', 'Passer en thème clair'], light: ['night', 'eye', 'Passer en mode nuit (rouge)'], night: ['dark', 'moon', 'Passer en thème sombre'] };

function header() {
  const s = app.state, g = M.activeGun(s), l = M.activeLoad(g);
  const sightTxt = g.sight.kind === 'scope' ? g.sight.unit + ' ' + String(g.sight.click).replace('.', ',') : g.sight.tangent ? 'hausse graduée' : 'visée mécanique';
  const th = THEMES[s.settings.theme] || THEMES.dark;
  return h('header', { class: 'top' },
    h('button', { class: 'profile', onClick: () => openSheet('profile', profileSheet), 'aria-label': 'Changer d’arme ou de munition' },
      h('span', { class: 'grow' }, h('b', null, g.name), h('small', null, l.name + ' · ' + sightTxt + (g.sight.kind === 'iron' && g.sight.tangent ? ' ' + g.sight.tangent.min + '–' + g.sight.tangent.max + ' m' : ' · zéro ' + g.zero + ' m'))),
      icon('down')),
    h('button', { class: 'icon-btn', onClick: () => openSheet('help', helpSheet), 'aria-label': 'Aide', title: 'Aide' }, icon('help')),
    h('button', { class: 'icon-btn', onClick: () => set((x) => ({ ...x, settings: { ...x.settings, theme: th[0] } })), 'aria-label': th[2], title: th[2] }, icon(th[1]))
  );
}

function nav() {
  return h('nav', { class: 'tabs', 'aria-label': 'Navigation principale' },
    TABS.map(([k, label]) => h('button', { 'aria-current': app.view === k ? 'page' : null, onClick: () => { ui({ view: k, armeId: k === 'armes' ? app.armeId : null }); k === 'tir' || k === 'tar' ? requestWake() : releaseWake(); } }, icon(k), label)));
}

const SCREENS = { tir: renderTir, tar: renderTar, table: renderTable, armes: renderArmes, reglages: renderReglages };

export function render() {
  const root = document.getElementById('app');
  if (!root) return;
  document.documentElement.dataset.theme = app.state.settings.theme;
  const prevMain = root.querySelector('main');
  const scroll = prevMain && prevMain.dataset.view === app.view ? prevMain.scrollTop : 0;
  const main = SCREENS[app.view]();
  main.dataset.view = app.view;

  let sheet = null;
  if (app.sheet) {
    if (!app.sheetEl || app.sheetEl.dataset.key !== app.sheet.key) {
      const inner = app.sheet.build();
      app.sheetEl = h('div', { class: 'scrim', onClick: (e) => { if (e.target === e.currentTarget) closeSheet(); } }, inner);
      app.sheetEl.dataset.key = app.sheet.key;
    }
    sheet = app.sheetEl;
  }
  const active = document.activeElement;
  const keepFocus = active && sheet && sheet.contains(active);
  root.replaceChildren(...[
    h('div', { class: 'shell' }, header(), main),
    nav(),
    sheet,
    onboardingOverlay(),
    updateBar(),
    app.toast ? h('div', { class: 'toast', role: 'status' }, app.toast) : null
  ].filter(Boolean));
  main.scrollTop = scroll;
  if (keepFocus) active.focus();
}

/* ---------- Démarrage ---------- */
export async function start() {
  const saved = await store.load();
  if (saved && Array.isArray(saved.guns) && saved.guns.length) {
    const d = M.defaultState();
    // une installation existante a déjà vu l'application : pas d'accueil après la mise à jour
    const known = saved.settings && saved.settings.onboardingDone === undefined ? { onboardingDone: true } : {};
    app.state = M.migrate({ ...d, ...saved, settings: { ...d.settings, ...saved.settings, ...known }, shot: { ...d.shot, ...saved.shot }, met: { ...d.met, ...saved.met } });
  }
  render();
  store.persist().then((ok) => { app.persisted = ok; });
  requestWake();
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') requestWake(); else flushSave(); });
  window.addEventListener('pagehide', flushSave);
  // app Android : pas de service worker (fichiers embarqués, mises à jour par Google Play), bouton retour géré
  if (native.isNative) { native.installNative(backButton); pro.refresh().then(render); }
  else if ('serviceWorker' in navigator && location.protocol !== 'file:') setupUpdates();
}

/** Bouton retour d'Android : ferme le panneau ouvert, puis revient à l'écran Tir, puis quitte au second appui. */
const EXIT_WINDOW = 2000;
let lastBack = 0;
function backButton() {
  if (app.sheet) { closeSheet(); return; }
  if (app.match && (!app.match.paused || app.match.countdown)) { toast('Épreuve en cours : mettez le chrono en pause avant de quitter'); return; }
  if (app.view === 'armes' && app.armeId) { ui({ armeId: null }); return; }
  if (app.view !== 'tir') { ui({ view: 'tir', armeId: null }); requestWake(); return; }
  const now = Date.now();
  if (now - lastBack < EXIT_WINDOW) { lastBack = 0; flushSave(); native.minimizeApp(); return; }
  lastBack = now;
  toast('Appuyez encore une fois pour quitter');
}

/* ---------- Mises à jour : proposées par un bandeau, jamais imposées ---------- */
const UPDATE_EVERY = 30 * 60 * 1000;
let lastCheck = 0;
function setupUpdates() {
  const sw = navigator.serviceWorker;
  const hadController = !!sw.controller; // premier lancement : pas de bandeau
  sw.register('./sw.js').then((reg) => {
    const check = () => { if (Date.now() - lastCheck < UPDATE_EVERY || !navigator.onLine) return; lastCheck = Date.now(); reg.update().catch(() => {}); };
    check();
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
  }).catch(() => {});
  sw.addEventListener('controllerchange', () => { if (hadController) { app.updateReady = true; render(); } });
}

/** Recharge l'application sur la nouvelle version (sauvegarde en attente écrite avant). */
export function applyUpdate() {
  const go = async () => { clearTimeout(saveTimer); saveTimer = null; await store.save(app.state); location.reload(); };
  if (app.match && !app.match.paused) confirm({ title: 'Mettre à jour maintenant ?', text: 'Une épreuve chronométrée est en cours : elle sera interrompue.', ok: 'Mettre à jour', danger: true, onOk: go });
  else go();
}

function updateBar() {
  if (!app.updateReady || app.updateLater) return null;
  return h('div', { class: 'update-bar', role: 'status' },
    h('span', { class: 'grow' }, h('b', null, 'Nouvelle version disponible'), h('small', null, 'Vos données sont conservées.')),
    h('button', { class: 'btn small ghost', onClick: () => ui({ updateLater: true }) }, 'Plus tard'),
    h('button', { class: 'btn small primary', onClick: applyUpdate }, 'Mettre à jour'));
}

export { M, requestWake, releaseWake };
