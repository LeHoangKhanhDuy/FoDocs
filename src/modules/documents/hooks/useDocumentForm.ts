import { useCallback, useMemo, useRef, useState } from 'react'
import type { Doc, Kind } from '@/modules/documents/types/documents.types'
import { createDocument, DEFAULT_ITEM_NAME } from '@/modules/documents/utils/documents.utils'
import { scheduleFor } from '@/modules/documents/utils/templates.utils'
export function useDocumentForm(initial: Doc, docs: Doc[], preview: boolean) {
  const [d, setValues] = useState(initial),
    [view, show] = useState(preview),
    [submitted, submit] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  const patch = useCallback((v: Partial<Doc>) => setValues((old) => ({ ...old, ...v })), [])
  const error = useMemo(() => (docs.some((other) => other.id !== d.id && other.code.trim() === d.code.trim()) ? 'Mã tài liệu đã được sử dụng.' : ''), [docs, d.code, d.id])
  const valid = () => {
    submit(true)
    return !!form.current?.reportValidity() && !error
  }
  const changeKind = useCallback(
    (kind: Kind) => {
      const n = createDocument(kind, docs)
      patch({
        kind,
        code: n.code,
        title: n.title,
        terms: n.terms,
        schedule: scheduleFor(kind, d.date || n.date),
        items: d.items.length === 1 && d.items[0].name === DEFAULT_ITEM_NAME[d.kind] ? [{ ...d.items[0], name: n.items[0].name }] : d.items,
      })
    },
    [d, docs, patch],
  )
  return { d, view, show, patch, error: submitted ? error : '', valid, changeKind, form }
}
