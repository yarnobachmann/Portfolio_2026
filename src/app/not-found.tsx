import { connection } from 'next/server'
import { getSiteContent } from '@/lib/cms/site-content'
import Link from 'next/link'

export default async function NotFound() {
  await connection()
  const copy = await getSiteContent()
  const cornerBase: React.CSSProperties = {
    position: 'absolute',
    width: '28px',
    height: '28px',
    borderColor: 'rgba(255, 95, 126, 0.7)',
    borderStyle: 'solid',
    pointerEvents: 'none',
  }

  return (
    <main
      style={{
        minHeight: '100vh',
        background: '#120f0d',
        color: '#faf9f6',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 20px',
        fontFamily: 'DM Sans, sans-serif',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: 'min(640px, 100%)',
          padding: '64px 40px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '16px',
        }}
      >
        {/* Viewfinder corner brackets */}
        <span style={{ ...cornerBase, top: '16px', left: '16px', borderWidth: '2px 0 0 2px' }} />
        <span style={{ ...cornerBase, top: '16px', right: '16px', borderWidth: '2px 2px 0 0' }} />
        <span style={{ ...cornerBase, bottom: '16px', left: '16px', borderWidth: '0 0 2px 2px' }} />
        <span style={{ ...cornerBase, bottom: '16px', right: '16px', borderWidth: '0 2px 2px 0' }} />

        <div
          style={{
            fontFamily: 'Geist Mono, monospace',
            fontSize: '11px',
            letterSpacing: '2.4px',
            textTransform: 'uppercase',
            color: '#ff5f7e',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#ff5f7e' }} />
          {copy.notFoundBadge}
        </div>

        <h1
          style={{
            fontSize: 'clamp(64px, 12vw, 108px)',
            fontWeight: 400,
            letterSpacing: '-4px',
            lineHeight: 0.95,
            margin: 0,
            color: '#faf9f6',
          }}
        >
          {copy.notFoundCode}
        </h1>

        <p style={{ fontSize: '16px', color: '#aaa7a3', lineHeight: 1.65, maxWidth: '400px', margin: 0 }}>
          {copy.notFoundText}
        </p>

        {/* Camera HUD footer */}
        <div
          style={{
            display: 'flex',
            gap: '18px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            fontFamily: 'Geist Mono, monospace',
            fontSize: '12px',
            color: '#7c7771',
            padding: '10px 18px',
            borderRadius: '999px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {copy.notFoundCamera.split('\n').map(line => <span key={line}>{line}</span>)}
        </div>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '8px' }}>
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'var(--accent)',
              color: '#faf9f6',
              textDecoration: 'none',
              borderRadius: '999px',
              padding: '12px 28px',
              fontSize: '14px',
              fontWeight: 500,
            }}
          >
            {copy.notFoundHomeLabel}
          </Link>
          <Link
            href="/gallery"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.16)',
              color: '#d0cbc5',
              textDecoration: 'none',
              borderRadius: '999px',
              padding: '12px 24px',
              fontSize: '14px',
            }}
          >
            {copy.notFoundGalleryLabel}
          </Link>
        </div>
      </div>
    </main>
  )
}
