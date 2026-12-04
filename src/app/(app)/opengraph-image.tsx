import { getSiteContent } from '@/lib/cms/site-content'
import { ImageResponse } from 'next/og'

export const dynamic = 'force-dynamic'
export const alt = 'Yarno Bachmann | Photographer & Developer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpenGraphImage() {
  const copy = await getSiteContent()
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 84px',
          background: 'radial-gradient(circle at 82% 18%, rgba(255,95,126,0.28), transparent 42%), radial-gradient(circle at 18% 84%, rgba(79,209,197,0.18), transparent 44%), #120f0d',
          color: '#faf9f6',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '999px',
                background: '#ff5f7e',
              }}
            />
            <span style={{ fontSize: '20px', letterSpacing: '3px', textTransform: 'uppercase', color: '#c96a78' }}>
              {copy.shareLabel}
            </span>
          </div>
          <span style={{ fontSize: '18px', color: '#8e8983', letterSpacing: '2px', textTransform: 'uppercase' }}>
            {copy.sharePlace}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: '82px', fontWeight: 600, letterSpacing: '-3px', lineHeight: 1.02 }}>
            {copy.metaOwnerName}
          </div>
          <div style={{ fontSize: '34px', color: '#c9c4be', fontWeight: 400, letterSpacing: '-0.5px' }}>
            {copy.metaJobTitle}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '24px' }}>
          <span style={{ fontSize: '18px', color: '#aaa7a3' }}>
            {copy.shareTags}
          </span>
          <span style={{ fontSize: '18px', color: '#ff5f7e' }}>
            {copy.shareDomain}
          </span>
        </div>
      </div>
    ),
    { ...size }
  )
}
