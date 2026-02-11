# Jrymnd2026 Portfolio

A Cargo-inspired photography portfolio built with Astro + TypeScript, Sanity Studio, and Netlify.

## Structure

- `site/` - Astro frontend
- `studio/` - Sanity Studio (base path `/studio`)

## Features

- Editorial, typography-forward layout with generous whitespace
- Responsive, lazy-loaded galleries using `@sanity/image-url`
- Simple content model: Pages, Posts, Projects, Galleries, Photos
- Optional lightweight parallax (respects reduced motion)

## Local setup

```bash
npm install
```

Create environment files:

`site/.env`
```bash
SANITY_PROJECT_ID=your_project_id
SANITY_DATASET=production
SANITY_API_VERSION=2023-10-01
# Optional: only if dataset is private
SANITY_READ_TOKEN=your_read_token
```

`studio/.env`
```bash
SANITY_STUDIO_PROJECT_ID=your_project_id
SANITY_STUDIO_DATASET=production
```

Run the site and studio:

```bash
npm run dev
npm run dev:studio
```

Sanity deploy (from root):

```bash
npm --workspace studio run deploy
```

Or:

```bash
cd studio
sanity deploy
```

## Content model

- `siteSettings`: title, bio, socialLinks, homeSectionProjects
- `page`: title, slug, sections[]
- `project`: title, slug, coverImage, gallery[], body
- `post`: title, slug, publishedAt, body, heroImage
- `photo`: title, image, caption, alt, tags
- `gallery`: title, slug, photos[] (references)

Alt text is required for all key images.

## Netlify deploy

### Site

The repo includes `netlify.toml` configured for the Astro frontend:

- Base directory: `site`
- Build command: `npm run build`
- Publish directory: `dist`

Set the same Sanity environment variables in the Netlify UI for the site.

For admin bulk upload (`/admin`), also set:

- `SANITY_WRITE_TOKEN` (token with write access to assets + project docs)
- `ADMIN_UPLOAD_KEY` (your shared secret for the admin upload screen)
- Optional: `SANITY_API_VERSION` (defaults to `2023-10-01`)

### Studio (separate site)

If you want Studio deployed separately:

- Create a second Netlify site pointing to this repo
- Set Base directory to `studio`
- Build command: `npm run build`
- Publish directory: `dist`
- Add `SANITY_STUDIO_PROJECT_ID` + `SANITY_STUDIO_DATASET`

Studio is configured with `basePath: "/studio"`. If you prefer hosting it at the root of its own domain, change `basePath` in `studio/sanity.config.ts`.

## Admin Bulk Uploader

The site now includes an admin uploader at `/admin`:

- Connect with your `ADMIN_UPLOAD_KEY`
- Create new projects (albums) directly from the page
- Select a project (think of this as an album)
- Drag/drop many images and upload in one request
- Uploaded files are appended to that project's `gallery` array

Local testing note:

- Netlify Functions are used for uploads, so test with `npx netlify dev` (not only `npm run dev`).

Terminology:

- `project` = album/page
- `gallery` = list of images inside that project

Homepage mapping:

- In Sanity Studio -> Site Settings -> Home Section Albums, assign which project feeds Section 1-6 on the homepage.
