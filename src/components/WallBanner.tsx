import SiteImage from './SiteImage'
import styles from './WallBanner.module.css'

/** A moving, tilted wall of pictures, so a page banner is always made from the current content. */
export default function WallBanner({ images }: { images: string[] }) {
  if (images.length < 3) return null
  // Short lists are repeated so every row is wider than a large screen.
  const rows = [0, 1, 2].map(row => {
    const own = images.filter((_, index) => index % 3 === row)
    // Eight pictures fill a row; a longer list would only make every visitor download more.
    return Array.from({ length: Math.ceil(8 / own.length) }, () => own).flat().slice(0, 8)
  })
  return (
    <div className={styles.wall} aria-hidden="true">
      <div className={styles.tilt}>
        {rows.map((row, index) => (
          // The list is doubled so the loop has no visible seam.
          <div key={index} className={styles.row}>
            {[...row, ...row].map((url, i) => <SiteImage key={i} src={url} alt="" width={320} height={200} sizes="(max-width: 900px) 170px, 320px" loading="eager" />)}
          </div>
        ))}
      </div>
    </div>
  )
}
