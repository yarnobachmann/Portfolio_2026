import styles from './PageHeader.module.css'

export default function PageHeader({ eyebrow, title, intro, count, countLabel, image, backdrop, edit }: { edit?: string;
  eyebrow: string
  title: string
  intro: string
  count?: number
  countLabel?: string
  image?: string | null
  backdrop?: React.ReactNode
}) {
  return (
    <header data-edit={edit} className={styles.header} data-image={image ? true : undefined} data-backdrop={backdrop ? true : undefined}>
      {backdrop}
      {/* A plain img so uploads and static files both work without image host settings. */}
      {image && <img className={styles.image} src={image} alt="" />}
      <div className={styles.inner}>
        <div>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1>{title}</h1>
          <p className={styles.intro}>{intro}</p>
        </div>
        {count !== undefined && <p className={styles.count}><strong>{count}</strong><span>{countLabel}</span></p>}
      </div>
    </header>
  )
}
