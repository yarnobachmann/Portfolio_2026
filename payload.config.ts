import { buildConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import sharp from 'sharp'
import { friendly } from './src/payload/fields/friendly.ts'
import path from 'path'
import { fileURLToPath } from 'url'

import { Users } from './src/payload/collections/Users.ts'
import { Media } from './src/payload/collections/Media.ts'
import { Projects } from './src/payload/collections/Projects.ts'
import { Gallery } from './src/payload/collections/Gallery.ts'
import { Technologies } from './src/payload/collections/Technologies.ts'
import { Experience } from './src/payload/collections/Experience.ts'
import { Messages } from './src/payload/collections/Messages.ts'
import { Certifications } from './src/payload/collections/Certifications.ts'
import { SiteSettings } from './src/payload/globals/SiteSettings.ts'
import { Homepage } from './src/payload/globals/Homepage.ts'
import { Navigation } from './src/payload/globals/Navigation.ts'
import { GallerySettings } from './src/payload/globals/GallerySettings.ts'
import { ProjectsSettings } from './src/payload/globals/ProjectsSettings.ts'
import { SiteContent } from './src/payload/globals/SiteContent.ts'
import { Streaming } from './src/payload/globals/Streaming.ts'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const SITE_URL = process.env.NEXT_PUBLIC_SERVER_URL?.replace(/\/$/, '')

// A build has no need for the real secret; a running production server does.
const isBuild = process.env.SKIP_CMS_DURING_BUILD === '1' || process.env.NEXT_PHASE === 'phase-production-build'
if (process.env.NODE_ENV === 'production' && !isBuild && (process.env.PAYLOAD_SECRET?.length ?? 0) < 32) {
  throw new Error('PAYLOAD_SECRET must be set to at least 32 characters in production.')
}

// Without these settings Payload only logs that it would have sent something.
const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_FROM } = process.env
const email = SMTP_HOST && !isBuild
  ? nodemailerAdapter({
      defaultFromAddress: EMAIL_FROM || SMTP_USER || '',
      defaultFromName: 'Yarno Bachmann',
      transportOptions: {
        host: SMTP_HOST,
        port: Number(SMTP_PORT) || 587,
        // 465 is encrypted from the start; other ports must upgrade before logging in.
        secure: Number(SMTP_PORT) === 465,
        requireTLS: true,
        // The contact form waits for this, so give up on an unreachable server quickly.
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 20_000,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
      },
    })
  : undefined

export default buildConfig({
  ...(email ? { email } : {}),
  ...(SITE_URL ? { serverURL: SITE_URL, cors: [SITE_URL], csrf: [SITE_URL] } : {}),
  graphQL: { disable: true },
  admin: {
    user: Users.slug,
    theme: 'dark',
    meta: { titleSuffix: ' | My website', icons: [{ rel: 'icon', type: 'image/png', url: '/assets/logo-wolf.png' }] },
    components: {
      graphics: { Logo: '/src/payload/admin-ui/Brand#Logo', Icon: '/src/payload/admin-ui/Brand#Icon' },
      beforeLogin: ['/src/payload/admin-ui/LoginWall#LoginWall'],
      views: { dashboard: { Component: '/src/payload/admin-ui/ToStudio#ToStudio' } },
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    // "Edit next to the live site": every page and item gets the eye button.
    livePreview: {
      url: ({ data, collectionConfig, globalConfig }) => {
        const pages: Record<string, string> = {
          projects: data?.slug ? `/projects/${data.slug}` : '/projects', gallery: '/gallery', experience: '/', certifications: '/',
          homepage: '/', streaming: '/streaming', 'projects-settings': '/projects', 'gallery-settings': '/gallery',
          'site-content': '/', 'site-settings': '/contact', navigation: '/',
        }
        return `${SITE_URL ?? 'http://localhost:3000'}${pages[globalConfig?.slug ?? collectionConfig?.slug ?? ''] ?? '/'}`
      },
      collections: ['projects', 'gallery', 'experience', 'certifications'],
      globals: ['homepage', 'streaming', 'projects-settings', 'gallery-settings', 'site-content', 'site-settings', 'navigation'],
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 375, height: 667 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  collections: [Projects, Gallery, Certifications, Experience, Messages, Media, Technologies, Users]
    .map(entry => ({ ...entry, fields: friendly(entry.fields) })),
  globals: [Homepage, Streaming, ProjectsSettings, GallerySettings, SiteContent, SiteSettings, Navigation]
    .map(entry => ({ ...entry, fields: friendly(entry.fields) })),
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'dev-secret-change-me-in-production',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL,
    },
  }),
  upload: {
    limits: {
      // Room for a channel trailer.
      fileSize: 60_000_000,
    },
  },
  plugins: [],
  sharp,
})
