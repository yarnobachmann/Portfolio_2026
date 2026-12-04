'use client'


import Blocks, { blockId } from './Blocks'
import { choiceLabel } from '@/lib/labels'
import { useCopy } from './CopyProvider'
import Image from 'next/image'
import Link from 'next/link'
import type { CMSProject, ProjectImage } from '@/lib/cms/projects'
import ProjectVisuals from './ProjectVisuals'
import { CaseStudyToc } from './CaseStudyToc'
import CodeExample from './CodeExample'
import WallBanner from './WallBanner'
import { safeUrl } from '@/lib/safe-url'
import styles from './ProjectDetail.module.css'

export type NextProject = { title: string; slug: string }

/** All the words inside a rich text block. */
const plainText = (node?: { text?: string; children?: unknown[] }): string =>
  node ? [node.text, ...((node.children ?? []) as { text?: string }[]).map(plainText)].filter(Boolean).join(' ') : ''

export default function ProjectDetail({ project, next, covers = [], slot }: {
  /** The page editor's blocks. */
  slot?: React.ReactNode
  covers?: string[]
  project: CMSProject
  next?: NextProject
}) {
  const copy = useCopy()
  const study = project.study
  const blocks = project.blocks ?? []
  const examples = project.examples ?? []
  const liveUrl = safeUrl(project.url)
  const codeUrl = safeUrl(project.github)
  const cover = typeof project.image === 'object' && project.image?.url ? project.image : null
  const hero = study?.hero ?? cover
  const chapters = study?.chapters ?? project.sections?.map(section => ({
    ...section, visuals: [] as ProjectImage[], steps: undefined, video: undefined, paragraphs: undefined,
  })) ?? []
  const storyImages = new Set([...chapters.flatMap(chapter => chapter.visuals), ...blocks.flatMap(block => block.pictures)].map(image => image.url))
  const extraImages = (project.screens ?? []).filter(image => image.url !== hero?.url && !storyImages.has(image.url))
  // Count what the page actually shows: the blocks when there are any, otherwise the older story fields.
  const story = blocks.length
    ? blocks.flatMap(block => [block.heading, plainText(block.body?.root), block.explanation, block.note])
    : [...chapters.flatMap(chapter => [chapter.text, ...(chapter.paragraphs ?? [])]), study?.result]
  const readingWords = [study?.intro, ...story].filter(Boolean).join(' ').split(/\s+/).filter(Boolean).length
  // The banner is built from this project's own pictures; a short set is repeated to fill the wall.
  const own = [...new Set([hero?.url, project.thumbnail?.url, ...storyImages, ...(project.screens ?? []).map(image => image.url)]
    .filter((url): url is string => Boolean(url)))]
  // Projects with only a few pictures are filled up with covers of other work.
  const wall = own.length >= 6 ? own : [...new Set([...own, ...covers])].slice(0, 12)
  const chapterId = (index: number) => 'chapter-' + (index + 1)

  return (
    <main className={styles.page} data-tone={study?.tone ?? 'rust'}>
      <div data-edit="hero,image,title,tag,year,tech,url,github,screens" className={styles.banner}>
        <WallBanner images={wall} />
        <div className={styles.frame}>
        <Link className={styles.back} href="/projects"><span aria-hidden="true">←</span> {copy.projectBackLabel}</Link>
        <header className={styles.header}>
          <div className={styles.headerCopy}>
            <p className={styles.eyebrow}>{study?.focus ?? choiceLabel(copy, 'tag', project.tag)}</p>
            <h1>{project.title}</h1>
            {study && <p className={styles.lead}>{study.headline}</p>}
          </div>
          <div className={styles.headerAside}>
            <p className={styles.summary}>{project.desc}</p>
            <ul className={styles.meta} aria-label="Project details">
              {project.year && <li>{project.year}</li>}
              {readingWords > 0 && <li>{Math.ceil(readingWords / 200)} {copy.projectReadLabel}</li>}
              {project.tech?.map(item => <li key={item.label}>{item.label}</li>)}
            </ul>
            {(liveUrl || codeUrl) && (
              <div className={styles.actions}>
                {liveUrl && <a href={liveUrl} target="_blank" rel="noopener noreferrer">{copy.projectVisitLabel} <span aria-hidden="true">↗</span></a>}
                {codeUrl && <a href={codeUrl} target="_blank" rel="noopener noreferrer">{copy.projectCodeLabel} <span aria-hidden="true">↗</span></a>}
              </div>
            )}
          </div>
        </header>
        </div>
      </div>

      <div className={styles.frame}>
        {hero && (
          <figure data-edit="hero,image" className={styles.hero} data-compact={Boolean(hero.width && hero.height && hero.width / hero.height < 1.18)}>
            <div className={styles.heroMedia}>
              <Image src={hero.url} alt={hero.alt || project.title} width={hero.width ?? 1440} height={hero.height ?? 900}
                sizes="(max-width: 720px) 94vw, (max-width: 1400px) 92vw, 1280px" preload
                unoptimized={!hero.url.startsWith('/project-media/')} />
            </div>
            {hero.alt && <figcaption>{hero.alt}</figcaption>}
          </figure>
        )}

        {(slot || blocks.length > 0 || chapters.length > 0 || examples.length > 0) && (
          <div className={styles.body}>
            <CaseStudyToc
              className={styles.toc}
              eyebrowClassName={styles.eyebrow}
              entries={blocks.length ? blocks.flatMap((block, index) => block.heading ? [{ id: blockId(index), title: block.heading }] : []) : [
                ...chapters.map((chapter, index) => ({ id: chapterId(index), title: chapter.title })),
                ...(examples.length ? [{ id: 'from-the-source', title: copy.projectSourceTitle }] : []),
                ...(study?.result ? [{ id: 'project-result', title: copy.projectResultTitle }] : []),
              ]}
            />
            <article className={styles.chapters} aria-label={project.title}>
              {study?.intro && <p className={styles.articleIntro}>{study.intro}</p>}
              {slot ?? (blocks.length > 0 ? <Blocks blocks={blocks} /> : <>
              {chapters.map((chapter, index) => {
                const visuals = chapter.visuals.filter(image => image.url !== hero?.url)
                const [development, ...followUp] = chapter.paragraphs ?? []
                return (
                  <section key={chapter.title} id={chapterId(index)} className={styles.chapter}>
                    <h2>{chapter.title}</h2>
                    <div className={styles.prose}>
                      <p>{chapter.text}</p>
                      {development && <p>{development}</p>}
                    </div>
                    {chapter.steps && (
                      <ol className={styles.steps} aria-label="Development example">
                        {chapter.steps.map(step => <li key={step}>{step}</li>)}
                      </ol>
                    )}
                    {chapter.video && (
                      <figure className={styles.film}>
                        <video controls playsInline preload="none" poster={chapter.video.poster} aria-label={chapter.video.caption}>
                          <source src={chapter.video.src} type="video/mp4" />
                        </video>
                        <figcaption>{chapter.video.caption}</figcaption>
                      </figure>
                    )}
                    {visuals.length > 0 && <ProjectVisuals visuals={visuals} title={chapter.title} />}
                    {followUp.length > 0 && (
                      <div className={styles.prose}>
                        {followUp.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                      </div>
                    )}
                  </section>
                )
              })}
              {examples.length > 0 && (
                <section className={styles.chapter} id="from-the-source">
                  <h2>{copy.projectSourceTitle}</h2>
                  {examples.map(example => <CodeExample key={example.title} example={example} />)}
                </section>
              )}
              {study?.result && (
                <section className={styles.result} id="project-result">
                  <h2>{copy.projectResultTitle}</h2>
                  <div className={styles.prose}><p>{study.result}</p></div>
                </section>
              )}
              </>)}
            </article>
          </div>
        )}

        {extraImages.length > 0 && (
          <section data-edit="screens" className={styles.additional}>
            <h2>{copy.projectMoreTitle}</h2>
            <ProjectVisuals visuals={extraImages} title={copy.projectMoreTitle} />
          </section>
        )}

        {study?.related && (
          <section data-edit="relatedTitle,related" className={styles.related}>
            <h2>{study.related.title}</h2>
            <ul>{study.related.projects.map(related => (
              <li key={related.slug}><Link href={'/projects/' + related.slug}>
                {related.title} <span aria-hidden="true">↗</span>
              </Link></li>
            ))}</ul>
          </section>
        )}

        <nav className={styles.end} aria-label="More projects">
          <Link className={styles.back} href="/projects"><span aria-hidden="true">←</span> {copy.projectBackLabel}</Link>
          {next && <Link className={styles.next} href={'/projects/' + next.slug}>
            <span className={styles.eyebrow}>{copy.projectNextLabel}</span>
            <span>{next.title} <span aria-hidden="true">↗</span></span>
          </Link>}
        </nav>
      </div>
    </main>
  )
}
