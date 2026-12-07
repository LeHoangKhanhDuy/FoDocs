import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { localDate } from '@/lib/format'
import { DocumentFields } from '@/modules/documents/components/DocumentFields'
import { DocumentPaper } from '@/modules/documents/components/DocumentPaper'
import { PricingFields } from '@/modules/documents/components/PricingFields'
import { ScheduleFields } from '@/modules/documents/components/ScheduleFields'
import { useDocumentForm } from '@/modules/documents/hooks/useDocumentForm'
import { TEMPLATE_LABELS, type Doc } from '@/modules/documents/types/documents.types'
import { DOCUMENT_TEMPLATES, scheduleFor } from '@/modules/documents/utils/templates.utils'
interface Props {
  initial: Doc
  docs: Doc[]
  onSave: (d: Doc) => Promise<boolean>
  onClose: () => void
  preview: boolean
}
export function DocumentEditor({ initial, docs, onSave, onClose, preview }: Props) {
  const { d, view, show, patch, errors, valid, changeKind, form } = useDocumentForm(initial, docs, preview)
  const dialog = useRef<HTMLDialogElement>(null)
  const [closing, setClosing] = useState(false)
  const closeDrawer = () => setClosing(true)
  useEffect(() => {
    if (!view) return
    const previousTitle = document.title
    document.title = `${TEMPLATE_LABELS[d.kind]}_${d.code.trim()}`.replace(/[<>:"/\\|?*]/g, '-')
    return () => {
      document.title = previousTitle
    }
  }, [view, d.kind, d.code])
  useEffect(() => {
    const el = dialog.current
    el?.showModal()
    return () => el?.close()
  }, [])
  return (
    <dialog
      ref={dialog}
      className="ml-auto h-dvh max-h-dvh w-full max-w-[780px] overflow-hidden bg-white p-0 text-slate-800 open:flex open:flex-col animate-slide-in-right data-[closing=true]:animate-slide-out-right backdrop:bg-slate-900/60 print:animate-none print:backdrop:hidden print:open:block print:static print:block print:m-0 print:h-auto print:max-h-none print:min-h-0 print:w-full print:max-w-none print:overflow-visible print:border-0 print:bg-white print:p-0"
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
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-[22px] py-[14px] print:hidden [&_small]:font-semibold [&_small]:text-emerald-700 [&_h2]:text-xl [&_h2]:font-semibold">
        <div>
          <small>{d.code}</small>
          <h2>{view ? 'Xem trước tài liệu' : 'Soạn tài liệu'}</h2>
        </div>
        <button aria-label="Đóng" onClick={closeDrawer}>
          <X size={20} />
        </button>
      </div>
      {view ? (
        <div className="overflow-auto bg-slate-100 p-[20px] max-[601px]:p-[6px] print:static print:block print:m-0 print:h-auto print:max-h-none print:min-h-0 print:w-full print:max-w-none print:overflow-visible print:border-0 print:bg-white print:p-0">
          <DocumentPaper d={d} />
        </div>
      ) : (
        <form
          ref={form}
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            if (valid()) onSave(d)
          }}
          className="overflow-auto px-[22px] pb-[22px] [&_h3]:mt-5 [&_h3]:mb-2.5 [&_h3]:text-base [&_h3]:font-semibold [&_label]:grid [&_label]:gap-1 [&_label]:text-xs [&_label]:text-slate-700 [&_input]:w-full [&_input]:rounded-md [&_input]:border [&_input]:border-slate-300 [&_input]:px-2.5 [&_input]:py-2 [&_input]:text-sm [&_textarea]:w-full [&_textarea]:rounded-md [&_textarea]:border [&_textarea]:border-slate-300 [&_textarea]:p-2.5 [&_summary]:mb-2 [&_summary]:cursor-pointer [&_summary]:font-semibold [&_summary]:text-emerald-700"
        >
          <DocumentFields errors={errors} d={d} patch={patch} changeKind={changeKind} />
          <ScheduleFields errors={errors} d={d} patch={patch} />
          <PricingFields errors={errors} d={d} patch={patch} />
          <h3>Điều khoản</h3>
          <details open={d.schedule ? undefined : true}>
            <summary>Chỉnh nội dung điều khoản</summary>
            {d.schedule && (
              <p className="mt-1.5 mb-3 text-xs text-slate-500">
                Mỗi điều gồm một dòng tiêu đề và nội dung bên dưới. Cách các điều bằng một dòng trống. Các trường trong dấu ngoặc kép nhọn được điền tự động khi in.
              </p>
            )}
            <textarea placeholder="Nhập nội dung điều khoản" aria-label="Nội dung điều khoản" rows={7} value={d.terms} onChange={(e) => patch({ terms: e.target.value })} />
          </details>
          {!d.schedule && (
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-lg px-[14px] py-[9px] text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 mt-4"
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

      <footer className="flex items-center justify-end gap-2 border-t border-slate-200 px-[22px] py-[14px] max-[601px]:flex-wrap max-[601px]:p-2.5 print:hidden">
        <button
          className="inline-flex items-center justify-center gap-2 rounded-lg px-[14px] py-[9px] text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 mr-auto"
          onClick={closeDrawer}
        >
          Hủy
        </button>
        {view ? (
          <>
            <button
              className="inline-flex items-center justify-center gap-2 rounded-lg px-[14px] py-[9px] text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              onClick={() => show(false)}
            >
              Chỉnh sửa
            </button>
            <button
              className="inline-flex items-center justify-center gap-2 rounded-lg px-[14px] py-[9px] text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              onClick={() => window.print()}
            >
              In / Lưu PDF
            </button>
          </>
        ) : (
          <button
            className="inline-flex items-center justify-center gap-2 rounded-lg px-[14px] py-[9px] text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            onClick={() => {
              if (valid()) show(true)
            }}
          >
            Xem trước
          </button>
        )}
        <button
          className="inline-flex items-center justify-center gap-2 rounded-lg px-[14px] py-[9px] text-xs font-semibold bg-primary-600 text-white hover:bg-primary-700"
          onClick={() => {
            if (valid()) onSave(d)
          }}
        >
          Lưu tài liệu
        </button>
      </footer>
    </dialog>
  )
}
