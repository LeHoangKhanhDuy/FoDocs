import { useCallback, useMemo, useRef, useState } from 'react'
import type { Doc, Kind } from '@/modules/documents/types/documents.types'
import { createDocument, nextDocumentCode, hasAutomaticCode, DEFAULT_ITEM_NAME } from '@/modules/documents/utils/documents.utils'
import { validateDocument } from '@/modules/documents/utils/validation.utils'
export function useDocumentForm(initial: Doc, docs: Doc[], preview: boolean) {
  const [d, setValues] = useState(initial),
    [view, show] = useState(preview),
    [submitted, submit] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  const patch = useCallback(
    (v: Partial<Doc>) =>
      setValues((old) => ({ ...old, ...v, ...(v.date && v.date !== old.date && hasAutomaticCode(old) ? { code: nextDocumentCode(old.kind, v.date, docs, old.id) } : {}) })),
    [docs],
  )
  const errors = useMemo(() => validateDocument(d, docs), [d, docs])
  const valid = () => {
    submit(true)
    const first = Object.keys(errors)[0]
    if (!first) return true
    show(false)
    requestAnimationFrame(() => {
      const field = form.current?.elements.namedItem(first)
      if (field instanceof HTMLElement) field.focus()
    })
    return false
  }
  const changeKind = useCallback(
    (kind: Kind) => {
      if (kind === d.kind) return
      const n = createDocument(kind, d.date, docs, d.id)
      patch({
        kind,
        code: n.code,
        title: n.title,
        terms: n.terms,
        schedule: n.schedule,
        items: d.items.length === 1 && d.items[0].name === DEFAULT_ITEM_NAME[d.kind] ? [{ ...d.items[0], name: n.items[0].name }] : d.items,
      })
    },
    [d, docs, patch],
  )
  return { d, view, show, patch, errors: submitted ? errors : {}, valid, changeKind, form }
}
