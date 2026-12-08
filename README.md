# Happy Click — préversion pédagogique Astro

**Refonte « table de jeu » (17 novembre 2026), revue OpenBot de 52115d2 approuvée, publication autorisée.** Retour de Dan sur la version précédente : « trop pro et ia slope » pour un site destiné aux enfants et aux parents. Le site devient une table de jeu : paquets de cartes à choisir, carte à retourner, dessins SVG au trait du logo. Les adultes ont un coin dédié et des pages de lecture plus calmes. Typographies OFL locales Fredoka (titres) et Andika (texte). Plan, sources GitHub suivies, tokens, autocritique et limites : [tasks/redesign-enfants.md](tasks/redesign-enfants.md). Les 29 questions, 116 choix, trois jeux de rôles, questionnaires et dix PDF restent intacts. CSS toujours importée par Astro avec hash de contenu.

**Base publique au 17 novembre 2026 (constat OpenBot) :** [happyclick.danhabib.dev](https://happyclick.danhabib.dev), commit `e8bf224`, déploiement Coolify `wdxwyrajcelfqzyq047q9i54` terminé, 60 URLs HTTPS identiques au build / 319 références, menu compact et accès aux thèmes mesurés à 390 et 320 px. Ces constats techniques ne valident pas la refonte locale. Dépôt public : [danhab05/happyclick](https://github.com/danhab05/happyclick).

Historique : DA « logo 2027 » (bleu ciel, Ubuntu) aux commits `259697a`, `6ed6231` et `e8bf224`, spécification dans [tasks/design-2027.md](tasks/design-2027.md) et mesures mobiles dans [tasks/mobile-review.md](tasks/mobile-review.md). DA antérieure au commit `969d467`, reproduction initiale au commit `cc71f4a98d650bbc915b92eb463feefaa51a807e`.

## Édition Happy Click 2027

Logo officiel PNG, projet/FAQ, équipe confirmée sans contacts, supports addiction V2/V1 de 24 pages. V2 par défaut, V1 variante photographique et archive précédente de 28 pages ; six rôles, quatre tours et douze questions conservés.

Rapport de provenance : [tasks/gate-2027.md](tasks/gate-2027.md), hashes : `tasks/gate-2027-assets.json`, comparaison des six archives : `tasks/gate-2027-archives.json`. Documents de gestion, contacts, finances, portraits et liens Drive privés ne sont pas publiés.

## Reprendre et vérifier

```bash
cd /root/happyclick
git switch feat/astro-preview
npm ci
npm run build
npm test
ss -ltnp 'sport = :4321'
# Seulement si aucun serveur n’écoute déjà :
npm run preview
# Dans un autre terminal, avec le serveur lancé :
npm run verify -- --base-url http://127.0.0.1:4321
```

Serveur local : `0.0.0.0:4321`, soit `http://localhost:4321`. Depuis le réseau, `http://148.113.237.197:4321` si accessible. `npm run dev` sert à travailler avec rechargement. Les routes acceptent les formes avec et sans slash (`trailingSlash: ignore`). Ne pas démarrer un second serveur sur un autre port si 4321 est occupé.

Node >=22.12 pour l’installation ; les scripts npm utilisent Node 22.23.4 local, verrouillé avec Astro 7.4.12. Python 3 et `pdfinfo` pour verify. Les tests Node utilisent LinkeDOM, sans navigateur. Pour reproduire les extractions seulement : `pdftotext`, `pdftoppm`, `tesseract` et les langues fra/eng, puis `OMP_THREAD_LIMIT=1 python3 scripts/extract-pdfs.py`.

## Parcours disponibles

| Route | Contenu |
|---|---|
| `/` | Table de jeu animée, quatre quiz « À venir », kit et guides |
| `/quiz` | Quatre paquets « À venir » et PDF des cartes |
| `/quiz/comportements`, `/quiz/sante`, `/quiz/ecologie`, `/quiz/tout` | Pages « À venir » avec liens vers les cartes à imprimer et le catalogue |
| `/mes-usages` | « Mes écrans et moi » : 11 questions, restitution descriptive sans diagnostic |
| `/kit` | Textes d’origine et 8 PDF ; V2/V1/ancienne archive addiction, autres activités conservées |
| `/kit/reflexion` | 14 questions enseignants, notes temporaires |
| `/kit/roles/addiction` | Écrans et équilibre : 6 rôles, 4 scènes |
| `/kit/roles/cyberharcelement` | 6 rôles, 4 scènes |
| `/kit/roles/desinformation` | 6 rôles, 4 scènes |
| `/projet-2027` | Mission, édition2026–2027, équipe et transmission entre promotions |
| `/faq` | Préparer une séance, choisir les versions, utiliser les activités |
| `/guides` | Étude parents (9 pages), guide jeunes (52 pages), résumés datés et crédits |

Pour réactiver les quatre quiz, lance `HAPPYCLICK_QUIZZES_ENABLED=true npm run build` ou définis cette variable de build dans Coolify avant un redéploiement. Les 29 cartes, leurs corrigés et le moteur sont conservés. `npm test` vérifie la préversion désactivée et la jouabilité dans un build activé isolé.

Les 8 PDF d’origine sont inchangés ; les deux nouveaux PDF addiction2027 ajoutent V2 par défaut et V1 variante. Les liens ouvrir/télécharger sont toujours visibles ; les aperçus natifs s’ouvrent dans un volet. Les deux liens externes GATE sont conservés au pied de page et tous les textes de présentation d’origine sont présents, parfois dans un volet explicitement titré.

## Confidentialité et accessibilité

- Indexable sur `https://happy-click.site` : canonique et description sur les 15 pages, `robots.txt` ouvert avec `Sitemap: https://happy-click.site/sitemap.xml` (15 URL).
- Un module local anime les clics sur toutes les pages. L’accueil et les questionnaires chargent aussi leurs interactions spécifiques. Le moteur de quiz est chargé sur les parcours si les quiz sont réactivés. Aucun compte, backend, analytics, appel réseau applicatif ni API de stockage.
- Les choix et notes vivent uniquement dans la page ; remise à zéro et nettoyage à sa sortie. Aucun prénom ou renseignement d’identification demandé, aucun envoi de formulaire.
- Navigation clavier, contrôles natifs, labels/fieldset, erreurs annoncées, focus après changement d’étape, reduced-motion, mise en page responsive et titres longs pouvant revenir à la ligne.
- Statistiques attribuées et datées de 2021. Les formulations ambiguës ou non étayées des cartes sont signalées ; elles ne sont pas élevées au rang de faits universels ou de conseils médicaux/juridiques actuels.

## Preuves et limites

- `tasks/redesign-enfants.md` : refonte « table de jeu », sources (skills GitHub) et décisions qu’elles ont guidées, tokens, contrastes, composition, autocritique et limites.
- `tasks/design-2027.md` : DA précédente autour du logo, conservée comme historique.
- `tasks/verification.md` : rapport régénéré par verify ; 65 URLs HTTP 200 identiques au build (dont polices et licences OFL), 319 références (sommaires desktop/mobile inclus), 26 blocs source, toutes les questions, 10 PDF / 204 pages et empreintes.
- `tasks/public-verification.md` : preuves publiques durables, maintenues manuellement et jamais réécrites par verify.
- `tasks/browser-review.md` : retours réels du superviseur, séparés par version. La revue de 259697a est approuvée ; périmètre exact et limites consignés.
- `tasks/pdf-analysis.md`, `tasks/quiz-source-map.md` : analyse des huit PDF historiques / 156 pages et correspondance des 29 cartes. `tasks/pdf-text/` contient les extractions/OCR ; rendus temporaires dans `tasks/pdf-images/`, ignorés par Git.
- `source-snapshot/` : HTML/CSS originaux non servis, inventaire et hashes ; les ressources historiques restent disponibles même lorsqu’elles ne sont plus utilisées visuellement.
- `tasks/todo.md`, `tasks/lessons.md`, `.opencode/codebase_map.md` : suivi et reprise.

Build : **15 pages**. Tests : **18/18**, dont deux tests de versionnement CSS et deux de navigation/disclosures, ainsi que progression complète des quatre parcours, choix multiples, feedback, bilan/rejouer et restitution/effacement des questionnaires. Aucun navigateur/Playwright lancé par l’exécutant ; les calculs de contraste et l’analyse des règles CSS ne remplacent pas une mesure du rendu à 320–1920 px.

## Infrastructure transmise par OpenBot

| Paramètre | Valeur |
|---|---|
| Coolify | https://deploy.danhabib.dev |
| Projet | `yuhz20ol6ogbmzj1pol2r7pz` |
| Application | `ezv2qhhub0jjl6cg4zgkp8p8` |
| Branche | `feat/astro-preview` — webhook de déploiement |
| Build | Nixpacks : `npm ci` puis `npm run build` |
| Service | Statique, `/dist`, port `80` |
| Dernier déploiement confirmé | `ib2ibihlxhvxqcz9fk3wm1r3` : `finished`, commit `dcb3136` |
| Domaine principal | `https://happyclick.danhabib.dev` |
| Domaine alternatif | `https://happyclick.app.danhabib.dev` |

DNS et HTTPS ont été configurés et vérifiés par OpenBot. Les détails datés (A, TTL, résolveurs, certificat et déploiements précédents) restent dans [tasks/public-verification.md](tasks/public-verification.md). Aucun appel d’infrastructure ni changement DNS par l’exécutant. Après revue approuvée de 259697a, le push de cette branche avec les preuves documentaires est autorisé. OpenBot suit Coolify ; ne pas confondre approbation visuelle et déploiement terminé.

## Cache des styles

La feuille canonique est `src/styles/site.css`, importée par `Layout.astro`. Astro produit un fichier externe avec hash de contenu (`/_astro/Layout.CMnZyUAi.css` au build de cette correction) : même contenu, même URL ; CSS modifiée, nouvelle URL. L’ancien `/style.css` n’est plus émis. Les ressources CSS restent locales sous `/assets`.

Le manifeste historique est préservé : sa CSS est contrôlée dans `source-snapshot/style.css`, ses autres ressources restent vérifiées dans le build. Verify inspecte chaque CSS actif sur les 15 pages, son nom hashé, ses ressources, son MIME et ses octets HTTP. Deux tests ciblés couvrent le chargement et le changement réel du hash. Détails, cause et preuves : `tasks/css-cache.md`. Aucune nouvelle refonte ni configuration d’infrastructure.
