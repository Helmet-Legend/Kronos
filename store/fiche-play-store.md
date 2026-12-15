# Kronos sur Google Play : test fermé

Tout ce qu'il faut pour publier Kronos en test fermé : textes à copier dans la Play Console, réponses aux formulaires, images, et la marche à suivre pour fabriquer l'application Android depuis le site.

Fichiers dans ce dossier :
- `image-presentation.png` (1024 × 500, « Image de présentation »), source : `image-presentation.html`
- `captures-titrees/1-tir.png` à `5-tir-nuit.png` (1080 × 1920, « Captures d'écran du téléphone », avec un titre sur chacune, depuis la v0.17.0) ; régénérées par `python3 captures-titres.py` à partir des captures brutes de `captures/`
- Icône 512 × 512 : `../icons/icon-512.png`
- Politique de confidentialité : https://helmet-legend.github.io/Kronos/confidentialite.html

---

## 1. Fiche du Play Store

**Nom de l'application** (30 caractères au plus)

```
Kronos · balistique
```

**Description courte** (80 caractères au plus)

```
Balistique hors ligne pour le tir sportif : TAR, longue distance, armes d'époque
```

**Description complète** (4 000 caractères au plus)

```
Kronos calcule vos réglages de tir au stand, sans réseau, sans compte et sans publicité. Il est pensé pour le tir sportif en France : tir aux armes réglementaires (TAR, FFTir), tir longue distance et armes historiques.

RÉGLAGES DE TIR
• Corrections en clics et en sens (MRAD ou MOA), ou tenue en centimètres en visée mécanique
• Distance, vent à l'horloge, angle de site, météo du stand
• Vitesse, énergie, temps de vol et nombre de Mach à la cible
• Zone probable d'impact à 95 %, avec ce qui pèse le plus (vent, vitesse, distance…)
• Table de tir et comparateur de munitions

UN CALCUL VÉRIFIÉ
Moteur point-masse (traînée G1 ou G7, air humide, vent, angle de site, dérive gyroscopique). Comparé à 31 valeurs publiées par Federal et Hornady, puis à un calculateur de référence jusqu'à 1 000 m : écart maximal de 0,006 mrad.

TAR ET ARMES DE POING
• Cibles C200, C200 50 %, C50 et cible vitesse aux cotes du règlement 2025-2026
• Visée plein centre ou à 6 h, cran de hausse conseillé
• Épreuves chronométrées (810 à 823, 830, 831, 832) : « Prêts ? », « Feu ! », « Cessez le feu ! », bips, points sur 200
• Contrôle indicatif d'une arme de poing selon le règlement : calibre, canon, poids de détente, accessoires

ARMES HISTORIQUES
• Hausse graduée (K98k, MAS 36, Mosin…) : cran conseillé et étalonnage sur vos séances
• Modèles d'armes préremplis : canon, pas et sens des rayures

CARNET DE SÉANCE
• Photo de la cible redressée, impacts posés au doigt avec une loupe
• Groupement, point moyen, coup à froid, clics pour recentrer
• Recalage de la vitesse ou du coefficient balistique sur vos impacts
• Chronographe, développement de charge (vos propres mesures, aucune donnée de charge fournie), compteur de coups

KRONOS PRO (ACHAT UNIQUE, FACULTATIF)
Toutes les fonctions sont gratuites, dans la limite de 3 armes, 3 séances de carnet par arme et une épreuve chronométrée par jour. Kronos Pro lève ces limites, une fois pour toutes, sans abonnement. Rien n'est jamais effacé ni verrouillé.

AU STAND
• Fonctionne entièrement hors ligne
• Météo automatique en un toucher (facultative)
• Thème nuit rouge sur noir, mode paysage, écran qui reste allumé
• Sauvegarde dans un fichier, chiffrée si vous le souhaitez

VOS DONNÉES RESTENT CHEZ VOUS
Aucun compte, aucun serveur, aucun traceur. Tout est enregistré sur votre téléphone. Seule la météo automatique envoie votre position approximative à Open-Meteo, quand vous la demandez.

Kronos est une aide au calcul : vérifiez toujours vos réglages sur cible et respectez les règles de sécurité du stand.

Météo : Open-Meteo.com (CC BY 4.0).
```

**Catégorie** : Sports. **Tags** : tir sportif, balistique, outils.

**Coordonnées** :
- Adresse e-mail : la vôtre (obligatoire, elle sera publique sur la fiche ; une adresse dédiée à Kronos est plus prudente).
- Site web : https://helmet-legend.github.io/Kronos/
- Politique de confidentialité : https://helmet-legend.github.io/Kronos/confidentialite.html

---

## 2. Contenu de l'application (formulaires de la Play Console)

Réponses proposées. Relisez chaque question au moment de remplir : les intitulés de Google changent.

**Politique de confidentialité** : l'adresse ci-dessus.

**Annonces** : Non, l'application ne contient pas d'annonces.

**Accès à l'application** (depuis la v0.18.0) : « Toutes les fonctionnalités ou certaines d'entre elles sont limitées », puis ajouter des instructions : nom « Kronos Pro » ; nom d'utilisateur « (aucun) » ; mot de passe : le code d'accès d'examen (connu de l'éditeur, jamais écrit dans le dépôt) ; autres informations : « Réglages › Kronos Pro › Code d'accès : saisissez le code puis Valider. Toutes les fonctions Pro sont débloquées sans achat. » Avant la v0.18.0 : toutes les fonctionnalités sont accessibles sans identifiants.

