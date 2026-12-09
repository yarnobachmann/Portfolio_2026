import type { CMSExperience } from '@/lib/cms/experience'
import styles from './ExperienceTimeline.module.css'

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
const KINDS = { work: 'Work', education: 'Education', freelance: 'Own studio' }

/** Reads "Feb 2026 - Jul 2026" or "2018 - Present" as fractions of years. Unreadable text gets no bar. */
function spanOf(period: string, now: number) {
  const [from, to = from] = period.split(/\s*(?:-|–|—)\s*/)
  const point = (text: string, isEnd: boolean) => {
    if (/present|now|heden/i.test(text)) return now
    const year = text.match(/\d{4}/)
    if (!year) return null
    const month = MONTHS.indexOf(text.trim().slice(0, 3).toLowerCase())
    return Number(year[0]) + (month < 0 ? (isEnd ? 1 : 0) : (month + (isEnd ? 1 : 0)) / 12)
  }
  const start = point(from, false)
  const end = point(to, true)
  return start === null || end === null ? null : { start, end: Math.min(end, now), ongoing: /present|now|heden/i.test(to) }
}

export function ExperienceTimeline({ eyebrow, title, items }: { eyebrow?: string; title?: string; items: CMSExperience[] }) {
  if (!items.length) return null

  const today = new Date()
  const now = today.getFullYear() + (today.getMonth() + 1) / 12
  // Ongoing first, then by the most recent end date.
  const rank = (span: ReturnType<typeof spanOf>) => (!span ? 0 : span.ongoing ? Infinity : span.end)
  const rows = items.map(item => ({ item, span: spanOf(item.period, now) }))
    .sort((a, b) => (rank(a.span) === rank(b.span) ? 0 : rank(b.span) - rank(a.span)))
  const first = Math.floor(Math.min(today.getFullYear(), ...rows.flatMap(({ span }) => (span ? [span.start] : []))))
  const last = Math.ceil(now)
  const at = (value: number) => `${((value - first) / (last - first)) * 100}%`

  return (
    <section className={styles.section}>
      <p className={styles.eyebrow}>{eyebrow || 'Journey'}</p>
      <h2 className={styles.title}>{title || 'Experience & education'}</h2>
      <ol className={styles.list}>
        {rows.map(({ item, span }) => {
          return (
            <li key={item.id} data-ongoing={span?.ongoing || undefined}>
              <div>
                <h3>{item.role}</h3>
                <p className={styles.company}>{item.company}{item.type && KINDS[item.type] && <span> · {KINDS[item.type]}</span>}</p>
                {item.description && <p className={styles.description}>{item.description}</p>}
              </div>
              <div className={styles.when}>
                <p>{item.period}</p>
                {span && (
                  <div className={styles.track} aria-hidden="true">
                    <i style={{ left: at(span.start), width: `calc(${at(span.end)} - ${at(span.start)})` }} />
                  </div>
                )}
                <div className={styles.axis} aria-hidden="true"><span>{first}</span><span>{today.getFullYear()}</span></div>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
