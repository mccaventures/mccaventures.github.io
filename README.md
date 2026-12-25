# MCCA Ventures — Marketing Site

Marketing website for MCCA Ventures, built with [Astro](https://astro.build).

## Development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the
site and publishes it to GitHub Pages (`mccaventures/mccaventures.github.io`).
The custom domain `mccaventures.com` is configured via `public/CNAME`. At the domain registrar (GoDaddy), add four `A` records for the apex domain pointing to GitHub Pages' IPs:

```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

## Adding an app

An app needs a product card, a privacy policy section and a support section.
Follow [`.agents/skills/add-app/SKILL.md`](.agents/skills/add-app/SKILL.md), or
ask a coding agent to "add an app": Claude Code finds the same file through
`.claude/skills/`.
