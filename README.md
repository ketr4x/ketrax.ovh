# ketrax.ovh

Personal website for **Bartosz Kosno** (`ketr4x`), built with **Astro 5**, **TypeScript**, and **Tailwind CSS v4**.

## Commands

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + static build into ./dist
npm run preview  # preview the production ./dist build
```

Deploy the generated `dist/` folder directly to any static host (Nginx, Caddy, Cloudflare Pages, GitHub Pages).

## Updating Content

- **Projects, bio, Now, Stack, links:** edit `src/data/site.ts`.
- **Publishing a blog post:** add a Markdown file in `src/content/blog/` (use `src/content/blog/draft-template.md` as a template) with `draft: false`:

```markdown
---
title: "Post Title"
description: "One-sentence summary."
date: 2026-12-28
tags: ["godot", "systems"]
draft: false
---

Your post body in Markdown.
```

Once at least one non-draft post exists, a **Writing** section appears automatically on the homepage and `/blog/` lists all published posts.
