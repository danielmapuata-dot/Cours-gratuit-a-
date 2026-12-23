# Serveur Gemini de Cours Gratuit (Cloudflare Workers)

1. Dans le tableau de bord Cloudflare, crée un Worker et colle le contenu de `index.js`.
2. Dans **Settings > Variables and Secrets**, ajoute `GEMINI_API_KEY` comme secret (pas comme variable publique).
3. Ajoute `ALLOWED_ORIGIN` comme variable texte et mets l'adresse exacte de ton site GitHub Pages, par exemple `https://TON-PSEUDO.github.io`. Pour tester seulement, tu peux temporairement utiliser `*`, mais une origine exacte est préférable.
4. Déploie le Worker et copie son URL `https://....workers.dev`.
5. Ouvre `js/config.js` et mets cette URL dans `window.COURS_GRATUIT_AI_ENDPOINT`.
6. Republie le site sur GitHub Pages.

La clé Gemini reste dans les secrets Cloudflare et ne doit jamais être ajoutée au dépôt GitHub.

Note : configure une limite d'usage/anti-abus adaptée et surveille les quotas Gemini. Un endpoint public peut être appelé par des visiteurs et consommer ton quota.
