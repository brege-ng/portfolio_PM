# Portfolio — Brège Ngoulou, Product Manager

Portfolio one-page en React + Tailwind CSS (Vite), avec animations (Framer Motion), construit autour de l'étude de cas SportConnect Congo.

## Développement

```bash
npm install
npm run dev
```

Ouvre http://localhost:5173

## Build de production

```bash
npm run build
npm run preview   # pour tester le build localement
```

Le dossier `dist/` généré peut être déployé tel quel sur Vercel, Netlify, GitHub Pages, etc.

## Structure

- `src/components/` — un composant par section (Hero, About, Skills, Realisations, Formation, Contact…)
- `src/assets/case-study/` — captures d'écran du projet SportConnect Congo
- `public/documents/` — diplôme et certificat (PDF, liés depuis la section Formation)
- `public/fonts/` — Fraunces, Archivo, IBM Plex Mono, auto-hébergées

## À personnaliser

- Email de contact : `ngouloubrege10@gmail.com` (dans `Hero.jsx`, `Contact.jsx`, `Footer.jsx`)
- LinkedIn : dans `Contact.jsx` et `Footer.jsx`
- Pour ajouter un "Projet 02" : dupliquer le second bloc de `Realisations.jsx` (à partir de "Projet 01")
