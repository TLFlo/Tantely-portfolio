
### `AGENTS.md`

```markdown
# AGENTS.md

Guide pour les agents (IA ou humains) qui contribuent à ce projet.

## Philosophie

Ce projet est **vibecodé** : on itère vite, on garde le code lisible, on
préfère la clarté à l'abstraction. Pas de sur-ingénierie, pas de librairie
inutile. Si un composant fait 200 lignes et qu'il est lisible, c'est OK.

## Règles d'or

1. **Ne casse pas l'existant.** Avant de modifier un composant, vérifie qui
   l'utilise (`grep` dans `components/` et `app/`).
2. **Types d'abord.** Toute nouvelle table ou colonne Supabase doit être
   suivie d'une régénération des types (`lib/database.types.ts`). Pas de
   `as any` sauf en dépannage temporaire.
3. **Server vs Client.** Par défaut : Server Component. Ajoute `'use client'`
   seulement si tu as besoin de `useState`, `useEffect`, d'événements ou
   d'API navigateur.
4. **Images.** Toujours `next/image`. Fournis `sizes` cohérent avec le layout.
   Pour les images non optimisables (lightbox), `img` natif est toléré.
5. **Pas de console.log en prod.** Les logs de debug doivent être retirés
   avant commit.
6. **Tailwind only.** Pas de CSS modules, pas de styled-components. Si une
   valeur est répétée 3+ fois, ajoute-la dans `tailwind.config`.
7. **Accessibilité.** Boutons avec `aria-label`, lightbox avec `role="dialog"`
   et `aria-modal`, navigation clavier (Esc, ←, →).

## Structure des fichiers

- `app/` : routes et layouts Next.js
- `components/` : composants réutilisables (un fichier = un composant)
- `lib/` : clients, utilitaires, types générés
- `types/` : types manuels (à terme, tout doit venir de `lib/database.types.ts`)

## Supabase

### Requêtes

- Client navigateur : `import { supabase } from '@/lib/supabase'`
- Client serveur : `import { createClient } from '@/lib/supabase/server'`

### Relations ambiguës

Quand deux tables sont liées par plusieurs FK, PostgREST exige un hint :

```ts
.select(`
  cover:media!events_cover_photo_id_fkey(media_url, title),
  photos:media!media_event_id_fkey(count)
`)