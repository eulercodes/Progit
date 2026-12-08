# Publishing progit on GitHub Pages

You have two ways to publish. Pick one.

## Option A: GitHub Actions (recommended)

This repository already contains `.github/workflows/pages.yml`.

1. Create a repository on GitHub, for example `Progit`. It can be public or private. Private repositories need a paid plan for Pages.
2. From this folder:

   ```bash
   git init -b main
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/eulercodes/Progit.git
   git push -u origin main
   ```

3. On GitHub, open **Settings > Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and wait for **Deploy to GitHub Pages** to finish. If it did not start, open it and press **Run workflow**.
5. Open the URL shown in the workflow summary: `https://eulercodes.github.io/Progit/`.

Every push to `main` redeploys the site.

## Option B: Deploy from a branch

1. Delete `.github/workflows/pages.yml`, commit, and push.
2. Open **Settings > Pages**. Set **Source** to **Deploy from a branch**.
3. Choose branch `main` and folder `/ (root)`, then press **Save**.
4. Wait a minute or two. The URL appears at the top of the Pages settings.

The `.nojekyll` file in the root tells GitHub not to process the site with Jekyll, which is what you want for plain HTML.

## Custom domain (optional)

1. In **Settings > Pages**, enter your domain under **Custom domain** and save.
2. At your DNS provider, add a `CNAME` record for `www` pointing to `eulercodes.github.io`, or `A` records for the apex domain using the addresses listed in the GitHub Pages documentation.
3. Once the check passes, tick **Enforce HTTPS**.

## Troubleshooting

**The page is a 404.** Pages can take a few minutes on the first deploy. Confirm the source setting in step 3 and that `index.html` is in the repository root, not in a subfolder.

**The workflow fails at "Deploy".** Pages must be enabled with **Source: GitHub Actions** before the first run. Change the setting and re-run the workflow.

**The page loads but the template list is empty.** `templates.js` was not deployed or the path is wrong. It must sit next to `index.html`.

**Stats and avatar buttons say they could not read the account.** Check the handle spelling. If it is right, you have likely hit the unauthenticated API limit. Wait an hour.

**Changes do not show up.** Hard refresh the page. Check the **Actions** tab to see that the latest deploy finished.
