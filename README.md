# Cours Gratuit

Plateforme éducative internationale gratuite, consultable sans compte. Le site est statique et peut être publié avec GitHub Pages. Les cours publics sont gérés avec des fichiers dans `mes-fichiers/` et un catalogue dans `data/courses.json`.

## Publier un cours pour tous les visiteurs

**Ne te sers pas du formulaire « fichiers de test sur cet appareil » pour publier.** Ce formulaire stocke uniquement dans le navigateur du téléphone qui l'utilise.

1. Ouvre le dépôt GitHub et le dossier `mes-fichiers/`.
2. Crée une arborescence par niveau, classe et matière. Exemple :

```text
mes-fichiers/
└── lycee/
    └── seconde/
        ├── mathematiques/
        │   ├── 01-nombres-reels.pdf
        │   └── 02-equations.pdf
        ├── physique/
        │   └── 01-mecanique.pdf
        └── informatique/
            └── 01-introduction.pdf
```

3. Envoie tes PDF dans le bon dossier sur GitHub.
4. Ouvre `data/courses.json` et ajoute une entrée par document dans le tableau `cours` :

```json
{
  "titre": "Les nombres réels",
  "description": "Cours et exemples d'application.",
  "pays": "International",
  "programme": "Programme général",
  "niveau": "Lycée",
  "classe": "Seconde",
  "matiere": "Mathématiques",
  "chapitre": "Chapitre 1 — Nombres réels",
  "ordre": 1,
  "fichier": "mes-fichiers/lycee/seconde/mathematiques/01-nombres-reels.pdf"
}
```

5. Enregistre (`Commit changes`). GitHub Pages republiera le site. Le cours sera affiché dans la bibliothèque et classé par niveau, classe et matière. L'ordre numérique `ordre` permet de trier les chapitres/leçons.

**Règles importantes :**
- Le chemin dans `fichier` doit correspondre exactement au nom et à l'emplacement du fichier (majuscules/minuscules comprises).
- Sépare les entrées JSON par des virgules. Pas de virgule après la dernière entrée.
- Le fichier PDF est conseillé pour les documents Word/PowerPoint : il s'affiche plus fiablement dans le lecteur du navigateur.
- Les fichiers volumineux peuvent dépasser les limites GitHub. Évite d'y placer de grosses vidéos ; utilise plutôt un hébergement vidéo adapté et ajoute son URL seulement après adaptation du lecteur.
- Ne publie que des documents dont tu possèdes les droits ou que tu es autorisé à partager.

## Classement international

Chaque cours utilise les champs `pays`, `programme`, `niveau`, `classe`, `matiere`, `chapitre` et `ordre`. Les filtres visibles permettent de filtrer par niveau, classe et matière. Tu peux ajouter librement de nouveaux pays, programmes, classes et matières dans le JSON ; les valeurs descriptives restent attachées au cours.

## Assistant Gemini

Le navigateur appelle l'URL configurée dans `js/config.js`. Le Worker serveur se trouve dans `cloudflare-worker/`.

- Déploie le Worker Cloudflare.
- Ajoute `GEMINI_API_KEY` comme **Secret** dans les paramètres du Worker.
- Configure `ALLOWED_ORIGIN` avec l'origine exacte du site.
- Copie l'URL du Worker dans `window.COURS_GRATUIT_AI_ENDPOINT` dans `js/config.js`.

**Ne mets jamais la clé Gemini dans GitHub, `config.js`, HTML ou JavaScript du navigateur.**

## GitHub Pages

1. Envoie tout le contenu du dossier du projet à la racine du dépôt.
2. GitHub > Settings > Pages.
3. Source : Deploy from a branch ; branche `main` ; dossier `/ (root)`.
4. Enregistre et attends la publication.

## Limites du lecteur

PDF, images, audio, vidéo et texte sont lus directement si le navigateur prend le format en charge. Pour une lecture fiable de DOCX/PPTX, convertis les documents en PDF avant publication. Le site n'affiche pas de bouton de téléchargement, mais un site web ne peut pas empêcher totalement l'enregistrement, la capture d'écran ou la copie d'un contenu affiché.

## Licence

MIT. Vérifie les droits des documents pédagogiques avant toute publication.
