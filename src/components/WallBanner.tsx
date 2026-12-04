import styles from './WallBanner.module.css'

/** A moving, tilted wall of pictures, so a page banner is always made from the current content. */
export default function WallBanner({ images }: { images: string[] }) {
  if (images.length < 3) return null
  // Short lists are repeated so every row is wider than a large screen.
  const rows = [0, 1, 2].map(row => {
    const own = images.filter((_, index) => index % 3 === row)
    return Array.from({ length: Math.ceil(8 / own.length) }, () => own).flat().slice(0, Math.max(8, own.length))
  })
  return (
    <div className={styles.wall} aria-hidden="true">
      <div className={styles.tilt}>
        {rows.map((row, index) => (
          // The list is doubled so the loop has no visible seam.
          <div key={index} className={styles.row}>
            {[...row, ...row].map((url, i) => <img key={i} src={url} alt="" decoding="async" />)}
          </div>
        ))}
      </div>
    </div>
  )
}
