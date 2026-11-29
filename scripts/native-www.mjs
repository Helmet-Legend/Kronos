// Prépare le contenu embarqué dans l'app Android (Capacitor) : une copie du site dans www-native/.
// - pas de service worker (l'app embarque déjà tous les fichiers ; les mises à jour passent par Google Play) ;
// - ajoute capacitor.js (pont vers les fonctions natives : écran allumé, partage de fichiers, bouton retour).
// Le code de l'app ne change pas : il détecte l'app native avec window.Capacitor (js/native.js).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, 'www-native');
const COPY = ['index.html', 'confidentialite.html', 'manifest.webmanifest', 'css', 'js', 'icons'];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const p of COPY) fs.cpSync(path.join(ROOT, p), path.join(OUT, p), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'node_modules/@capacitor/core/dist/capacitor.js'), path.join(OUT, 'capacitor.js'));

const indexPath = path.join(OUT, 'index.html');
const html = fs.readFileSync(indexPath, 'utf8');
const marker = '<script type="module">';
if (!html.includes(marker)) throw new Error('index.html : script de démarrage introuvable');
fs.writeFileSync(indexPath, html.replace(marker, '<script src="capacitor.js"></script>\n' + marker)
  .replace(/<link rel="manifest"[^>]*>\n?/, ''));
console.log('www-native prêt :', fs.readdirSync(OUT).join(', '));
