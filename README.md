# Portfolio — Charaf Essayah

Portfolio personnel de Charaf Essayah, Data Analyst / Data Engineer. Bilingue FR/EN, design glassmorphism, construit avec React + Vite.

## Stack

- React 19 + TypeScript
- Vite
- CSS pur (pas de framework UI) — thème glassmorphism sombre
- [lucide-react](https://lucide.dev/) pour les icônes

## Démarrer en local

```bash
npm install
npm run dev
```

Le site est disponible sur http://localhost:5173.

## Build de production

```bash
npm run build
npm run preview   # pour tester le build localement
```

Le résultat est généré dans `dist/`.

## Déploiement

### Option 1 — Vercel (recommandé)

1. Pousser ce repo sur GitHub.
2. Sur [vercel.com](https://vercel.com), importer le repo.
3. Vercel détecte Vite automatiquement (build command `npm run build`, output `dist`).

### Option 2 — GitHub Pages

```bash
npm install -D gh-pages
```

Ajouter dans `package.json` :

```json
"homepage": "https://charaaff.github.io/<nom-du-repo>",
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```

Puis :

```bash
npm run deploy
```

Et activer GitHub Pages sur la branche `gh-pages` dans les paramètres du repo.

### Option 3 — Domaine personnalisé (essayah.fr)

Une fois déployé sur Vercel ou Pages, pointer le DNS de `essayah.fr` (enregistrement CNAME/A) vers l'hébergeur choisi, puis renseigner le domaine dans les paramètres du projet.

## Structure

```
src/
  components/     Sections et composants UI
  data/            Contenu statique non traduit (contact, listes de compétences)
  i18n/            Dictionnaires FR/EN + contexte de langue
  hooks/           Hook de reveal au scroll
```

## Mettre à jour le contenu

- Textes FR/EN : `src/i18n/translations.ts`
- Coordonnées, liens sociaux, compétences : `src/data/content.ts`
