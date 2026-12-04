# Yarno Bachmann portfolio

Next.js 16 (App Router), Payload CMS 3 and PostgreSQL.

## Run it
1. Copy `.env.example` to `.env` and fill it in. `PAYLOAD_SECRET` needs 32+ characters in production.
2. `npm install`
3. `npm run content:import` creates the tables and loads the content.
4. `npm run dev`

## Content
Projects (with chapters and code examples), photos, experience, certifications and page copy live in the database and are edited at `/admin`.
The files in `src/lib/project-*.ts` and `gallery-selects.ts` are the import source and the fallback when the database is offline.
After an import has run, the database is the only source: deleting an entry in the admin removes it from the site.
The import never overwrites a field that already has a value, and never deletes.

Texts such as headings, buttons and form labels are under "Page Copy". Pictures and videos can be uploaded on projects and streaming; an upload wins over the path field next to it.
Uploads are stored in `public/media`, so the host needs persistent storage there.

Filter buttons and contact topics can be renamed there. Adding or removing a choice is still a code change, as are a few screen-reader labels, social network names and the terminal's command names.

## Editing
`/studio` is the dashboard (`/admin` sends you there). It lists every page, project, channel, photo and message. The forms stay available under `/admin`. The eye button shows the site next to the form; it refreshes on Save (projects: on Publish).
While signed in, the site itself shows an edit button in the bottom left corner.
`src/app/(payload)/admin/importMap.js` is part of the code and already lists the admin components, so a deploy does not need to regenerate it.

### Page blocks
A project's **Page** tab, a streaming channel's **Extra sections** and the homepage's **Extra sections** are built from blocks: text, picture, carousel, picture grid, big picture with thumbnails, video, clip collection, text next to picture, code and button. Add Block, drag the dots to reorder, then Publish (projects) or Save.
`npm run content:import` turns a project's older story fields into blocks when it has no blocks yet. Those older fields stay in the database and are only hidden while blocks exist.

### Editing on the page
Signed in, press "Edit this page" on a project (or open `/edit/<web-address>`). Click a title or text and type; the + buttons, duplicate and delete are on the selected block, and for any other block, click it in the list on the left (or drag it onto the page). Publish puts it on the site, Save draft does not. Built with [Puck](https://github.com/puckeditor/puck) (MIT, version pinned); content stays in Payload. Home, projects, gallery, contact and streaming pages have the same editor from the dashboard: texts are typed in a simplified layout, blocks look as on the site, and Publish goes live at once. Lists, pictures and videos are in the side panel of each editor (click an empty spot to see the page panel). Photos, certificates and jobs are edited at `/edit/list/…`, the menu and all texts from the dashboard. Only logins and passwords stay in the admin forms.

## Updating an existing production database
This version adds tables and columns, and there are no migration files. Production mode does not create them.

1. Back up the database (`pg_dump`).
2. Try it on a restored copy first.
3. With `DATABASE_URL` pointing at the target, run `npm run content:import` (development mode, so Payload updates the schema).
   Read any prompt carefully and stop if it offers to drop or rename something you want to keep.
4. Deploy, then check `/`, `/projects`, `/gallery` and `/admin`.

Check the old projects in `/admin` afterwards: sample entries from the former seed script are not removed automatically.
