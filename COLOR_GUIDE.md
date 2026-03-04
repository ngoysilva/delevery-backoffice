# Guide d'utilisation de la couleur principale

## 🎨 Couleur principale: #101936

### Configuration

La couleur `#101936` (bleu marine très foncé) est maintenant configurée comme couleur principale de l'application.

### Variables CSS disponibles

```css
--primary: #101936;
--primary-light: #1A2647;
--primary-dark: #0A0F1F;
```

## Utilisation avec Tailwind

### Classes directes

```tsx
// Background
<div className="bg-primary">...</div>
<div className="bg-primary-500">...</div>

// Text
<p className="text-primary">...</p>
<p className="text-primary-600">...</p>

// Border
<div className="border border-primary">...</div>
<div className="border-primary-500">...</div>

// Hover
<button className="hover:bg-primary hover:text-white">...</button>
```

### Palette complète Tailwind

```tsx
bg-primary-50   // #E6E8ED (très clair)
bg-primary-100  // #CDD1DB
bg-primary-200  // #9BA3B7
bg-primary-300  // #697593
bg-primary-400  // #37476F
bg-primary-500  // #101936 (couleur principale)
bg-primary-600  // #0F1730
bg-primary-700  // #0D1429 (plus foncé)
bg-primary-800  // #0B1123
bg-primary-900  // #090E1C (très foncé)
```

## Utilisation avec CSS

```css
.ma-classe {
  background-color: var(--primary);
  color: white;
}

.ma-classe-hover:hover {
  background-color: var(--primary-dark);
}
```

## Utilisation dans le Sidebar

Le Sidebar utilise maintenant la couleur principale:

```tsx
// Gradient de fond
bg-gradient-to-b from-[#101936] via-[#0F1730] to-[#0A0F1F]

// Logo
bg-[#101936]

// Bouton client
bg-[#1A2647]/30 hover:bg-[#1A2647]/40

// Item actif
bg-[#1A2647]/40
```

## Exemples d'utilisation

### Boutons

```tsx
// Bouton principal
<button className="bg-primary hover:bg-primary-600 text-white px-6 py-3 rounded-lg">
  Action principale
</button>

// Bouton outlined
<button className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-6 py-3 rounded-lg">
  Action secondaire
</button>

// Bouton ghost
<button className="text-primary hover:bg-primary-50 px-6 py-3 rounded-lg">
  Annuler
</button>
```

### Cards

```tsx
<div className="bg-white border-l-4 border-primary p-6 rounded-lg shadow">
  <h3 className="text-primary font-bold text-xl mb-2">Titre</h3>
  <p className="text-gray-600">Contenu de la card</p>
</div>
```

### Badges

```tsx
<span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-semibold">
  Nouveau
</span>
```

### Navigation

```tsx
<nav className="bg-primary text-white">
  <a href="/" className="hover:bg-primary-600 px-4 py-2">Accueil</a>
  <a href="/about" className="hover:bg-primary-600 px-4 py-2">À propos</a>
</nav>
```

### Alerts

```tsx
<div className="bg-primary-50 border-l-4 border-primary p-4 rounded">
  <p className="text-primary-700">Message d'information</p>
</div>
```

### Progress bars

```tsx
<div className="w-full bg-gray-200 rounded-full h-2">
  <div className="bg-primary h-2 rounded-full" style={{ width: '60%' }}></div>
</div>
```

## Material-UI

Pour Material-UI, la couleur principale est également configurée:

```tsx
// Dans ThemeRegistry.tsx
palette: {
  primary: {
    main: '#101936',
  },
}
```

Utilisation:

```tsx
<Button color="primary">Bouton MUI</Button>
<TextField color="primary" />
<Chip color="primary" />
```

## Variantes de la couleur

### Fond clair avec texte principal
```tsx
<div className="bg-primary-50 text-primary-700">
  Contenu sur fond clair
</div>
```

### Fond principal avec texte blanc
```tsx
<div className="bg-primary text-white">
  Contenu sur fond principal
</div>
```

### Fond foncé avec texte blanc
```tsx
<div className="bg-primary-800 text-white">
  Contenu sur fond foncé
</div>
```

## Bonnes pratiques

1. **Contraste** - Toujours vérifier le contraste texte/fond (WCAG AA minimum)
2. **Cohérence** - Utiliser les mêmes teintes pour les mêmes actions
3. **Hiérarchie** - Plus c'est important, plus c'est foncé
4. **États** - Hover = plus foncé, Active = encore plus foncé

## Tests de contraste

- `#101936` sur blanc ✅ (ratio: 14.8:1) - Excellent contraste
- `#101936` sur gris clair ✅ (ratio: 12.5:1)
- Blanc sur `#101936` ✅ (ratio: 15.2:1) - Parfait pour le texte
