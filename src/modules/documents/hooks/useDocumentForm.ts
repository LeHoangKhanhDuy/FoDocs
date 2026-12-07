import { useCallback, useMemo, useRef, useState } from 'react'
import type { Doc, Kind } from '@/modules/documents/types/documents.types'
import { createDocument, documentCode, DEFAULT_ITEM_NAME } from '@/modules/documents/utils/documents.utils'
export function useDocumentForm(initial: Doc, docs: Doc[], preview: boolean) {
  const [d, setValues] = useState(initial),
    [view, show] = useState(preview),
    [submitted, submit] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  const patch = useCallback(
    (v: Partial<Doc>) => setValues((old) => ({ ...old, ...v, ...(v.date && old.code === documentCode(old.kind, old.date) ? { code: documentCode(old.kind, v.date) } : {}) })),
    [],
  )
  const error = useMemo(
    () => (docs.some((other) => other.id !== d.id && other.code.trim() === d.code.trim()) ? 'Mã tài liệu đã được sử dụng. Hãy chỉnh mã để phân biệt các tài liệu cùng ngày.' : ''),
    [docs, d.code, d.id],
  )
  const valid = () => {
    submit(true)
    return !!form.current?.reportValidity() && !error
  }
  const changeKind = useCallback(
    (kind: Kind) => {
      if (kind === d.kind) return
      const n = createDocument(kind, d.date)
      patch({
        kind,
        code: n.code,
        title: n.title,
        terms: n.terms,
        schedule: n.schedule,
        items: d.items.length === 1 && d.items[0].name === DEFAULT_ITEM_NAME[d.kind] ? [{ ...d.items[0], name: n.items[0].name }] : d.items,
      })
    },
    [d, patch],
  )
  return { d, view, show, patch, error: submitted ? error : '', valid, changeKind, form }
}
