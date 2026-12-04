'use client'

import { createContext, useContext } from 'react'
import { siteContentDefaults, type SiteContentData } from '@/lib/site-content-defaults'

const Copy = createContext<SiteContentData>(siteContentDefaults)

/** Hands the "Page Copy" texts from the admin to every component. */
export function CopyProvider({ value, children }: { value: SiteContentData; children: React.ReactNode }) {
  return <Copy.Provider value={value}>{children}</Copy.Provider>
}

export const useCopy = () => useContext(Copy)
