import { isOriginalSample } from '@/modules/documents/utils/legacySamples.utils'
import type { Doc } from '@/modules/documents/types/documents.types'
import { hasAutomaticCode, nextDocumentCode } from '@/modules/documents/utils/documents.utils'
const CLEANUP_KEY = 'fotech.documents.samples-removed.v1'
const STORAGE_KEY = 'fotech.documents.v1'
export const documentsService = {
  getDocuments(): Doc[] {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) {
      localStorage.setItem(CLEANUP_KEY, '1')
      return []
    }
    const saved: Doc[] = JSON.parse(raw)
    if (localStorage.getItem(CLEANUP_KEY)) return saved
    const documents = saved.filter((doc) => !isOriginalSample(doc))
    if (documents.length !== saved.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(documents))
    localStorage.setItem(CLEANUP_KEY, '1')
    return documents
  },
  async saveDocument(d: Doc) {
    const persist = () => {
      const docs = this.getDocuments()
      let saved = d
      if (docs.some((other) => other.id !== d.id && other.code.trim() === d.code.trim())) {
        if (!hasAutomaticCode(d)) throw new Error('Mã tài liệu đã được sử dụng.')
        saved = { ...d, code: nextDocumentCode(d.kind, d.date, docs, d.id) }
      }
      const list = docs.some((x) => x.id === d.id) ? docs.map((x) => (x.id === d.id ? saved : x)) : [saved, ...docs]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
      return list
    }
    return navigator.locks ? navigator.locks.request(STORAGE_KEY, persist) : persist()
  },
}
