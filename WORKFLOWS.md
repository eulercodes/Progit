# Workflows

Each workflow is a single YAML file you copy into `.github/workflows/` in your profile repository (the one named exactly like your username). The generator page shows the same YAML with your handle filled in, and the plain files live in [examples/workflows](../examples/workflows).

## Setup that applies to all of them

1. Open **Settings > Actions > General** in the profile repo and set **Workflow permissions** to **Read and write permissions**.
2. Edit `GH_USER` in the YAML if it still says `your-handle`.
3. Run it once from the **Actions** tab with **Run workflow**. After that it follows its schedule.

README sections are filled between marker comments. Add the markers once, then the workflow replaces whatever sits between them:

```
<!--PROJECTS:START-->
<!--PROJECTS:END-->
```

The generator's **README.md** tab gives you a starting file with every marker already in place. Delete the sections you do not use.

## The nine workflows

| Workflow | File | Schedule (UTC) | What it changes |
|---|---|---|---|
| Live stats | `update-stats.yml` | daily 03:17 | `dark_mode.svg`, `light_mode.svg` |
| Active projects | `active-projects.yml` | daily 04:30 | PROJECTS markers |
| Latest releases | `latest-releases.yml` | daily 04:45 | RELEASES markers |
| Open-source contributions | `contributions-log.yml` | daily 04:00 | CONTRIB markers |
| Recent code reviews | `recent-reviews.yml` | daily 05:15 | REVIEWS markers |
| Writing feed | `blog-feed.yml` | every 6 hours | BLOG markers |
| Language mix | `language-mix.yml` | Mondays 06:00 | `languages.svg` |
| Repository audit | `repo-audit.yml` | monthly, day 1, 07:00 | one issue in the profile repo |
| Keepalive | `keepalive.yml` | monthly, day 1, 08:00 | workflow state, rare empty commit |

### Live stats
Needs `BIRTH` set to your start date (YYYY-MM-DD). It looks for the SVG rows that progit generated, by their `id` attributes, so do not rename them. Commit counts come from commit search on public repos.

### Active projects and Latest releases
Both skip forks and your profile repo. Releases uses the newest published release of each of your 30 most recently pushed repos.

### Open-source contributions and Recent code reviews
Both use GitHub search. Contributions lists merged PRs you authored in repos you do not own. Reviews lists PRs you reviewed that someone else wrote. Private repos do not appear.

### Writing feed
Set `FEEDS` to one or more RSS or Atom URLs, separated by commas. Common ones: your blog's `/feed.xml`, `https://dev.to/feed/your-handle`, `https://medium.com/feed/@your-handle`, or a YouTube channel feed. The five newest items across all feeds are shown. A feed that fails to load is skipped with a warning.

### Language mix
Adds up bytes of code per language across your own non-fork repos and writes `languages.svg`. Show it with `<img src="languages.svg" alt="Languages" width="400">`. The SVG switches between light and dark text based on the viewer's system setting.

### Repository audit
Opens, or updates, one issue titled "Repository health audit" in the profile repo. Issues must be enabled there. It needs `issues: write`, which the YAML already requests. It never edits files.

### Keepalive
GitHub disables scheduled workflows in a repo with no activity for 60 days. Keepalive re-enables every workflow in the repo and, if the last commit is older than 45 days, adds an empty commit. Install it whenever you install any other scheduled workflow.

## Writing your own

Each workflow is an `actions/github-script` step with a small block of JavaScript. Copy the closest one, change the query, and write the result between new markers. In the generator's source, the scripts sit in `<script type="text/plain" id="s-NAME">` blocks, and `WFS` in `index.html` describes how each one is scheduled and previewed.

## Limits

- Scheduled runs can start several minutes late, and GitHub may skip a run during heavy load.
- The default `GITHUB_TOKEN` is rate limited per run, which is plenty for these workflows.
- Workflows that commit use the `github-actions[bot]` identity, so those commits do not count toward your contribution graph.
