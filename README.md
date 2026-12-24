# Portfolio Tantely

Portfolio photographique construit avec Next.js (App Router) et Supabase.
Galerie éditoriale masonry, catalogue d'événements avec albums, bannière
de catégorie et lightbox avec navigation clavier.

## Stack

- Next.js 15 (App Router, Server + Client Components)
- TypeScript
- Tailwind CSS
- Supabase (Postgres + Storage + Auth si besoin)
- `@supabase/supabase-js`

## Démarrage

```bash
git clone <repo>
cd tantely-portfolio
npm install
cp .env.local.example .env.local   # renseigne les clés Supabase
npm run dev