# progit

Terminal-style cards for your GitHub profile README. Pick a role, fill in a few fields, add a photo, and download a dark and a light SVG. A few GitHub Actions can then keep the numbers on the card current.

It is a static site: one `index.html`, one `templates.js`, no build step, no server. Your photo and text never leave the browser.

## What you get

- A card with an ASCII portrait of your photo on the left and your details on the right, in dark and light versions.
- 46 role templates across web and mobile, data and AI, infrastructure, security, hardware and low level work, and design and other roles. Everything is editable after you pick one.
- An ASCII tuner: columns, contrast, brightness, gamma, sharpen, edge boost, background fade, noise cut, background removal, five character sets, three dithering modes, fill or fit framing, auto levels and an Auto tune button. Light cards invert automatically so dark parts of your photo stay dark on a white card.
- A generated `README.md` that switches between the two SVGs with `<picture>`.
- Three workflows you can copy into your profile repository:
  - **Stats**: nightly update of uptime, repos, stars, commits and followers inside the SVGs.
  - **Contributions log**: your latest merged pull requests in other people's repos.
  - **Active projects**: your five most recently pushed non-fork repos.

## Run it locally

```bash
git clone https://github.com/eulercodes/Progit.git
cd Progit
python3 -m http.server 8000
```

Open http://localhost:8000. Double-clicking `index.html` also works, but "Use my GitHub avatar" can fail on some browsers when the page is opened from a file.

## Put it on GitHub Pages

The short version, using the workflow already in this repo:

1. Push this folder to a new GitHub repository, with `main` as the default branch.
2. Open **Settings > Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Go to the **Actions** tab. The **Deploy to GitHub Pages** workflow runs on every push to `main`. Run it once by hand if it has not started.
4. When it finishes, your site is at `https://eulercodes.github.io/Progit/`.

Prefer no workflow? Delete `.github/workflows/pages.yml`, then in **Settings > Pages** set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, and save. Step by step instructions and troubleshooting are in [docs/GITHUB_PAGES.md](docs/GITHUB_PAGES.md).

## Use the card on your profile

1. Create a public repository named exactly like your username, for example `your-handle/your-handle`. GitHub displays its README on your profile.
2. In progit, fill in your details and download `dark_mode.svg` and `light_mode.svg`.
3. Upload both files to the root of that repository, along with the README text from the **README.md** tab.
4. Optional: copy workflows from the Automations section, or from [examples/workflows](examples/workflows), into `.github/workflows/` in that repository.
5. Open **Settings > Actions > General**, and set **Workflow permissions** to **Read and write permissions**.

The stats workflow looks for `dark_mode.svg` and `light_mode.svg` in the repository root and edits the rows that progit generated. If you rename the files or edit the SVG by hand, keep the `id` attributes such as `repo_data` and `repo_data_dots` intact.

Run any workflow right away from the **Actions** tab with **Run workflow**. Otherwise it waits for its schedule.

## Getting a good ASCII portrait

- Start with Auto tune. It picks gamma from the brightness of your photo and turns on sharpening and light edge detection.
- A plain background helps more than any setting. If the background is busy, raise **Background removal** and **Background fade**.
- If the face looks washed out, lower **Gamma** below 1 or raise **Contrast**. If it looks too dark, do the opposite.
- **Columns** controls detail. 70 to 90 suits most photos. Beyond 100 the characters get thin.
- **Error diffusion** keeps the most detail, **Ordered** gives a regular pattern, **None** gives a flat, graphic look.
- The **Blocks** character set reads well at small sizes. **Binary** is a joke style that works best with high contrast.
- The light card inverts the photo for you. Use **Invert** only when your photo is the unusual one, such as a light subject on a dark background that you want to appear dark on the white card.

## Project layout

```
index.html                  the whole app: UI, ASCII engine, SVG builder
templates.js                role templates, one line each
favicon.svg                 site icon (plus apple-touch-icon.png)
examples/workflows/         the three Actions workflows as plain YAML
docs/GITHUB_PAGES.md        detailed Pages setup and troubleshooting
.github/workflows/pages.yml deploys the site to GitHub Pages
```

## Adding a role

Open `templates.js` and add one line to `TEMPLATE_LINES`. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Limits

- "Fill stats from GitHub" and "Use my GitHub avatar" call the public GitHub API without a token, so they are rate limited to about 60 requests an hour per IP address.
- Commit counts come from the commit search API, which counts commits on default branches of public repositories.
- SVG fonts depend on the viewer's system. The card uses a monospace stack and keeps columns aligned by character count, so small differences in font width will not break the layout.

## License

MIT. See [LICENSE](LICENSE). Made by Ehsan Asgharzadeh ([@eulercodes](https://github.com/eulercodes)).
