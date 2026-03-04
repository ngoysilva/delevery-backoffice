# 🚀 Quick Start - Font Matter

## Vérification
```bash
npm run check-fonts
```

## Démarrage
```bash
npm run dev
```
Visitez: http://localhost:3000

## Utilisation rapide

### Tailwind
```tsx
<h1 className="font-bold">Titre</h1>
<p className="font-normal">Texte</p>
<p className="font-light">Note</p>
```

### Material-UI
```tsx
<Typography sx={{ fontWeight: 700 }}>Titre</Typography>
```

### Composants
```tsx
import { Text, Heading } from '@/app/components/Text';

<Heading level={1} weight="bold">Titre</Heading>
<Text weight="light">Texte</Text>
```

## Poids disponibles
- `font-light` (300)
- `font-normal` (400) 
- `font-medium` (500)
- `font-semibold` (600)
- `font-bold` (700)
- `font-extrabold` (800)
- `font-black` (900)

## Documentation complète
Voir [FONT_INDEX.md](./FONT_INDEX.md)
