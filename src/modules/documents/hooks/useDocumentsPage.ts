import { useCallback, useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { NAVIGATION } from '@/config/navigation'
import { useDebounce } from '@/hooks/useDebounce'
import { removeAccents } from '@/lib/format'
import { documentsService } from '@/modules/documents/services/documents.service'
import { DOCUMENT_KINDS, DOCUMENT_STATUSES, type Doc, type Kind, type Status, type DocumentFormState } from '@/modules/documents/types/documents.types'
import { createDocument } from '@/modules/documents/utils/documents.utils'
const PAGE_SIZE = 12
function currentPage() {
  return Math.max(
    0,
    NAVIGATION.findIndex((p) => p.path === location.hash.slice(1)),
  )
}
function readDocuments() {
  try {
    return { docs: documentsService.getDocuments(), error: false }
  } catch {
    return { docs: [] as Doc[], error: true }
  }
}
export function useDocumentsPage() {
  const [initial] = useState(readDocuments),
    [docs, setDocs] = useState(initial.docs),
    [page, setPage] = useState(currentPage),
    [query, setQuery] = useState(''),
    [status, setStatus] = useState<Status | ''>(''),
    [pageNumber, setPageNumber] = useState(1),
    [mobile, menu] = useState(false),
    [editor, setEditor] = useState<DocumentFormState>(null)
  useEffect(() => {
    if (initial.error) toast.error('Không đọc được tài liệu đã lưu.')
  }, [initial])
  const reset = useCallback(() => {
    setQuery('')
    setStatus('')
    setPageNumber(1)
  }, [])
  useEffect(() => {
    const change = () => {
      setPage(currentPage())
      reset()
      menu(false)
      setEditor(null)
    }
    window.addEventListener('popstate', change)
    return () => window.removeEventListener('popstate', change)
  }, [reset])
  const nav = useCallback(
    (n: number, approved = false) => {
      if (n !== currentPage()) history.pushState(null, '', '#' + NAVIGATION[n].path)
      setPage(n)
      reset()
      if (approved) setStatus('Đã duyệt')
      menu(false)
    },
    [reset],
  )
  const create = useCallback(
    (kind: Kind = DOCUMENT_KINDS[0]) => {
      const document = createDocument(kind, undefined, docs)
      setEditor({ mode: 'create', document })
    },
    [docs],
  )
  const open = useCallback((d: Doc) => setEditor({ mode: 'preview', document: d }), []),
    close = useCallback(() => setEditor(null), [])
  const save = useCallback(
    async (d: Doc) => {
      try {
        setDocs(await documentsService.saveDocument(d))
        close()
        toast.success('Đã lưu tài liệu “' + d.title + '”')
        return true
      } catch (e) {
        toast.error(e instanceof Error && e.message === 'Mã tài liệu đã được sử dụng.' ? e.message : 'Không thể lưu tài liệu. Hãy kiểm tra dung lượng trình duyệt.')
        return false
      }
    },
    [close],
  )
  const delayed = useDebounce(query),
    matches = useMemo(() => {
      const q = removeAccents(delayed.trim())
      return docs
        .filter(
          (d) =>
            (page !== 2 || d.kind === DOCUMENT_KINDS[0]) && (page !== 3 || d.kind !== DOCUMENT_KINDS[0]) && [d.title, d.code, d.client].some((s) => removeAccents(s).includes(q)),
        )
        .sort((a, b) => b.date.localeCompare(a.date))
    }, [docs, page, delayed])
  const options = useMemo(
    () => [
      { value: '' as const, label: 'Mọi trạng thái', count: matches.length },
      ...DOCUMENT_STATUSES.map((s) => ({ value: s, label: s, count: matches.filter((d) => d.status === s).length })),
    ],
    [matches],
  )
  const filtered = useMemo(() => matches.filter((d) => !status || d.status === status), [matches, status])
  const counts = useMemo(
    () => [
      docs.length,
      docs.filter((d) => d.kind === DOCUMENT_KINDS[0]).length,
      docs.filter((d) => d.kind !== DOCUMENT_KINDS[0]).length,
      docs.filter((d) => d.status === 'Đã duyệt').length,
    ],
    [docs],
  )
  const pageIndex = Math.min(pageNumber, Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)))
  const rows = useMemo(() => (page === 0 ? filtered.slice(0, 5) : filtered.slice((pageIndex - 1) * PAGE_SIZE, pageIndex * PAGE_SIZE)), [page, pageIndex, filtered])
  const search = useCallback((v: string) => {
      setQuery(v)
      setPageNumber(1)
    }, []),
    filter = useCallback((v: Status | '') => {
      setStatus(v)
      setPageNumber(1)
    }, [])
  return {
    page,
    nav,
    mobile,
    menu,
    docs,
    editor,
    create,
    open,
    close,
    save,
    counts,
    query,
    status,
    options,
    search,
    filter,
    reset,
    rows,
    total: filtered.length,
    pageIndex,
    pageSize: PAGE_SIZE,
    setPageNumber,
  }
}
