// Kronos Pro : fenêtre d'achat, contrôle des plafonds gratuits, carte des Réglages.
import { h } from './dom.js';
import { app, toast, openSheet, closeSheet, render, M } from '../app.js';
import { frame, field } from './sheets.js';
import { isNative, PLAY_URL } from '../native.js';
import { pro, isPro, refresh, buy, restore, redeem } from '../pro.js';

const PERKS = ['Armes illimitées', 'Séances de carnet illimitées', 'Épreuves TAR chronométrées sans limite', 'Toutes les futures fonctions Pro'];
const codeDraft = { open: false, text: '' };
const priceTxt = () => (pro.price ? ' · ' + pro.price : '');

const freeTxt = () => 'Version gratuite : ' + M.FREE.guns + ' armes, ' + M.FREE.sessions + ' séances de carnet par arme, ' + M.FREE.tarPerDay + ' épreuve chronométrée par jour. Tout le reste est complet.';

/** Vrai si l'ajout est permis ; sinon ouvre la fenêtre Kronos Pro avec le motif. kind : 'gun' | 'session' | 'tar'. */
export function requirePro(kind, gun) {
  if (isPro()) return true;
  const why = M.freeLimit(app.state, kind, gun || M.activeGun(app.state));
  if (!why) return true;
  openPro(why);
  return false;
}

async function doBuy(btn) {
  btn.disabled = true; btn.textContent = 'Google Play…';
  const r = await buy();
  btn.disabled = false; btn.textContent = 'Débloquer Pro' + priceTxt();
  if (r === 'purchased') { closeSheet(); toast('Merci ! Kronos Pro est activé'); return; }
  if (r === 'pending') toast('Paiement en attente : Pro s’activera dès qu’il sera reçu');
  else if (r === 'unavailable') toast('Google Play est indisponible sur cet appareil');
  else if (r === 'error') toast('Achat impossible pour l’instant. Vérifiez la connexion et réessayez.');
}

async function doRestore(btn) {
  btn.disabled = true;
  const ok = await restore();
  btn.disabled = false;
  render();
  toast(ok ? 'Achat restauré : Kronos Pro est activé' : 'Aucun achat Kronos Pro trouvé sur ce compte Google');
}

function proSheet(reason) {
  const buyBtn = h('button', { class: 'btn primary block', onClick: (e) => doBuy(e.currentTarget) }, 'Débloquer Pro' + priceTxt());
  return frame('Kronos Pro',
    h('p', { class: 'muted', style: { margin: '0', fontSize: '14px' } }, 'Achat unique, sans abonnement.'),
    reason ? h('div', { class: 'notice' }, reason) : null,
    h('ul', { class: 'perks' }, PERKS.map((p) => h('li', null, p))),
    isNative
      ? [buyBtn,
        h('button', { class: 'btn ghost block', onClick: closeSheet }, 'Plus tard'),
        h('p', { class: 'muted', style: { fontSize: '12px', margin: '0', textAlign: 'center' } }, 'Paiement par Google Play. Déjà acheté ? Réglages › Kronos Pro › Restaurer mon achat.')]
      : [h('div', { class: 'notice info' }, 'Sur le site, Kronos reste en version gratuite. Kronos Pro s’achète dans l’application Android.'),
        h('a', { class: 'btn primary block', href: PLAY_URL, target: '_blank', rel: 'noopener', style: { display: 'grid', placeItems: 'center', textDecoration: 'none' } }, 'Installer Kronos sur Google Play'),
        h('button', { class: 'btn ghost block', onClick: closeSheet }, 'Fermer')]);
}

/** Ouvre la fenêtre Kronos Pro (motif facultatif) et revérifie l'achat et le prix. */
export function openPro(reason) {
  openSheet('pro', () => proSheet(reason || null));
  if (isNative) refresh().then(() => { if (isPro() && app.sheet && app.sheet.key === 'pro') { closeSheet(); toast('Kronos Pro est déjà activé'); } });
}

/** Carte « Kronos Pro » des Réglages. */
export function proCard() {
  const label = h('div', { class: 'label', style: { marginBottom: '6px' } }, 'Kronos Pro');
  if (isPro()) return h('section', { class: 'card' }, label,
    h('p', { style: { margin: '0', fontSize: '14px' } }, h('b', null, '✓ Kronos Pro est activé.'), pro.owned ? ' Merci pour votre soutien.' : ' Accès d’examen.'));
  // le rendu complet (toast…) reconstruit la carte : on garde l'ouverture et la saisie du code
  const code = field('Code d’accès', codeDraft.text, { text: true, placeholder: 'KRO-XXXX-XXXX' });
  code.input.addEventListener('input', () => { codeDraft.text = code.input.value; });
  return h('section', { class: 'card' }, label,
    h('p', { class: 'muted', style: { margin: '0 0 10px', fontSize: '13px', lineHeight: '1.45' } }, freeTxt()),
    h('button', { class: 'btn primary block', onClick: () => openPro() }, isNative ? 'Débloquer Pro' + priceTxt() : 'Voir Kronos Pro'),
    isNative ? h('button', { class: 'btn ghost block', style: { marginTop: '8px' }, onClick: (e) => doRestore(e.currentTarget) }, 'Restaurer mon achat') : null,
    isNative ? h('details', { class: 'code', open: codeDraft.open || null, onToggle: (e) => { codeDraft.open = e.currentTarget.open; } }, h('summary', null, 'Code d’accès'),
      h('div', { class: 'row', style: { alignItems: 'flex-end' } }, h('div', { class: 'grow' }, code.el),
        h('button', { class: 'btn', onClick: async () => { if (await redeem(code.get())) { codeDraft.open = false; codeDraft.text = ''; render(); toast('Accès Kronos Pro activé'); } else toast('Code inconnu'); } }, 'Valider'))) : null);
}
