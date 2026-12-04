'use client'

import { useField } from '@payloadcms/ui'
import './admin-ui.css'

/** Shows the picture or video behind a path, so you can see what is there without opening the site. */
export function PathPreview({ path }: { path: string }) {
  const { value } = useField<string>({ path })
  if (!value || !/^(\/(?![\/\\])|https?:\/\/)/i.test(value)) return null
  if (/\.(mp4|webm)($|\?)/i.test(value)) return <div className="path-preview"><video src={value} controls preload="metadata" /></div>
  if (/\.(png|jpe?g|webp|gif|avif)($|\?)/i.test(value)) return <div className="path-preview"><img src={value} alt="Current picture" /></div>
  return null
}
