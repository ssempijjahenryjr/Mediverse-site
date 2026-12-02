# Centripack Oxycyclone — Team Mediverse
Run: `npm i && npm run dev` · Build: `npm run build` (output `dist`).
**Assets:** put `public/team.jpg` (home background team photo) and `public/logos/makerere.png`, `makbme.png`, `mediverse.png`. Missing files fall back to text chips; you can also upload them in Edit Mode.
**Admin:** go to `/author-studio-portal`. Username `mediverse-admin`, password `PASSWORD` (override with `VITE_ADMIN_USERNAME` / `VITE_ADMIN_PASSWORD` in Vercel). Client-side only: a deterrent, visible in the JS bundle. Change before sharing.
**Publishing edits (no Supabase):** edits autosave in your own browser. Click **Export .ts**, overwrite `src/data.ts`, commit, push; Vercel redeploys for everyone.
**Vercel:** import repo, preset Vite, build `npm run build`, output `dist`. `vercel.json` handles nested-route refreshes.
