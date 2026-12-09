import type { CMSSiteContent } from '@/lib/cms/site-content'
import styles from './About.module.css'

export default function About({ content }: { content: CMSSiteContent }) {
  const facts = [content.aboutFact1, content.aboutFact2, content.aboutFact3]
  return (
    <section className={styles.about}>
      <p className={styles.eyebrow}>{content.aboutEyebrow}</p>
      <h2 className={styles.statement}>{content.aboutStatement} <em>{content.aboutHighlight}</em> {content.aboutStatementEnd}</h2>
      <div className={styles.bento}>
        <figure data-edit="site-content__aboutPortrait" className={styles.portrait}>
          <img className={styles.photo} src={content.portraitUrl || '/uploads/portrait.webp'} alt={content.heroName} loading="lazy" />
        </figure>
        <div className={styles.facts}>
          <h3>{content.aboutFactsTitle}</h3>
          <ul>{facts.map((fact, index) => fact && <li key={index}>{fact}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}
