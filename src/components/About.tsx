import type { CMSSiteContent } from '@/lib/cms/site-content'
import styles from './About.module.css'

// One drawing per tile, in the order of the three facts.
const drawings = [
  // spark
  <path key="spark" d="M60 8c4 30 22 48 52 52-30 4-48 22-52 52-4-30-22-48-52-52 30-4 48-22 52-52ZM100 6v18M91 15h18M18 94v14M11 101h14" />,
  // two speech bubbles
  <path key="listen" d="M10 18h68a8 8 0 0 1 8 8v34a8 8 0 0 1-8 8H42L24 84V68H10a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8ZM96 44h14a8 8 0 0 1 8 8v30a8 8 0 0 1-8 8h-8v18L82 90H58a8 8 0 0 1-8-8v-4M24 43h.1M44 43h.1M64 43h.1" />,
  // moon and stars
  <path key="night" d="M74 14a50 50 0 1 0 34 70 42 42 0 0 1-34-70ZM100 18v16M92 26h16M114 52v10M109 57h10M88 54h.1" />,
]

export default function About({ content }: { content: CMSSiteContent }) {
  const facts = [content.aboutFact1, content.aboutFact2, content.aboutFact3]
  return (
    <section className={styles.about}>
      <p className={styles.eyebrow}>{content.aboutEyebrow}</p>
      <h2 className={styles.statement}>{content.aboutStatement} <em>{content.aboutHighlight}</em> {content.aboutStatementEnd}</h2>
      <div className={styles.bento}>
        <figure data-edit="site-content__aboutPortrait" className={styles.portrait}>
          <span aria-hidden="true">{content.heroName.split(' ')[0]}</span>
          <img className={content.portraitUrl ? styles.photo : styles.cutout} src={content.portraitUrl || '/uploads/portrait-cutout.webp'} alt={content.heroName} loading="lazy" />
        </figure>
        <h3 className={styles.title}>{content.aboutFactsTitle}</h3>
        {facts.map((fact, index) => fact && (
          <div key={index} className={`${styles.tile} ${styles['tile' + (index + 1)]}`}>
            <svg viewBox="0 0 120 120" aria-hidden="true">{drawings[index]}</svg>
            <p>{fact}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
