import { isOriginalSample } from '@/modules/documents/utils/legacySamples.utils'
import type { Doc } from '@/modules/documents/types/documents.types'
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
  saveDocument(d: Doc) {
    const docs = this.getDocuments()
    if (docs.some((other) => other.id !== d.id && other.code.trim() === d.code.trim())) throw new Error('Mã tài liệu đã được sử dụng.')
    const list = docs.some((x) => x.id === d.id) ? docs.map((x) => (x.id === d.id ? d : x)) : [d, ...docs]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
    return list
  },
}
