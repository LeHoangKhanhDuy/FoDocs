import { useEffect, useRef, useState } from 'react'
import { X, Printer, Pencil, Save, Eye } from 'lucide-react'
import { localDate } from '@/lib/format'
import { DocumentFields } from '@/modules/documents/components/DocumentFields'
import { DocumentPaper } from '@/modules/documents/components/DocumentPaper'
import { PricingFields } from '@/modules/documents/components/PricingFields'
import { ScheduleFields } from '@/modules/documents/components/ScheduleFields'
import { useDocumentForm } from '@/modules/documents/hooks/useDocumentForm'
import type { Doc } from '@/modules/documents/types/documents.types'
import { DOCUMENT_TEMPLATES, scheduleFor } from '@/modules/documents/utils/templates.utils'
interface Props {
  initial: Doc
  docs: Doc[]
  onSave: (d: Doc) => boolean
  onClose: () => void
  preview: boolean
}
export function DocumentEditor({ initial, docs, onSave, onClose, preview }: Props) {
  const { d, view, show, patch, error, valid, changeKind, form } = useDocumentForm(initial, docs, preview)
  const dialog = useRef<HTMLDialogElement>(null)
  const [closing, setClosing] = useState(false)
  const closeDrawer = () => setClosing(true)
  useEffect(() => {
    const el = dialog.current
    el?.showModal()
    return () => el?.close()
  }, [])
  return (
    <dialog
      ref={dialog}
      className="editor-dialog"
      aria-label={view ? 'Xem trước tài liệu' : 'Soạn tài liệu'}
      onCancel={(e) => {
        e.preventDefault()
        closeDrawer()
      }}
      onAnimationEnd={(e) => {
        if (closing && e.target === dialog.current) onClose()
      }}
      data-closing={closing}
    >
      <div className="dialog-head">
        <div>
          <small>{d.code}</small>
          <h2>{view ? 'Xem trước tài liệu' : 'Soạn tài liệu'}</h2>
        </div>
        <button aria-label="Đóng" onClick={closeDrawer}>
          <X size={20} />
        </button>
      </div>
      {view ? (
        <div className="paper-wrap">
          <DocumentPaper d={d} />
        </div>
      ) : (
        <form
          ref={form}
          onSubmit={(e) => {
            e.preventDefault()
            if (valid()) onSave(d)
          }}
          className="edit-form"
        >
          <DocumentFields d={d} patch={patch} changeKind={changeKind} />
          <ScheduleFields d={d} patch={patch} />
          <PricingFields d={d} patch={patch} />
          <h3>Điều khoản</h3>
          <details open={d.schedule ? undefined : true}>
            <summary>Chỉnh nội dung điều khoản</summary>
            {d.schedule && (
              <p className="input-note">
                Mỗi điều gồm một dòng tiêu đề và nội dung bên dưới. Cách các điều bằng một dòng trống. Các trường trong dấu ngoặc kép nhọn được điền tự động khi in.
              </p>
            )}
            <textarea aria-label="Nội dung điều khoản" rows={7} value={d.terms} onChange={(e) => patch({ terms: e.target.value })} />
          </details>
          {!d.schedule && (
            <button
              type="button"
              className="secondary mt-4"
              onClick={() =>
                patch({
                  schedule: scheduleFor(d.kind, d.date || initial.date || localDate()),
                  terms: DOCUMENT_TEMPLATES[d.kind],
                })
              }
            >
              Thay điều khoản hiện tại bằng mẫu chi tiết
            </button>
          )}
        </form>
      )}
      {error && <p role="alert">{error}</p>}
      <footer className="dialog-foot">
        <button className="secondary mr-auto" onClick={closeDrawer}>
          Hủy
        </button>
        {view ? (
          <>
            <button className="secondary" onClick={() => show(false)}>
              <Pencil size={16} />
              Chỉnh sửa
            </button>
            <button className="secondary" onClick={() => window.print()}>
              <Printer size={16} />
              In / Lưu PDF
            </button>
          </>
        ) : (
          <button
            className="secondary"
            onClick={() => {
              if (valid()) show(true)
            }}
          >
            <Eye size={16} />
            Xem trước
          </button>
        )}
        <button
          className="primary"
          onClick={() => {
            if (view || valid()) onSave(d)
          }}
        >
          <Save size={16} />
          Lưu tài liệu
        </button>
      </footer>
    </dialog>
  )
}
