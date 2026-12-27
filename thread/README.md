# thread setup (all free)

## 1. Supabase
1. Sign up at supabase.com and create a project.
2. SQL Editor: paste all of `schema.sql`, run it once.
3. Copy the Project URL and **publishable** key (Connect button, or Settings > API Keys) into the top of `embed.js`.
   Never put a secret or service_role key in any of these files.

## 2. Put the site online (GitHub Pages)
1. Make a public GitHub repo and upload these files to its root.
2. Repo Settings > Pages > Deploy from a branch > `main`, `/ (root)`.
3. Note your address, e.g. `https://you.github.io/thread/`.

## 3. GitHub sign-in
1. In Supabase: Authentication > Sign In / Providers > GitHub. Copy the callback URL shown
   (`https://YOUR-PROJECT.supabase.co/auth/v1/callback`).
2. In GitHub: your avatar > Settings > Developer settings > OAuth Apps > New OAuth App.
   - Homepage URL: your Pages address
   - Authorization callback URL: the Supabase callback URL
3. Register, then "Generate a new client secret".
4. Paste the Client ID and secret into the Supabase GitHub provider, enable it, save.
   The secret goes only there.
5. Supabase > Authentication > URL Configuration:
   - Site URL: your Pages address
   - Redirect URLs: `https://you.github.io/thread/dashboard.html`
     (for local testing also `http://localhost:3000/dashboard.html`)
6. Turn the Email provider off, so GitHub is the only way in.

## Test
Local: `python3 -m http.server 3000`, then open http://localhost:3000.
Sign in, create a thread, copy the snippet into any page.

## Logo
`github.svg` isn't included: download the white mark from GitHub's official logos page
and save it under that name next to `index.html`.

## Good to know
- Thread data is public to anyone with the code.
- Free projects pause after about a week without activity; restore from the Supabase dashboard.
- There's no per-visitor rate limit, so heavy traffic or abuse can use up your free quota.
