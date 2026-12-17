# Workflow

How this portfolio is built, reviewed and shipped.

**Stack:** React + Vite · Tailwind CSS v4 · React Router · Cloudflare
**Design:** "Portfolio UI concepts" canvas (direction B) and `Portfolio-UI-concept.zip`

---

## Quick reference

```bash
# 1. Start a task
git switch main
git pull
git switch -c feat/task-name

# 2. Save work (as often as you like)
git add -A
git commit -m "feat(scope): what changed"

# 3. Update the branch with the latest main
git switch main
git pull
git switch feat/task-name
git rebase main

# 4. Push
git push -u origin feat/task-name    # first push of this branch
git push --force-with-lease          # any push after a rebase

# 5. On GitHub: open a pull request → checks pass → "Rebase and merge"

# 6. Clean up
git switch main
git pull
git branch -d feat/task-name
```

---

## 1. The idea

- **`main` is the live site.** Whatever is on `main` is what visitors see.
- **Every task gets its own branch.** You work there, never on `main`.
- **A pull request (PR) moves a branch into `main`.** GitHub checks the code, Cloudflare gives you a preview link, and then you merge.
- **History stays in one straight line.** Branches are rebased onto `main` and merged with "Rebase and merge", so there are no merge commits.

```
main ──●──●──●───────────●──●   (live)
             \          /
   feat/x     ●──●──●──   (branch → PR → rebase and merge)
```

---

## 2. One-time setup

Run these once on your computer:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"   # same email as your GitHub account
git config --global pull.rebase true               # git pull rebases instead of merging
```

---

## 3. Branch names

| Prefix | Use for | Example |
|---|---|---|
| `feat/` | A new page, section or component | `feat/home-hero` |
| `fix/` | A bug fix | `fix/avatar-overlap` |
| `style/` | Visual tweaks only | `style/mobile-spacing` |
| `content/` | Text, projects, images | `content/first-case-study` |
| `chore/` | Setup, config, dependencies | `chore/setup` |
| `docs/` | README, this file | `docs/update-workflow` |

Keep names short, lowercase, with hyphens. One branch = one task.

---

## 4. Doing a task, step by step

**A. Start from the latest `main`**
```bash
git switch main
git pull
git switch -c feat/home-hero
```

**B. Work and commit**
```bash
npm run dev                  # check your work at http://localhost:5173
git add -A
git commit -m "feat(home): add leaning avatar hero"
```
Commit whenever you reach a working step. A branch with 2 to 5 clear commits is ideal, since they all go onto `main` exactly as written.

**C. Rebase onto the latest `main`**
```bash
git switch main
git pull
git switch feat/home-hero
git rebase main
```
This moves your commits so they sit on top of the newest `main`. If Git reports a conflict, see section 7.

**D. Check it locally**
```bash
npm run lint
npm run build
```
Both must finish without errors. These are the same checks GitHub runs.

**E. Push the branch**
```bash
git push -u origin feat/home-hero    # first time
git push --force-with-lease          # after a rebase
```
Cloudflare builds a preview link for the branch.

**F. Open a pull request**
1. On GitHub, click **Compare & pull request** in the yellow banner.
2. Fill in the template (section 6).
3. Wait for the **build** check to turn green.
4. Open the Cloudflare preview on your laptop **and** your phone.

**G. Merge**
Click **Rebase and merge**, then **Confirm**. GitHub deletes the branch automatically (see section 9).

**H. Clean up**
```bash
git switch main
git pull
git branch -d feat/home-hero
```

---

## 5. Push flags explained

| Command | When | What it does |
|---|---|---|
| `git push -u origin <branch>` | First push of a new branch | Uploads the branch and links it to the GitHub copy, so later `git push` and `git pull` need no extra words. |
| `git push` | More commits, no rebase | Adds your new commits on top. |
| `git push --force-with-lease` | After a rebase | Replaces the branch on GitHub with your rebased version, but **only if nobody changed it since you last pulled**. |

A rebase rewrites your commits, so a normal push is refused. `--force-with-lease` is the safe way to force it.
**Never use plain `--force`, and never force-push `main`.**

---

## 6. Commit messages and pull requests

### Commit messages

```
type(scope): what changed, in present tense
```

| Type | Use for |
|---|---|
| `feat` | New page, section or component |
| `fix` | Bug fix |
| `style` | Visual tweaks only |
| `refactor` | Code change with no visible difference |
| `content` | Text, projects, images |
| `chore` | Config, dependencies, tooling |
| `docs` | Documentation |

**Scopes:** `home`, `dev`, `freelance`, `creative`, `about`, `journey`, `contact`, `layout`, `ui`, `deploy`

```
feat(layout): add header with active link state
fix(home): stop avatar covering name below 1100px
content(journey): add internship and current role
chore(deps): upgrade tailwindcss
```

### Pull request template

Save as `.github/pull_request_template.md`:

```markdown
## What
<!-- One or two lines -->

