'use client'

import { createContext } from 'react'

/** Called with the field names behind whatever was clicked on the page. */
export const PickContext = createContext<(fields: string) => void>(() => {})
