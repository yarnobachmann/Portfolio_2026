'use client'

import { useCopy } from './CopyProvider'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Terminal, X } from 'lucide-react'

type Line = { kind: 'cmd' | 'out' | 'accent'; text: string }

export function DevTerminal({ email = 'yarnobachmann@gmail.com' }: { email?: string }) {
  const copy = useCopy()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [lines, setLines] = useState<Line[]>(() => [
    { kind: 'accent', text: `${copy.terminalPrompt}:~$ welcome` },
    { kind: 'out', text: copy.terminalWelcome },
  ])
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') {
        if (e.key === 'Escape' && open) setOpen(false)
        return
      }
      if (e.key === '`' || e.key === '~') {
        e.preventDefault()
        setOpen(prev => !prev)
      } else if (e.key === 'Escape' && open) {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 30)
  }, [open])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [lines])

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return
    const next: Line[] = [...lines, { kind: 'cmd', text: `${copy.terminalPrompt}:~$ ${raw.trim()}` }]

    if (cmd === 'clear') {
      setLines([])
      return
    }
    if (cmd === 'exit' || cmd === 'quit') {
      setOpen(false)
      return
    }

    const answers: Record<string, string> = { help: copy.terminalHelp, whoami: copy.terminalWhoami, skills: copy.terminalSkills, certs: copy.terminalCerts, gear: copy.terminalGear }
    if (Object.hasOwn(answers, cmd)) {
      const heading = cmd === 'help' || cmd === 'certs'
      next.push(...answers[cmd].split('\n').map((text, index): Line => ({ kind: heading && index === 0 ? 'accent' : 'out', text })))
    } else if (cmd === 'projects') {
      next.push({ kind: 'accent', text: `${copy.terminalOpening} /projects...` })
      setOpen(false)
      router.push('/projects')
    } else if (cmd === 'photos' || cmd === 'gallery') {
      next.push({ kind: 'accent', text: `${copy.terminalOpening} /gallery...` })
      setOpen(false)
      router.push('/gallery')
    } else if (cmd === 'contact') {
      next.push({ kind: 'out', text: `${email} | ${copy.terminalOpening} /contact...` })
      setOpen(false)
      router.push('/contact')
    } else {
      next.push({ kind: 'out', text: copy.terminalUnknown })
    }

    setLines(next)
  }

  return (
    <>
      {/* Subtle floating terminal button next to Cmd+K */}
      <button
        type="button"
        onClick={() => setOpen(prev => !prev)}
        aria-label="Toggle developer terminal"
        className="floating-tool"
        title="Developer Terminal (~)"
        style={{
          position: 'fixed',
          bottom: '22px',
          right: '82px',
          zIndex: 90,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          background: 'rgba(18, 15, 13, 0.78)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          border: '1px solid rgba(226, 226, 226, 0.16)',
          color: '#d0cbc5',
          cursor: 'pointer',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.42)',
          transition: 'border-color 0.2s ease, transform 0.2s ease, color 0.2s ease',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'rgba(79, 209, 197, 0.55)'
          e.currentTarget.style.color = '#4fd1c5'
          e.currentTarget.style.transform = 'translateY(-2px)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'rgba(226, 226, 226, 0.16)'
          e.currentTarget.style.color = '#d0cbc5'
          e.currentTarget.style.transform = ''
        }}
      >
        <Terminal size={14} strokeWidth={1.8} />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Developer terminal"
          style={{
            position: 'fixed',
            bottom: '70px',
            right: '22px',
            zIndex: 1150,
            width: 'min(540px, calc(100vw - 32px))',
            background: 'rgba(14, 12, 11, 0.96)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            border: '1px solid rgba(255,255,255,0.16)',
            borderRadius: '14px',
            boxShadow: '0 24px 70px rgba(0,0,0,0.68)',
            overflow: 'hidden',
            fontFamily: 'Geist Mono, monospace',
          }}
        >
          {/* Title bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', borderBottom: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: '#aaa7a3' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff5f7e' }} />
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ffb35c' }} />
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4fd1c5' }} />
              <span style={{ marginLeft: '6px' }}>{copy.terminalPrompt} ~ zsh</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close terminal"
              style={{ background: 'none', border: 'none', color: '#8e8983', cursor: 'pointer', display: 'flex', padding: '2px' }}
            >
              <X size={14} />
            </button>
          </div>

          {/* Output */}
          <div ref={scrollRef} style={{ maxHeight: '260px', overflowY: 'auto', padding: '14px 16px', fontSize: '12px', lineHeight: 1.65 }}>
            {lines.map((l, i) => (
              <div
                key={i}
                style={{
                  color: l.kind === 'cmd' ? '#faf9f6' : l.kind === 'accent' ? '#ff5f7e' : '#b6b1ab',
                  whiteSpace: 'pre-wrap',
                }}
              >
                {l.text}
              </div>
            ))}
          </div>

          {/* Prompt */}
          <form
            onSubmit={e => {
              e.preventDefault()
              runCommand(input)
              setInput('')
            }}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', borderTop: '1px solid rgba(255,255,255,0.08)' }}
          >
            <span style={{ color: '#4fd1c5', fontSize: '12px', flexShrink: 0 }}>$</span>
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={copy.terminalPlaceholder}
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#faf9f6',
                fontSize: '12px',
                fontFamily: 'Geist Mono, monospace',
              }}
            />
          </form>
        </div>
      )}
    </>
  )
}
