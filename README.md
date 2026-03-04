# Template App Const

Ce projet est un template Next.js avec TypeScript, Tailwind CSS, Material-UI et la font personnalisée **Matter**.

## 🎨 Technologies installées

- **Next.js 16** - Framework React avec App Router
- **TypeScript** - Typage statique
- **Tailwind CSS v4** - Framework CSS utility-first
- **Material-UI (MUI)** - Bibliothèque de composants React
- **Matter Font** - Font personnalisée (7 variantes: Light, Regular, Medium, SemiBold, Bold, Heavy, Black)

## 📦 Installation

```bash
npm install
```

## 🔍 Vérifier les fonts

```bash
npm run check-fonts
```

## 🚀 Démarrage du serveur de développement

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📄 Pages de démonstration

- **[`/`](http://localhost:3000)** - Page d'accueil avec exemples de la font Matter et Tailwind CSS
- **[`/mui-test`](http://localhost:3000/mui-test)** - Exemples de composants Material-UI
- **[`/font-test`](http://localhost:3000/font-test)** - Test complet de toutes les variantes de la font Matter
- **[`/text-components`](http://localhost:3000/text-components)** - Composants Text et Heading personnalisés

## 🎨 Font Matter

La font personnalisée **Matter** est configurée dans toute l'application avec 7 variantes de poids :

| Poids | Nom | Classe Tailwind | Usage recommandé |
|-------|-----|----------------|------------------|
| 300 | Light | `font-light` | Texte secondaire |
| 400 | Regular | `font-normal` | Corps de texte |
| 500 | Medium | `font-medium` | Sous-titres |
| 600 | SemiBold | `font-semibold` | Titres, boutons |
| 700 | Bold | `font-bold` | Titres importants |
| 800 | Heavy | `font-extrabold` | Emphase forte |
| 900 | Black | `font-black` | Titres héros |

### Exemples d'utilisation

**Avec Tailwind CSS:**
```tsx
<h1 className="text-4xl font-bold">Titre</h1>
<p className="text-base font-normal">Texte</p>
<p className="text-sm font-light">Note</p>
```

**Avec Material-UI:**
```tsx
<Typography variant="h4" sx={{ fontWeight: 700 }}>
  Titre Bold
</Typography>
```

**Avec les composants personnalisés:**
```tsx
import { Heading, Text } from '@/app/components/Text';

<Heading level={1} weight="bold">Titre</Heading>
<Text weight="light">Texte léger</Text>
```

### 📚 Documentation complète

- **[QUICKSTART.md](./QUICKSTART.md)** - Démarrage ultra-rapide
- **[FONT_INDEX.md](./FONT_INDEX.md)** - Index de toute la documentation
- **[FONT_GUIDE.md](./FONT_GUIDE.md)** - Guide d'utilisation détaillé
- **[FONT_EXAMPLES.md](./FONT_EXAMPLES.md)** - Exemples de code copiables
- **[FONT_TECHNICAL.md](./FONT_TECHNICAL.md)** - Documentation technique
- **[INSTALLATION_SUMMARY.md](./INSTALLATION_SUMMARY.md)** - Récapitulatif de l'installation

## 📜 Scripts disponibles

- `npm run dev` - Démarre le serveur de développement
- `npm run build` - Crée une version de production
- `npm run start` - Démarre le serveur de production
- `npm run lint` - Vérifie le code avec ESLint
- `npm run check-fonts` - Vérifie que toutes les fonts Matter sont présentes

## 🏗️ Structure du projet

```
template_app_const/
├── app/
│   ├── components/
│   │   └── MuiExample.tsx
│   ├── mui-test/
│   │   └── page.tsx
│   ├── EmotionCache.tsx
│   ├── ThemeRegistry.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── package.json
└── tsconfig.json
```

## Utilisation de Material-UI

### Import de composants

```tsx
import { Button, TextField, Card } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
```

### Exemple de composant

```tsx
'use client';

import { Button, Stack } from '@mui/material';

export default function MyComponent() {
  return (
    <Stack spacing={2}>
      <Button variant="contained">Click me</Button>
      <Button variant="outlined">Outlined</Button>
    </Stack>
  );
}
```

### Personnalisation du thème

Le thème peut être personnalisé dans `app/ThemeRegistry.tsx`:

```tsx
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});
```

## En savoir plus

- [Documentation Next.js](https://nextjs.org/docs)
- [Documentation Material-UI](https://mui.com/material-ui/getting-started/)
- [Documentation Tailwind CSS](https://tailwindcss.com/docs)
