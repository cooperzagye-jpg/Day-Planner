# 📅 Day Planner

Application web de productivité pour planifier votre journée heure par heure, avec export PDF paysage.

---

## 🚀 Installation & lancement

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev

# 3. Ouvrir dans le navigateur
# → http://localhost:3000
```

### Build production
```bash
npm run build
npm start
```

---

## 🗂️ Architecture du projet

```
day-planner/
├── app/
│   ├── layout.tsx          ← Root layout (métadonnées, polices)
│   └── page.tsx            ← Page principale — orchestre toute l'app
│
├── components/
│   ├── Header.tsx          ← Barre supérieure (navigation date, actions)
│   ├── StatsBar.tsx        ← Bandeau statistiques de la journée
│   ├── Timeline.tsx        ← Vue agenda heure par heure
│   ├── TaskCard.tsx        ← Carte d'une tâche individuelle
│   ├── TaskModal.tsx       ← Formulaire création / édition de tâche
│   ├── DeleteConfirmModal.tsx ← Confirmation suppression
│   └── Toast.tsx           ← Système de notifications (hook + composants)
│
├── lib/
│   ├── types.ts            ← Définitions TypeScript (Task, Priority…)
│   ├── constants.ts        ← Constantes, config priorités, données démo
│   ├── utils.ts            ← Fonctions utilitaires (temps, stats, storage)
│   ├── usePlanner.ts       ← Hook principal (useReducer + localStorage)
│   └── exportPDF.ts        ← Génération PDF avec jsPDF + autoTable
│
├── styles/
│   └── globals.css         ← Variables CSS, base, composants, animations
│
├── public/
│   └── favicon.svg
│
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## ✨ Fonctionnalités

### Gestion des tâches
- ✅ **Ajouter** une tâche via le bouton header ou en cliquant sur un créneau horaire vide
- ✅ **Modifier** en cliquant sur l'icône crayon au survol d'une tâche
- ✅ **Supprimer** avec confirmation modale (pas de `window.confirm` natif)
- ✅ **Champs** : titre, heure début/fin, priorité (faible/moyen/élevé), description
- ✅ **Tri automatique** par heure de début

### Interface
- ✅ Vue **timeline** 6h → 23h style agenda
- ✅ **Code couleur** par priorité (vert / orange / rouge)
- ✅ Indicateur **"En cours"** sur la tâche active en temps réel
- ✅ Design **editorial minimaliste** (Playfair Display + DM Sans)
- ✅ Animations fluides (slide-in, modal bounce)
- ✅ **Notifications Toast** pour chaque action

### Navigation temporelle
- ✅ Boutons **←/→** pour naviguer jour par jour
- ✅ **Date picker** natif intégré
- ✅ Raccourci **"Aujourd'hui"** si on n'est pas sur la date du jour
- ✅ Chaque journée a ses propres tâches, indépendantes

### Persistance
- ✅ Sauvegarde **automatique** dans `localStorage` à chaque changement
- ✅ **Données démo** pré-chargées au premier lancement (aujourd'hui)
- ✅ Zéro backend — 100% local

### Export PDF
- ✅ Format **A4 paysage** — optimisé impression
- ✅ En-tête avec titre, date, statistiques et légende priorités
- ✅ Tableau structuré : horaire | tâche | description | priorité | durée
- ✅ **Code couleur** priorité dans le PDF (cellule colorée)
- ✅ Barre accent gauche par ligne selon la priorité
- ✅ Pied de page : date d'export + pagination
- ✅ Fichier nommé `planning-YYYY-MM-DD.pdf`

---

## ⌨️ Raccourcis clavier

| Raccourci | Action |
|-----------|--------|
| `⌘ + Entrée` (dans le modal) | Sauvegarder la tâche |
| `Échap` | Fermer le modal |

---

## 📦 Dépendances principales

| Package | Rôle |
|---------|------|
| `next` 14 | Framework React (App Router) |
| `jspdf` | Génération PDF côté client |
| `jspdf-autotable` | Tableau formaté dans le PDF |
| `lucide-react` | Icônes SVG légères |
| `tailwindcss` | Utilitaires CSS (layout/spacing) |

---

## 🎨 Système de design

### Palette
- **Encre** `#0f0e0d` — textes principaux
- **Papier** `#faf8f5` — fond de page
- **Accent doré** `#c8a96e` — mise en valeur, heure active
- **Priorité haute** `#f43f5e` — rouge rose
- **Priorité moyenne** `#fb923c` — orange
- **Priorité faible** `#4ade80` — vert

### Typographie
- **Playfair Display** — titres (serif élégant)
- **DM Sans** — corps de texte (sans-serif moderne)
- **DM Mono** — horodatages et valeurs numériques

---

## 💡 Comment fonctionne l'export PDF

1. Clic sur **"Export PDF"** dans le header
2. Import dynamique de `jsPDF` + `jspdf-autotable` (évite les erreurs SSR)
3. Création d'un document A4 paysage
4. Dessin de l'**en-tête** (fond sombre, titre, date, stats, légende couleurs)
5. Rendu du **tableau** via `autoTable` avec callback `didDrawCell` pour colorier les cellules de priorité et ajouter la barre latérale
6. Ajout du **pied de page** (date d'export, numéro de page)
7. `doc.save('planning-YYYY-MM-DD.pdf')` → téléchargement immédiat

---

## 🔧 Personnalisation

- **Heures affichées** : modifier `TIMELINE_HOURS` dans `lib/constants.ts`
- **Données démo** : modifier `DEMO_TASKS` dans `lib/constants.ts`
- **Couleurs priorité** : modifier `PRIORITY_CONFIG` dans `lib/constants.ts`
- **Clé localStorage** : modifier `STORAGE_KEY` dans `lib/constants.ts`
