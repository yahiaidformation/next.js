# Next.js — Structure entreprise

This repository contains a minimal Next.js (TypeScript) starter with a structure inspired by enterprise practices.

Pages included:
- `/` — Accueil
- `/presentation` — Présentation
- `/contact` — Contact

Install and run locally:

```bash
npm install
npm run dev
```

L'application démarre par défaut sur le port 3000 (http://localhost:3000).

Notes:
	- Le projet utilise maintenant du CSS pur dans `styles/globals.css` (Tailwind supprimé).
	- `pages/api/contact.ts` fournit une route API de réception du formulaire de contact.
	- Un workflow CI GitHub (`.github/workflows/ci.yml`) exécute `npm run lint` et `npm run build` sur les push/PR.
	- Pour production: `npm run build` puis `npm run start` (écoute sur le port 3000).
