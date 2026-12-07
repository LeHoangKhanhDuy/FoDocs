import { Plus } from 'lucide-react'
import { MainLayout } from '@/components/layout/MainLayout'
import { Button } from '@/components/ui/Button'
import { NAVIGATION } from '@/config/navigation'
import { DocumentEditor } from '@/modules/documents/components/DocumentEditor'
import { DocumentList } from '@/modules/documents/components/DocumentList'
import { DocumentOverview } from '@/modules/documents/components/DocumentOverview'
import { DocumentTemplates } from '@/modules/documents/components/DocumentTemplates'
import { useDocumentsPage } from '@/modules/documents/hooks/useDocumentsPage'
import { DOCUMENT_KINDS } from '@/modules/documents/types/documents.types'
export default function DocumentsPage() {
  const p = useDocumentsPage()
  return (
    <div>
      <MainLayout page={p.page} nav={p.nav} menu={p.menu} mobile={p.mobile}>
        {p.page === 0 ? (
          <DocumentOverview counts={p.counts} create={p.create} onSelect={p.nav} />
        ) : (
          <div className="mb-5 flex items-center justify-between gap-3 [&_h1]:text-[22px] [&_h1]:font-bold [&_h1]:tracking-tight">
            <h1>{NAVIGATION[p.page].label}</h1>
            {p.page !== 4 && (
              <Button leftIcon={<Plus className="size-4" />} onClick={() => p.create(p.page === 3 ? DOCUMENT_KINDS[1] : DOCUMENT_KINDS[0])}>
                Tạo tài liệu
              </Button>
            )}
          </div>
        )}
        {p.page === 4 ? <DocumentTemplates create={p.create} /> : <DocumentList {...p} />}
      </MainLayout>
      {p.editor && <DocumentEditor key={p.editor.document.id} initial={p.editor.document} docs={p.docs} preview={p.editor.mode === 'preview'} onClose={p.close} onSave={p.save} />}
    </div>
  )
}
