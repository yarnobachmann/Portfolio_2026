'use client'

import { useRowLabel } from '@payloadcms/ui'

/** Names a collapsed row after its content instead of "Item 01". */
export function RowName() {
  const { data, rowNumber } = useRowLabel<Record<string, string | undefined>>()
  return <span>{data?.name || data?.title || data?.caption || data?.label || data?.platform || `Item ${(rowNumber ?? 0) + 1}`}</span>
}
