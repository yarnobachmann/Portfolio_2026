'use client'

import { choiceLabel } from '@/lib/labels'
import { useCopy } from './CopyProvider'
import PageHeader from './PageHeader'
import WallBanner from './WallBanner'

import { useRef, useState } from 'react'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { useRouter } from 'next/navigation'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { FeaturedRows, ProjectList } from './ProjectRows'
import type { CMSProject } from '@/lib/cms/projects'
import type { CMSProjectsSettings } from '@/lib/cms/projects-settings'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function ProjectsPage({ projects: cmsProjets, settings }: { projects?: CMSProject[]; settings?: CMSProjectsSettings }) {
  const copy = useCopy()
  const [activeTab, setActiveTab] = useState('All')
  const [search, setSearch] = useState('')
  const router = useRouter()
  const containerRef = useRef<HTMLDivElement>(null)
  const { isMobile, px } = useBreakpoint()
  const tabs = ['All', 'Development', 'Photography', 'Design']
  // A picture uploaded in the admin still wins; the old stock banner does not.
  const heroBg = settings?.heroImage && !settings.heroImage.endsWith('/projecthero.png') ? settings.heroImage : null

  const projects = cmsProjets ?? []
  const q = search.trim().toLowerCase()
  const filtered = projects.filter(p => {
    const tabMatch = activeTab === 'All' || p.tag === activeTab
    if (!tabMatch) return false
    if (!q) return true
    return (
      p.title.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.tag.toLowerCase().includes(q) ||
      (p.tech?.some(t => t.label.toLowerCase().includes(q)) ?? false)
    )
  })

  const featured = activeTab === 'All' && !q ? filtered.filter(p => p.featured).slice(0, 4) : []
  const rest = filtered.filter(p => !featured.includes(p))

  useGSAP(() => {

    gsap.from('.proj-cta', { y: 28, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.proj-cta', start: 'top 86%' } })
  }, { scope: containerRef })


  return (
    <div ref={containerRef} style={{ minHeight: '100vh' }}>

      <PageHeader edit="projects-settings__heroImage,projects-settings__statLabel" eyebrow={settings?.heroEyebrow || 'My work'} title={settings?.heroTitle || 'Projects'}
        intro={settings?.heroSubtitle || 'Development work, photography projects and design explorations.'}
        count={projects.length} countLabel={settings?.statLabel || 'Total projects'} image={heroBg}
        backdrop={heroBg ? undefined : <WallBanner images={projects.map(p => p.thumbnail?.url ?? (typeof p.image === 'object' ? p.image?.url : undefined)).filter((url): url is string => Boolean(url))} />} />

      {/* Tabs */}
      <div style={{ padding: `24px ${px}`, display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', borderBottom: '1px solid rgba(226,226,226,0.06)' }}>
        {tabs.map(t => (
          <button
            key={t}
            type="button"
            aria-pressed={activeTab === t}
            onClick={() => setActiveTab(t)}
            style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', fontWeight: activeTab === t ? 500 : 400, borderRadius: '50px', padding: '7px 18px', cursor: 'pointer', background: activeTab === t ? 'var(--accent)' : 'rgba(255,255,255,0.075)', color: activeTab === t ? '#faf9f6' : '#aaa7a3', border: activeTab === t ? 'none' : '1px solid rgba(226,226,226,0.16)', transition: 'all 0.2s ease', boxShadow: activeTab === t ? 'rgba(255,95,126,0.24) 0 10px 28px' : 'none' }}
            onMouseEnter={e => { if (activeTab !== t) e.currentTarget.style.color = '#afaeac' }}
            onMouseLeave={e => { if (activeTab !== t) e.currentTarget.style.color = '#aaa7a3' }}
          >
            {choiceLabel(copy, 'tag', t)}
          </button>
        ))}
        <input
          type="search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder={copy.projectSearchPlaceholder}
          aria-label={copy.projectSearchPlaceholder}
          style={{
            marginLeft: isMobile ? '0' : 'auto',
            width: isMobile ? '100%' : '220px',
            background: 'rgba(255,255,255,0.055)',
            border: '1px solid rgba(226,226,226,0.14)',
            borderRadius: '999px',
            padding: '7px 14px',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '13px',
            color: '#faf9f6',
            outline: 'none',
          }}
        />
        <span style={{ fontSize: '12px', color: '#7c7771', letterSpacing: '1.4px', textTransform: 'uppercase', fontFamily: 'DM Sans, sans-serif' }}>
          {filtered.length} {filtered.length === 1 ? copy.projectCountOne : copy.projectCountMany}
        </span>
      </div>

      {/* Featured rows when browsing everything, one compact list otherwise */}
      <div style={{ padding: `56px ${px} 80px`, maxWidth: '1380px', margin: '0 auto', display: 'grid', gap: '72px' }}>
        <div data-edit="link:/studio#projects" style={{ display: 'grid', gap: '72px' }}>
        {featured.length > 0 && <FeaturedRows projects={featured} />}
        <ProjectList projects={rest} />
        </div>
        {filtered.length === 0 && <p style={{ color: 'var(--muted)' }}>{copy.projectsEmptyLabel}</p>}
      </div>

      {/* CTA */}
      <div className="proj-cta interactive-card" style={{ margin: `0 ${px} 80px`, borderTop: '1px solid rgba(226,226,226,0.08)', paddingTop: '60px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <div style={{ fontSize: '11px', letterSpacing: '2.4px', textTransform: 'uppercase', color: '#c96a78', fontFamily: 'DM Sans, sans-serif', marginBottom: '10px' }}>{settings?.ctaEyebrow || 'Collaborate'}</div>
          <div style={{ fontSize: '28px', fontWeight: 400, color: '#faf9f6', fontFamily: 'DM Sans, sans-serif', letterSpacing: '-0.5px' }}>
            {settings?.ctaTitle || 'Want to work together?'}
          </div>
        </div>
        <button
          onClick={() => router.push('/contact')}
          className="pop-button"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.1)', color: '#afaeac', border: '1px solid rgba(255,255,255,0.14)', borderRadius: '50px', padding: '12px 28px', fontFamily: 'DM Sans, sans-serif', fontSize: '15px', fontWeight: 500, cursor: 'pointer', transition: 'background 0.18s ease, color 0.18s ease' }}
          onMouseEnter={e => { e.currentTarget.style.filter = 'brightness(1.08)'; e.currentTarget.style.color = '#faf9f6' }}
          onMouseLeave={e => { e.currentTarget.style.filter = ''; e.currentTarget.style.color = '#afaeac' }}
        >
          {settings?.ctaButtonLabel || 'Get in touch'}
          <ArrowRight size={15} strokeWidth={1.5} />
        </button>
      </div>

    </div>
  )
}
