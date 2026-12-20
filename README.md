# CosmicFusion STUDIOS — Website starter

A custom, responsive, multi-page static website for a Five-founder independent game studio. It uses HTML, CSS and vanilla JavaScript. No paid framework, database, build step, external font, third-party image or API is required.

## Included
- `index.html` — studio landing page, game concepts, services, team, mini-game and contact section
- `styles.css` — responsive visual system and mobile navigation
- `script.js` — navigation, email-app contact form and playable canvas mini-game
- `privacy.html` and `terms.html` — starter policy pages that must be reviewed and customized
- `assets/CosmicFusion.vsg` — custom CosmicFusion

## Before launch — customize these items
1. Confirm your actual studio/company name. “CosmicFusion STUDIOS” is a temporary creative name in this starter.
2. Replace every instance of `cfstudio007@gmail.com` with an email address you control (search all files).
3. Replace the six “Founder 01” etc. names, roles and bios with the founders' approved public details. Add photos only with consent.
4. Replace the sample game concepts, statuses and artwork with your actual projects. The three game titles are fictional presentation concepts.
5. Add official social links, company registration details (if registered), and any real contact/press details.
6. Review the Privacy and Terms pages for your actual data practices and legal requirements. The supplied text is a starting template, not legal advice.
7. Test all links and the contact email on desktop and mobile.

## Run locally
Open `index.html` in a modern browser. For a local web server, run from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Free public hosting (GitHub Pages)
1. Create a free GitHub account at `https://github.com/`.
2. Create a **public** repository named `CosmicFusion-studios` (or your chosen studio name).
3. Upload the contents of this folder to the repository root. Ensure `index.html` is in the root, not nested inside another folder.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. Wait for the Pages deployment to complete. GitHub will show your public URL, usually `https://Preetham00.github.io/CosmicFusion-studios/`.
7. Open the URL on a phone and desktop. Recheck all links after deployment.

GitHub Pages is free for eligible public repositories. Availability and product limits are controlled by GitHub and can change. A free subdomain is provided; a custom `.com` domain is normally paid.

## Other free static hosting options
- Cloudflare Pages: create a project from your Git repository and use its free `pages.dev` subdomain.
- Netlify: deploy the folder or connect a repository and use its free `netlify.app` subdomain (plan limits apply).

Choose one host; do not upload secrets or private founder information to a public repository.

## Security and maintenance
- This is a static site: it has no server-side login, database or admin panel. To update content, edit the HTML files and redeploy.
- Keep your GitHub account protected with a unique password and two-factor authentication.
- Do not put API keys, passwords, private documents or personal phone numbers in public source files.
- Use HTTPS provided by the host; do not disable it.
- Review the host's plan limits and privacy terms.
- Test the contact email periodically. The contact form opens the visitor's email client; it does not send or store messages itself.
- Keep privacy and terms pages aligned with actual analytics, cookies, email and hosting practices.
- Check mobile layout, accessibility, spelling and links before every major release.

## Important launch note
This package is ready to preview and deploy as a static starter, but it is not yet a verified public website. You must create the hosting account/repository and complete the customization checklist. A free host cannot provide a guaranteed custom `.com` domain at zero cost.
