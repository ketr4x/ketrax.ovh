---
title: "Example Post Template"
description: "Copy this file (e.g. my-first-post.md) and set draft: false to publish."
date: 2026-12-28
tags: ["engineering"]
draft: true
---

This template stays unpublished because `draft: true` is set in its frontmatter (files whose names start with `_` are also ignored by the content loader).

To publish your first blog post:

1. Create a new file in `src/content/blog/`, e.g. `how-i-built-jpeg-walkthrough.md`.
2. Fill in `title`, `description`, `date`, and `tags` in the frontmatter, with `draft: false`.
3. Run `npm run build` — the post automatically appears under **Writing** on the homepage, at `/blog/<filename>/`, in `/rss.xml`, in `/sitemap-index.xml`, and gets an auto-generated Open Graph card at `/blog/<filename>/og.png`.
