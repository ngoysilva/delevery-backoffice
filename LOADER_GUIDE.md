# 🔄 Guide d'utilisation du ThreeDotsLoader

## 📚 Vue d'ensemble

Le `ThreeDotsLoader` est un composant de chargement élégant avec effet de portal qui peut être utilisé partout dans votre application.

## 🎯 Solutions disponibles

### Solution 1 : Hook `usePageLoading` + `PageLoader` (RECOMMANDÉ ⭐)

**Avantages:**
- ✅ Simple à utiliser
- ✅ Délai de chargement configurable
- ✅ Gestion automatique de l'état
- ✅ Parfait pour les pages complètes

**Utilisation:**

```tsx
import { usePageLoading } from '@/app/hooks';
import PageLoader from '@/app/components/PageLoader';
import MainLayout from '@/app/components/MainLayout';

export default function MaPage() {
  // Le loader s'affiche automatiquement pendant 600ms
  const { isLoading } = usePageLoading(true, 600);

  return (
    <PageLoader loading={isLoading} message="Chargement...">
      <MainLayout>
        {/* Contenu de votre page */}
      </MainLayout>
    </PageLoader>
  );
}
```

**Paramètres du hook:**
- `initialLoading` (boolean): État initial (défaut: `true`)
- `delay` (number): Délai en ms avant de masquer le loader (défaut: `500`)

---

### Solution 2 : Utilisation directe de `ThreeDotsLoader`

**Quand l'utiliser:**
- Pour des actions spécifiques (soumission de formulaire, appel API)
- Quand vous avez besoin de contrôler manuellement l'état

**Utilisation:**

```tsx
import { useState } from 'react';
import ThreeDotsLoader from '@/app/components/ThreeDotsLoader';

export default function MonComposant() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await submitForm();
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ThreeDotsLoader open={loading} message="Envoi en cours..." />
      <button onClick={handleSubmit}>Envoyer</button>
    </>
  );
}
```

---

### Solution 3 : Avec appels API

**Pour les hooks avec données asynchrones:**

```tsx
'use client';

import { useState, useEffect } from 'react';
import { usePageLoading } from '@/app/hooks';
import PageLoader from '@/app/components/PageLoader';
import { countriesApi } from '@/app/lib/api';

export default function PaysPage() {
  const [countries, setCountries] = useState([]);
  const { isLoading, stopLoading } = usePageLoading(true, 0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await countriesApi.getAll();
        setCountries(data);
      } finally {
        stopLoading();
      }
    };
    fetchData();
  }, [stopLoading]);

  return (
    <PageLoader loading={isLoading} message="Chargement des pays...">
      <MainLayout>
        {/* Affichage des pays */}
      </MainLayout>
    </PageLoader>
  );
}
```

---

## 📝 Exemples d'intégration pour chaque page

### Dashboard
```tsx
import { usePageLoading } from '@/app/hooks';
import PageLoader from '@/app/components/PageLoader';

export default function DashboardPage() {
  const { isLoading } = usePageLoading(true, 800);
  
  return (
    <PageLoader loading={isLoading} message="Chargement du dashboard...">
      {/* Contenu */}
    </PageLoader>
  );
}
```

### Forfaits
```tsx
export default function ForfaitsPage() {
  const { isLoading } = usePageLoading(true, 600);
  
  return (
    <PageLoader loading={isLoading} message="Chargement des forfaits...">
      {/* Contenu */}
    </PageLoader>
  );
}
```

### Settings
```tsx
export default function SettingsPage() {
  const { isLoading } = usePageLoading(true, 500);
  
  return (
    <PageLoader loading={isLoading} message="Chargement des paramètres...">
      {/* Contenu */}
    </PageLoader>
  );
}
```

### Support
```tsx
export default function SupportPage() {
  const { isLoading } = usePageLoading(true, 700);
  
  return (
    <PageLoader loading={isLoading} message="Chargement du support...">
      {/* Contenu */}
    </PageLoader>
  );
}
```

### KYC
```tsx
export default function KYCPage() {
  const { isLoading } = usePageLoading(true, 600);
  
  return (
    <PageLoader loading={isLoading} message="Vérification en cours...">
      {/* Contenu */}
    </PageLoader>
  );
}
```

---

## 🎨 Personnalisation des messages

Messages suggérés selon le contexte:

