import type { SiteContentData } from './site-content-defaults'

/** The stored choice stays the same; only what visitors read comes from "Page Copy". */
const keys: Record<string, keyof SiteContentData> = {
  'tag:All': 'projectTagAll', 'tag:Development': 'projectTagDevelopment', 'tag:Photography': 'projectTagPhotography', 'tag:Design': 'projectTagDesign',
  'photo:All': 'galleryFilterAll', 'photo:Landscape': 'galleryFilterLandscape', 'photo:Portrait': 'galleryFilterPortrait', 'photo:Architecture': 'galleryFilterArchitecture',
  'photo:Macro': 'galleryFilterMacro', 'photo:Product & Still Life': 'galleryFilterProductStillLife', 'photo:Wildlife': 'galleryFilterWildlife',
  'photo:Urban': 'galleryFilterUrban', 'photo:Nature': 'galleryFilterNature',
}

export const choiceLabel = (copy: SiteContentData, kind: 'tag' | 'photo', value: string) => {
  const key = keys[`${kind}:${value}`]
  return key ? copy[key] : value
}
