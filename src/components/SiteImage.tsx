import Image, { type ImageProps } from 'next/image'

const SITE_URL = (process.env.NEXT_PUBLIC_SERVER_URL || 'https://yarnobachmann.nl').replace(/\/$/, '')

/**
 * next/image for pictures from the site or the media library: each visitor gets a file sized
 * for their screen instead of the original. Other hosts, SVGs and GIFs are shown as they are.
 */
export default function SiteImage({ src, alt, ...props }: Omit<ImageProps, 'src'> & { src: string }) {
  // Payload returns uploads as full addresses, which the optimizer would treat as another host.
  const local = src.startsWith(SITE_URL + '/') ? src.slice(SITE_URL.length) : src
  const asIs = !/^\/(?!\/)/.test(local) || local.includes('?') || /\.(svg|gif)$/i.test(local)
  return <Image {...props} alt={alt} src={local} unoptimized={asIs} />
}