## Preview
<!-- Cloudflare preview link, or desktop + phone screenshots -->

## Checklist
- [ ] Matches the design on desktop (1280px)
- [ ] Works on phone (390px), no sideways scroll
- [ ] `npm run lint` and `npm run build` pass
- [ ] No console errors
- [ ] Images are WebP and sized

Closes #
```

Write the issue number after `Closes #` so the issue closes when the PR merges.

---

## 7. Fixing rebase conflicts

A conflict means `main` and your branch changed the same lines.

1. Git stops and lists the conflicting files.
2. Open them in VS Code. Each conflict shows both versions. Choose **Accept Current**, **Accept Incoming**, or edit by hand.
3. Save the files, then continue:
   ```bash
   git add -A
   git rebase --continue
   ```
4. Repeat until the rebase finishes, then push with `git push --force-with-lease`.

To give up and return to how things were before the rebase:
```bash
git rebase --abort
```

---

## 8. Automatic checks (CI)

Save as `.github/workflows/ci.yml`. It runs on every pull request and on every push to `main`.

```yaml
name: CI
on:
  pull_request:
  push:
    branches: [main]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run build
```

---

## 9. GitHub settings (one-time)

**Settings → General → Pull Requests**
- Untick **Allow merge commits**
- Untick **Allow squash merging**
- Tick **Allow rebase merging**
- Tick **Automatically delete head branches**

**Settings → Rules → Rulesets → New branch ruleset**, target `main`:
- Require a pull request before merging
- Require status checks to pass → add `build`
- Require linear history
- Block force pushes

---

## 10. Deploys (Cloudflare)

- Connect the GitHub repo once in the Cloudflare dashboard (**Workers & Pages → Create → Import a repository**).
- Build command: `npm run build` · Output directory: `dist`
- Set not-found handling to **single-page-application**, so routes like `/about` don't 404 on refresh.
- Every pushed branch gets a **preview link**. Merging to `main` updates the live site.
- Secrets (for the contact form later) go in Cloudflare's environment variables, **never** in the repo.

---

## 11. Releases and rollback

Tag milestones on `main`:

```bash
git switch main
git pull
git tag -a v1.0.0 -m "First public launch"
git push origin v1.0.0
```

| Version | When |
|---|---|
| `v0.x` | While building |
| `v1.0.0` | Launch |
| `v1.1.0` | New page or feature |
| `v1.0.1` | Fixes and content updates |

**If a deploy breaks the site:** in Cloudflare's deployment history, click **Rollback** on the last good version. Then fix the problem on a new `fix/` branch.

---

## 12. Task list

Create these as GitHub Issues and track them on a Project board (**Backlog → In progress → In review → Done**).

| # | Branch | Task |
|---|---|---|
| 1 | `chore/setup` | Vite, Tailwind, React Router, fonts, theme tokens, placeholder pages |
| 2 | `feat/header-footer` | Header, footer, active link state |
| 3 | `feat/home-hero` | Hero with leaning avatar, round avatar below 1024px |
| 4 | `feat/home-sections` | The 01 / 02 / 03 section rows |
| 5 | `feat/dev-page` | Engineering page and shared projects data |
| 6 | `feat/freelance-page` | Services, client work, process, testimonial |
| 7 | `feat/creative-page` | Gallery and channels |
| 8 | `feat/about-page` | About page with responsive avatar |
| 9 | `feat/journey-page` | Timeline from academics to current role |
| 10 | `feat/contact-form` | Contact form UI |
| 11 | `feat/contact-worker` | Form handler as a Cloudflare Worker |
| 12 | `chore/deploy` | Cloudflare production and custom domain |
| 13 | `chore/launch-checks` | Lighthouse, phone testing, WebP images, then tag `v1.0.0` |

**Labels:** `page`, `component`, `bug`, `content`, `design`, `deploy`

---

## 13. Golden rules

**Do**
- Start every task with `git switch main` and `git pull`.
- Rebase your branch onto `main` before pushing.
- Run `npm run lint` and `npm run build` before every push.
- Check the preview on a real phone before merging.

**Don't**
- Commit or push directly to `main`.
- Use `git push --force` (use `--force-with-lease`).
- Rebase or force-push `main`.
- Commit `.env` files, API keys or `node_modules/`.

---

## Repo housekeeping

- **Visibility:** public, since recruiters may read your code.
- **README:** what the site is, the stack, how to run it (`npm install`, `npm run dev`), the live link and a screenshot.
- **`.gitignore`:** Vite's default, plus `.env*` and `.wrangler/`.
- **Images:** convert to WebP before committing. Keep large originals outside the repo.