**Public cible** : 18 ans et plus. Cela évite les règles des applications pour enfants, et convient à une application de tir.

**Classification du contenu** (questionnaire IARC) : catégorie « Toutes les autres types d'applications » (ou « Référence, actualités ou éducation »). Répondez honnêtement aux questions : pas de violence, pas de contenu sexuel, pas de jeux d'argent, pas d'échanges entre utilisateurs. Achats numériques : Oui depuis la v0.18.0 (Kronos Pro). S'il y a une question sur les armes, indiquez que l'application traite d'armes réelles dans un cadre de tir sportif, sans violence.

**Sécurité des données** :
- Données collectées ou partagées : Oui.
- Type : Position, « Position approximative ».
  - Collectée : Oui (elle quitte le téléphone pour la météo).
  - Partagée : Non. Open-Meteo agit comme un prestataire qui fournit la météo demandée par l'utilisateur ; Google ne compte pas ce transfert comme un partage.
  - Traitée de façon éphémère : Non (nous ne maîtrisons pas les journaux d'Open-Meteo, mieux vaut répondre Non).
  - Obligatoire ou facultative : Facultative, l'utilisateur peut saisir la météo à la main.
  - Finalité : Fonctionnalités de l'application.
- Données chiffrées en transit : Oui (HTTPS).
- Suppression des données : l'éditeur ne conserve aucune donnée ; tout s'efface dans l'application (Réglages, « Réinitialiser ») ou en la désinstallant.
- Aucun autre type de données (pas de photos envoyées, pas d'identifiants, pas de contacts, pas d'informations financières). L'achat de Kronos Pro passe par la facturation Google Play : Kronos ne reçoit que « acheté ou non », sans donnée de paiement ni identifiant, donc pas d'« Historique des achats » à déclarer (à relire au moment de remplir).

**Applications d'actualités, santé, finance, gouvernement** : Non.

**Point à surveiller : le développement de charge.** Le règlement de Google interdit les applications qui expliquent comment fabriquer des munitions. Kronos ne fournit ni donnée de charge ni méthode : il enregistre seulement les essais de l'utilisateur. Si Google le refuse malgré tout, on masquera cet écran dans la version Play Store.

---

## 3. Fabriquer l'application Android (PWABuilder, première version seulement)

> Depuis la version 0.16.0, Kronos est une app Android native (Capacitor), construite par GitHub : voir la partie 5. Cette partie reste pour mémoire : elle a servi à créer la clé d'importation et la version 1.

1. Ouvrir https://www.pwabuilder.com, saisir `https://helmet-legend.github.io/Kronos/`, puis « Package for stores », « Android », « Generate Package ».
2. Options :
   - Package ID : `io.github.helmet_legend.kronos` (définitif : on ne peut plus le changer une fois publié).
   - App name : `Kronos`, Launcher name : `Kronos`.
   - Version : `0.15.1`, version code : `1` (à augmenter à chaque envoi).
   - Signing key : « New », avec vos nom et mot de passe.
3. Télécharger le ZIP. Il contient :
   - le fichier `.aab` à envoyer dans la Play Console ;
   - la clé de signature (`signing.keystore`) et ses mots de passe : **à garder précieusement en lieu sûr**, sans elle aucune mise à jour n'est possible ;
   - un fichier `assetlinks.json`.
4. **Fichier de vérification** (pour que Kronos s'ouvre en plein écran, sans barre d'adresse) : `assetlinks.json` doit être servi à `https://helmet-legend.github.io/.well-known/assetlinks.json`, à la racine du domaine, pas dans `/Kronos/`.
   - Créer sur GitHub un dépôt public nommé exactement `Helmet-Legend.github.io`, activer GitHub Pages sur sa branche `main`.
   - Y mettre `.well-known/assetlinks.json` et un fichier `.nojekyll` vide (sinon GitHub ignore les dossiers qui commencent par un point).
   - Après le premier envoi, la Play Console (Configuration, « Intégrité de l'application ») donne une **deuxième empreinte SHA-256**, celle de la signature de Google : l'ajouter dans `assetlinks.json` à côté de celle de PWABuilder.
   - Sans ce fichier, l'application marche mais affiche une barre d'adresse en haut.

## 4. Test fermé

1. Play Console : « Tester et publier », « Tests », « Test fermé », créer un canal, envoyer le `.aab`, remplir les notes de version.
2. Testeurs : une liste d'adresses Gmail ou un groupe Google. Au moins 12 testeurs inscrits pendant 14 jours de suite (comptes personnels créés après le 13 novembre 2023 ; à revérifier dans la Play Console).
3. Pays : France (et les pays de vos testeurs).
4. Après 14 jours, « Demander l'accès à la production » et répondre au questionnaire sur le test.

**Notes de version** (500 caractères au plus) :

```
Première version de test. Merci de signaler tout calcul qui vous paraît faux, toute donnée d'arme ou de munition incorrecte (beaucoup sont marquées « à vérifier ») et tout souci d'affichage au stand. Gardez l'application installée 14 jours.
```

**Message d'invitation pour les testeurs du club** :

```
Bonjour,

Je teste Kronos, un calculateur balistique hors ligne pour le tir sportif (TAR, tir longue distance, armes anciennes), avant sa sortie sur Google Play. Google demande au moins 12 testeurs pendant 14 jours.

Pour participer (téléphone Android et compte Google) :
1. Envoyez-moi l'adresse Gmail de votre téléphone.
2. Ouvrez le lien d'inscription que je vous enverrai et acceptez de devenir testeur.
3. Installez Kronos depuis Google Play avec le même compte.
4. Gardez l'application installée au moins 14 jours et utilisez-la au stand si vous pouvez.

Aucun compte à créer, aucune publicité, aucune donnée envoyée : tout reste sur votre téléphone.
Vos remarques (calculs, données d'armes, affichage) m'aident beaucoup.

Merci !
```

## 5. App Android native (Capacitor), depuis la version 0.16.0

Kronos est embarqué dans une app Android native (même nom de package, même clé d'importation que la version PWABuilder). Pourquoi : les services de testeurs refusent les apps PWABuilder et Bubblewrap, l'activité des testeurs est mieux comptée, plus de barre d'adresse.

Le paquet est construit par GitHub : onglet **Actions** › **App Android (paquet Google Play)** › **Run workflow** (ou à chaque modification de l'app sur `main`). Le version code vaut 10 + le numéro du passage : il augmente tout seul.

### Déposer la clé une fois (secrets du dépôt)

Il faut les fichiers du ZIP de PWABuilder : `signing.keystore` et `signing-key-info.txt`.

1. Convertir la clé en texte (base64) :
   - Windows (PowerShell) : `[Convert]::ToBase64String([IO.File]::ReadAllBytes("C:\chemin\vers\signing.keystore")) | Set-Clipboard`
   - Mac : `base64 -i signing.keystore | pbcopy`
2. GitHub, dépôt Kronos › **Settings** › **Secrets and variables** › **Actions** › **New repository secret**, quatre secrets :
   - `ANDROID_KEYSTORE_BASE64` : le texte copié à l'étape 1 ;
   - `ANDROID_KEYSTORE_PASSWORD` : « Key store password » de `signing-key-info.txt` ;
   - `ANDROID_KEY_ALIAS` : « Key alias » ;
   - `ANDROID_KEY_PASSWORD` : « Key password ».
3. **Actions** › **App Android** › **Run workflow**. Le journal « Diagnostic de la clé » doit afficher « Keystore : ouverture OK », « Alias : trouvé » et l'empreinte `1F:06:67:…:19:52`, sans jamais montrer de secret.
4. En bas de la page du passage, **Artifacts** : télécharger le ZIP, qui contient le `.aab` à envoyer dans la Play Console (Tests internes d'abord, puis Tests fermés) et un `.apk` installable directement.

### Différences avec la version PWABuilder

- Chaque nouvelle version de Kronos demande un nouveau paquet envoyé dans la Play Console (le site, lui, se met à jour seul).
- L'app a son propre stockage : exporter une sauvegarde depuis l'ancienne version et l'importer dans la nouvelle.
- Fonctions natives (`js/native.js`) : écran allumé, enregistrement des sauvegardes par la feuille de partage, liens ouverts dans un onglet Chrome intégré, bouton retour qui ferme d'abord le panneau ouvert.
- Autorisations : Internet et localisation (météo automatique, sur demande). Pas d'autorisation appareil photo.
- Question des services de testeurs « Was your app built using PWABuilder or Bubblewrap? » : **No**.

## 6. Retours du test fermé et demande d'accès à la production

### Rapport du service de testeurs (reçu le 12/12/2026)

Aucun plantage ni bug sur les appareils testés. Suggestions et suite donnée :

| Suggestion | Suite |
|---|---|
| Visite guidée au premier lancement | Existe depuis la v0.8.0 (accueil en 3 étapes avec « Passer », bulles d'aide, « Revoir l'accueil » dans Réglages). |
| Captures Play Store plus explicites | v0.17.0 : captures avec titre (`captures-titrees/`). |
| Bouton « Noter l'app » | v0.17.0 : « ★ Noter Kronos sur Google Play » dans Réglages › À propos (app Android seulement). |
| Confirmation avant de quitter | v0.17.0 : « Appuyez encore une fois pour quitter » au premier appui sur Retour depuis l'écran Tir ; pendant une épreuve chronométrée en cours, Retour ne quitte pas. |
| Plusieurs langues | Reporté : l'app suit les règlements français (TAR, FFTir) ; l'anglais est à l'étude. |

### Réponses au questionnaire « Demander l'accès à la production »

Le service fournit des réponses toutes faites, mais certaines ne sont pas vraies pour Kronos (sondages, multilingue « fait », 10 000 à 100 000 installations). Google lit ce formulaire : n'y mettre que ce qui est vrai. Réponses proposées :

1. **Comment avez-vous recruté les testeurs ?**
   J'ai fait appel à un service de test payant (Testers Community) pour réunir au moins 12 testeurs pendant 14 jours sur des appareils variés, et j'ai moi-même utilisé l'application au stand de tir sur mon téléphone pendant toute la durée du test.
2. **Facilité de recrutement** : Facile.
3. **Engagement des testeurs**
   Les testeurs ont installé et utilisé l'application pendant toute la durée du test, sur plusieurs appareils et versions d'Android. Ils ont parcouru les écrans principaux (calcul des corrections, table de tir, épreuves TAR chronométrées, fiches d'armes, réglages) et remis un rapport écrit détaillé.
4. **Résumé des retours et mode de collecte**
   Les retours ont été rassemblés dans un rapport écrit remis par le service de test à la fin du test. Aucun plantage ni bug n'a été signalé. Les testeurs ont suggéré : un bouton pour noter l'application, une confirmation avant de quitter avec le bouton Retour, des captures d'écran du Play Store plus explicites, une visite guidée pour les nouveaux utilisateurs et la prise en charge d'autres langues.
5. **Public visé**
   Les tireurs sportifs en France : tir aux armes réglementaires (TAR, Fédération française de tir), tir à longue distance et tir avec des armes historiques. Kronos n'est pas une application de chasse et ne vend ni armes ni munitions.
6. **Valeur apportée**
   Kronos calcule hors ligne les corrections de tir (hausse et dérive en clics ou en centimètres) selon la distance, le vent et la météo, avec un moteur comparé à des données publiées par des fabricants de munitions. Il chronomètre les épreuves TAR avec les commandes officielles, compte les points sur les cibles, vérifie qu'une arme de poing respecte le règlement TAR, et tient un carnet de tir. Pas de compte, pas de publicité : les données restent sur le téléphone.
7. **Installations la première année** : 1 000 – 10 000.
8. **Modifications faites après le test**
   Version 0.17.0 : bouton « Noter Kronos sur Google Play » dans les réglages ; le bouton Retour demande un second appui avant de quitter l'application, et ne la quitte pas pendant une épreuve chronométrée ; nouvelles captures d'écran du Play Store avec un titre qui explique chaque fonction. La visite guidée existait déjà (accueil en 3 étapes, que l'on peut passer ou revoir depuis les réglages). D'autres langues sont à l'étude, l'application suivant aujourd'hui les règlements français.
9. **Comment avez-vous décidé que l'app était prête ?**
   Aucun plantage ni bug pendant les 14 jours de test sur des appareils variés ; les calculs sont vérifiés par une suite de tests automatiques (comparaison à des valeurs publiées par Federal et Hornady et à un calculateur de référence jusqu'à 1 000 m) ; les suggestions des testeurs ont été intégrées dans la version 0.17.0, publiée sur le test fermé avant la demande.
10. **Qu'avez-vous fait différemment cette fois ?** (si la question apparaît)
    C'est ma première demande d'accès à la production pour cette application. J'ai converti l'application en app Android native avant le test et publié une mise à jour pendant le test pour tenir compte des retours.

---

## 7. Kronos Pro : achat unique (v0.18.0)

Décidé le 15/12/2026 : achat unique à 2,99 €, toutes les fonctions gratuites avec des plafonds (`FREE` dans `js/data/model.js` : 3 armes, 3 séances de carnet par arme, 1 épreuve chronométrée par jour ; les séries enregistrées depuis l'écran TAR ne comptent pas dans le carnet). Rien n'est effacé ni verrouillé : seul l'ajout au-delà du plafond ouvre la fenêtre Kronos Pro. Le site web garde les mêmes plafonds, sans achat (lien vers Google Play).

Côté code : `js/pro.js` (cordova-plugin-purchase, produit `kronos_pro`, `finish()` confirme l'achat sans serveur ; état gardé dans `localStorage` `kronos.pro`, hors de l'état de l'app : il ne part pas dans les sauvegardes), `js/ui/pro.js` (fenêtre, `requirePro()`, carte des Réglages). Code d'accès d'examen : seule son empreinte SHA-256 est dans `js/pro.js`.

Étapes dans la Play Console :
1. **Profil de paiement** (Monétiser › Configuration de la monétisation) : IBAN et informations fiscales. Obligatoire pour vendre.
2. **Envoyer une version avec l'autorisation BILLING** (v0.17.1 ou plus, sur Alpha suffit) : sans elle, la page Produits ponctuels est bloquée.
3. **Créer le produit** (Monétiser › Produits › Produits ponctuels) : identifiant `kronos_pro` (définitif), nom « Kronos Pro », description « Armes, séances de carnet et épreuves chronométrées sans limite. Achat unique. », prix 2,99 €, puis Activer.
4. **Testeurs de licence** (Paramètres › Test de licence) : ajouter votre compte Google pour acheter en test sans être débité.
5. **Accès à l'application** : donner le code d'examen (partie 2).
6. Tester sur Alpha : achat, réinstallation puis « Restaurer mon achat », remboursement (Pro retiré au lancement suivant).

À régler avant de vendre (audit de novembre) : licence commerciale d'Open-Meteo ou autre source météo ; médiateur de la consommation.
