# Architecture de l'Application

## Structure des fichiers

```
app/
├── components/
│   ├── MainLayout.tsx     → Orchestrateur principal
│   ├── Sidebar.tsx        → Navigation latérale
│   ├── Navbar.tsx         → Barre supérieure
│   ├── MuiExample.tsx     → Exemples MUI
│   ├── Text.tsx           → Composants typographiques
│   ├── index.ts           → Exports
│   └── README.md          → Documentation détaillée
│
├── dashboard/page.tsx     → Page dashboard
├── users/page.tsx         → Page utilisateurs
├── settings/page.tsx      → Page paramètres
├── stats/page.tsx         → Page statistiques
│
├── globals.css            → Styles globaux + Font Matter
├── layout.tsx             → Root layout Next.js
├── ThemeRegistry.tsx      → Configuration MUI theme
├── EmotionCache.tsx       → Cache SSR
└── page.tsx               → Page d'accueil
```

## Hiérarchie des composants

```
layout.tsx (Root)
└── ThemeRegistry
    └── MainLayout (pour chaque page)
        ├── Navbar
        │   ├── MenuIcon (mobile)
        │   ├── Titre
        │   └── Actions (notifications, profil)
        │
        ├── Sidebar
        │   ├── Logo/Brand
        │   ├── Menu Items
        │   │   ├── Accueil
        │   │   ├── Dashboard
        │   │   ├── Utilisateurs
        │   │   ├── Statistiques
        │   │   └── Paramètres
        │   └── Profil utilisateur
        │
        └── Content Area
            └── {children} (contenu de la page)
```

## Flux de données

```
MainLayout
    ├── État: mobileOpen (boolean)
    │
    ├──► Navbar
    │    └── onMenuClick() → Toggle mobileOpen
    │
    └──► Sidebar
         ├── Props: mobileOpen
         └── onClose() → Ferme le drawer mobile
```

## Responsive Behavior

### Mobile (< 900px)
```
┌──────────────────────┐
│  [☰] Navbar          │ ← Navbar fixe en haut
├──────────────────────┤
│                      │
│   Content Area       │ ← Pleine largeur
│                      │
│                      │
└──────────────────────┘

Quand [☰] cliqué:
┌──────────────────────┐
│ Sidebar │ Navbar     │ ← Overlay
├─────────┤            │
│ Menu    │ Content    │
│ Items   │            │
│         │            │
└─────────┴────────────┘
```

### Desktop (≥ 900px)
```
┌─────────┬──────────────────────┐
│ Sidebar │  Navbar              │ ← Navbar décalée
├─────────┼──────────────────────┤
│  Logo   │                      │
│         │   Content Area       │
│  Menu   │                      │
│  Items  │                      │
│         │                      │
│  User   │                      │
└─────────┴──────────────────────┘
  280px        Reste de l'écran
```

## Customisation rapide

### 1. Changer les couleurs du Navbar
```tsx
// app/components/Navbar.tsx
<AppBar
  sx={{
    bgcolor: 'primary.main',  // Fond bleu
    color: 'white',           // Texte blanc
  }}
>
```

### 2. Ajouter un item de menu
```tsx
// app/components/Sidebar.tsx
import NewIcon from '@mui/icons-material/New';

const menuItems = [
  // ... items existants
  { text: 'Nouveau', icon: <NewIcon />, href: '/nouveau' },
];
```

### 3. Modifier la largeur du Sidebar
```tsx
// app/components/Sidebar.tsx
const DRAWER_WIDTH = 300; // Au lieu de 280
```

### 4. Changer le logo
```tsx
// app/components/Sidebar.tsx
<Typography sx={{ fontWeight: 900, color: 'white', fontSize: '1.5rem' }}>
  LOGO
</Typography>
```

## Pages disponibles

| Route | Description | Composants principaux |
|-------|-------------|----------------------|
| `/` | Accueil avec dashboard | Cards, Grid, Stats |
| `/dashboard` | Dashboard graphiques | Grid, placeholders |
| `/users` | Liste utilisateurs | Table, Avatar, Chip |
| `/settings` | Paramètres | TextField, Switch |
| `/stats` | Statistiques | LinearProgress, Grid |

## Technologies utilisées

- **Next.js 16** - App Router
- **Material-UI 7** - Composants UI
- **Emotion** - CSS-in-JS
- **TypeScript** - Typage
- **Font Matter** - Typographie personnalisée

## Prochaines étapes

1. **Navigation fonctionnelle**
   - Ajouter `useRouter` pour la navigation
   - Gérer l'état actif du menu

2. **Authentification**
   - Ajouter un système d'auth
   - Protéger les routes

3. **État global**
   - Implémenter Context/Zustand
   - Gérer les données utilisateur

4. **API Integration**
   - Connexion au backend
   - Gestion des données réelles
