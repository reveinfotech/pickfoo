# Pickfoo marketing site

Next.js 16 (App Router) public site at pickfoo.in: landing pages, blog, legal pages, area pages (`wayanad`, `mananthavady`), partner sign-up (`join`), account deletion, and the `/go/[[...slug]]` deep-link redirector for the mobile apps.

## Commands

```bash
pnpm dev     # port 3000
pnpm build   # also the typecheck
pnpm lint
```

## Layout

- `src/app/<page>/page.tsx`; blog posts at `src/app/blog/[slug]/` render markdown (`react-markdown` + `remark-gfm`, helpers in `src/lib/markdown.ts`).
- Blog content and other dynamic data come from `backend/admin-api` public routes via `src/lib/api.ts` (`PICKFOO_API_URL`, default `https://api.pickfoo.in/admin/api/v1`); posts are written in the admin panel.
- SEO helpers in `src/lib/seo.ts`; `public/llms.txt` and `public/.well-known/` (app link / universal link files) are served as-is.
- UI: Tailwind 4, shadcn-style components, framer-motion.

`public/.well-known/` controls Android App Links and iOS Universal Links for the customer app. Changing it can break deep links in the installed apps: check with the user first.
