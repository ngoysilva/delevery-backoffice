# 🎯 Guide simple d'utilisation du ThreeDotsLoader

## ✅ Fichiers créés pour vous

1. **`app/hooks/usePageLoading.ts`** - Hook personnalisé
2. **`app/components/PageLoader.tsx`** - Composant wrapper
3. **`app/components/ThreeDotsLoader.tsx`** - Loader (personnalisé pour transparence)

## 🎨 Design - Loader transparent par-dessus l'application

Le loader s'affiche **par-dessus** votre application avec :
- ✅ Background légèrement transparent (`bg-black/20`)
- ✅ Léger blur (`backdrop-blur-[1px]`)
- ✅ On voit la sidebar, navbar, et tout le contenu derrière
- ✅ Interface élégante et moderne

## 🚀 Utilisation ultra-simple

### Pour n'importe quelle page :

```tsx
'use client';

import { useState } from 'react';
import ThreeDotsLoader from '../components/ThreeDotsLoader';
import MainLayout from '../components/MainLayout';

export default function MaPage() {
  const [loading, setLoading] = useState(true);

  // Simule un chargement de 1 seconde
  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  return (
    <>
      <ThreeDotsLoader open={loading} message="Chargement..." />
      <MainLayout>
        {/* Votre contenu visible en arrière-plan */}
      </MainLayout>
    </>
  );
}
```

### Encore plus simple avec le hook :

```tsx
'use client';

import { usePageLoading } from '@/app/hooks';
import ThreeDotsLoader from '../components/ThreeDotsLoader';
import MainLayout from '../components/MainLayout';

export default function MaPage() {
  const { isLoading } = usePageLoading(true, 800);

  return (
    <>
      {/* Loader s'affiche PAR-DESSUS l'application */}
      <ThreeDotsLoader open={isLoading} message="Chargement..." />
      
      {/* Votre contenu TOUJOURS visible en transparence */}
      <MainLayout>
        {/* Sidebar, Navbar, tableau, etc. visibles derrière */}
      </MainLayout>
    </>
  );
}
```

## 🎨 Personnalisation de la transparence

Si vous voulez ajuster la transparence, modifiez dans `ThreeDotsLoader.tsx` :

```tsx
// Plus transparent (plus visible)
bg-black/10  // 10% d'opacité

// Moyennement transparent (actuel)
bg-black/20  // 20% d'opacité

// Moins transparent (plus sombre)
bg-black/40  // 40% d'opacité
```

## 🎨 Messages personnalisés selon la page

```tsx
// Dashboard
<ThreeDotsLoader open={isLoading} message="Chargement du dashboard..." />

// Forfaits
<ThreeDotsLoader open={isLoading} message="Chargement des forfaits..." />

// Settings
<ThreeDotsLoader open={isLoading} message="Chargement des paramètres..." />

// Support
<ThreeDotsLoader open={isLoading} message="Chargement du support..." />
```

## 📋 Template prêt à l'emploi

Copiez-collez ceci dans n'importe quelle page :

```tsx
'use client';

import { usePageLoading } from '@/app/hooks';
import ThreeDotsLoader from '../components/ThreeDotsLoader';
import MainLayout from '../components/MainLayout';

export default function NouvellePage() {
  // Délai: 600ms = rapide, 1000ms = normal
  const { isLoading } = usePageLoading(true, 600);

  return (
    <>
      <ThreeDotsLoader 
        open={isLoading} 
        message="Chargement de la page..." 
      />
      <MainLayout>
        <div>
          {/* Votre contenu ici */}
        </div>
      </MainLayout>
    </>
  );
}
```

## ⚡ C'est tout !

Pas besoin de `PageLoader`, utilisez directement `ThreeDotsLoader` avec le hook `usePageLoading`.

## 🎨 Aperçu visuel

```
┌─────────────────────────────────────┐
│  Sidebar  │  Navbar                 │  ← Visible en transparence
├───────────┼─────────────────────────┤
│  Menu     │                         │
│  Items    │  [Loader avec points]   │  ← Loader par-dessus
│           │  "Chargement..."        │
│           │                         │
│  User     │  Tableau, cards, etc.   │  ← Tout visible derrière
└───────────┴─────────────────────────┘
     ↑              ↑
  Visible     Visible avec 
            overlay transparent
```

**Effet** : 
- Background noir à 20% d'opacité (`bg-black/20`)
- Léger flou de 1px (`backdrop-blur-[1px]`)
- Loader centré avec fond blanc
- Tout le reste de l'app visible en arrière-plan

## 🎯 Ajuster la visibilité

Dans `ThreeDotsLoader.tsx`, ligne 36-37 :

```tsx
// Plus l'app est visible
className="fixed inset-0 bg-black/10 backdrop-blur-[1px]"

// Équilibre (actuel)
className="fixed inset-0 bg-black/20 backdrop-blur-[1px]"

// App moins visible
className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
```

Simple et efficace ! 🎉
