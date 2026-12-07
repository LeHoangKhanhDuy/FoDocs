import { lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'sonner'
import '@/styles/globals.css'
const DocumentsPage = lazy(() => import('@/modules/documents/pages/DocumentsPage'))
createRoot(document.getElementById('root')!).render(
  <>
    <Suspense fallback={<p className="p-6 text-slate-500">Đang mở tài liệu…</p>}>
      <DocumentsPage />
    </Suspense>
    <Toaster className="print:hidden" richColors position="bottom-right" />
  </>,
)