| Page/Action | Message suggéré |
|------------|-----------------|
| Dashboard | "Chargement du dashboard..." |
| Forfaits | "Chargement des forfaits..." |
| Pays | "Chargement des pays..." |
| Settings | "Chargement des paramètres..." |
| KYC | "Vérification en cours..." |
| Support | "Chargement du support..." |
| eSIM | "Chargement des eSIM..." |
| Commandes | "Chargement des commandes..." |
| Soumission formulaire | "Envoi en cours..." |
| Suppression | "Suppression en cours..." |
| Sauvegarde | "Sauvegarde en cours..." |
| Téléchargement | "Téléchargement en cours..." |

---

## ⚙️ Configuration avancée

### Délais recommandés selon le type de page

```tsx
// Page simple avec peu de données
const { isLoading } = usePageLoading(true, 300);

// Page moyenne avec données
const { isLoading } = usePageLoading(true, 500);

// Page complexe avec beaucoup de données
const { isLoading } = usePageLoading(true, 800);

// Appels API (pas de délai fixe)
const { isLoading, stopLoading } = usePageLoading(true, 0);
// Appeler stopLoading() quand les données arrivent
```

### Contrôle manuel du loader

```tsx
const { isLoading, startLoading, stopLoading } = usePageLoading(false);

// Démarrer manuellement
const handleAction = async () => {
  startLoading();
  await doSomething();
  stopLoading();
};
```

---

## 🎯 Bonnes pratiques

### ✅ À FAIRE

1. **Utiliser `PageLoader` pour les pages entières**
   ```tsx
   <PageLoader loading={isLoading}>
     <MainLayout>...</MainLayout>
   </PageLoader>
   ```

2. **Messages descriptifs**
   ```tsx
   message="Chargement des données..."
   ```

3. **Délais appropriés**
   - Rapide: 300-500ms
   - Normal: 500-700ms
   - Complexe: 700-1000ms

### ❌ À ÉVITER

1. **Ne pas imbriquer plusieurs loaders**
   ```tsx
   // ❌ MAUVAIS
   <PageLoader loading={isLoading1}>
     <PageLoader loading={isLoading2}>
       ...
     </PageLoader>
   </PageLoader>
   ```

2. **Délais trop courts ou trop longs**
   ```tsx
   // ❌ Trop court (effet flash)
   usePageLoading(true, 50);
   
   // ❌ Trop long (frustrant)
   usePageLoading(true, 3000);
   ```

3. **Oublier de stopper le loader**
   ```tsx
   // ❌ MAUVAIS
   const { stopLoading } = usePageLoading(true, 0);
   fetchData(); // Oubli d'appeler stopLoading()
   
   // ✅ BON
   const { stopLoading } = usePageLoading(true, 0);
   fetchData().finally(() => stopLoading());
   ```

---

## 🔧 Dépannage

### Le loader ne s'affiche pas

**Vérifiez:**
1. L'état `loading` est bien à `true`
2. Le composant est bien dans une page client (`'use client'`)
3. Le `PageLoader` enveloppe bien votre contenu

### Le loader reste affiché indéfiniment

**Solutions:**
1. Vérifiez que `stopLoading()` est bien appelé
2. Ajoutez un délai fixe comme fallback
3. Vérifiez les erreurs dans la console

### Effet "flash" désagréable

**Solution:** Augmenter le délai minimal
```tsx
// Au lieu de
usePageLoading(true, 100);

// Essayez
usePageLoading(true, 500);
```

---

## 📦 Fichiers créés

- ✅ `app/hooks/usePageLoading.ts` - Hook personnalisé
- ✅ `app/components/PageLoader.tsx` - Wrapper component
- ✅ `app/components/ThreeDotsLoader.tsx` - Composant loader (existant)

---

## 🚀 Résumé rapide

**Pour une nouvelle page:**
```tsx
import { usePageLoading } from '@/app/hooks';
import PageLoader from '@/app/components/PageLoader';

export default function NouvellePage() {
  const { isLoading } = usePageLoading(true, 600);
  
  return (
    <PageLoader loading={isLoading} message="Chargement...">
      <MainLayout>
        {/* Votre contenu */}
      </MainLayout>
    </PageLoader>
  );
}
```

**Pour une action spécifique:**
```tsx
const [loading, setLoading] = useState(false);

const handleAction = async () => {
  setLoading(true);
  await action();
  setLoading(false);
};

return <ThreeDotsLoader open={loading} message="Action en cours..." />;
```

---

**Votre loader est maintenant prêt à être utilisé partout ! 🎉**
