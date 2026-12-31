# Portfolio Website

React + Vite + TypeScript portfolio website for Joshua Muli.

## CI/CD (GitHub Actions + Vercel)

- Workflow: `.github/workflows/ci-cd.yml` (`test` → `deploy`)
- Vercel config: `vercel.json` (`"git": { "deploymentEnabled": false }` disables automatic Git deploys)
- Dependabot: `.github/dependabot.yml` (`npm` and `github-actions`)

> **Lockfile note:** This repo uses `bun.lock` (Bun `1.4.5`). To let Dependabot PRs update the lockfile automatically, switch `package-ecosystem: "npm"` to `"bun"` in `.github/dependabot.yml` (or commit a `package-lock.json` and switch the workflow to `npm ci`).

### Required GitHub Secrets

Add these under **Settings → Secrets and variables → Actions**:

- `VERCEL_TOKEN` — Vercel Dashboard → Account Settings → Tokens → Create
- `VERCEL_ORG_ID` — run `npx vercel link` locally once and copy `orgId` from `.vercel/project.json`
- `VERCEL_PROJECT_ID` — copy `projectId` from the same `.vercel/project.json`

### Local Commands

```bash
bun install --frozen-lockfile
bun run lint
bun run test
bun run build
bun audit --audit-level=high
```

### Protect `main`

In **Settings → Branches**, add a rule for `main` requiring pull requests and the `test` status check to pass before merging.

### Rollback

In **Vercel Dashboard → Deployments**, open the previous good Production deployment and click **`…` → Promote to Production**.
