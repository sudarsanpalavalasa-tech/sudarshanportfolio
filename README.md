# Sudarshan Palavalasa — Portfolio

## Run locally
    npm install
    npm run dev

## Status
| Area | State |
|---|---|
| Public sections, project pages, themes, particle hero | Built |
| GitHub repository list | Built; needs a live check |
| Database schema, RLS, storage buckets | Written, not yet run on Supabase |
| Contact form | Opens the visitor's email app; no server saving yet |
| Admin dashboard, auth, uploads, email, CAPTCHA, analytics | Not built |
| Tailwind, Framer Motion, Lucide | Not used yet (CSS stands in) |
| Sitemap, robots, canonical, structured data, tests | Not built |

Content lives in `data.ts`. Edit it to fill the placeholders.

## Supabase setup (when ready)
1. Create a project, then run `001_init.sql` in the SQL editor.
2. Turn off public sign-ups in Authentication settings.
3. Create your user in Authentication, then run:
   `insert into public.admin_users select id from auth.users where email = 'sudarsanpalavalasa@gmail.com';`

## Deploy
Push to GitHub, import the repository in Vercel (framework: Vite), deploy.

All files sit in one folder so they can be uploaded to GitHub from any device.
