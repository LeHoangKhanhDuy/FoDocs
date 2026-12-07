import { FileText, PenTool, ShoppingBag, Globe, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import { DOCUMENT_KINDS, TEMPLATE_LABELS, type Kind } from '@/modules/documents/types/documents.types'
const ICONS = [FileText, PenTool, ShoppingBag, Globe]
const COLORS = ['bg-emerald-50 text-emerald-700', 'bg-violet-50 text-violet-600', 'bg-amber-50 text-amber-700', 'bg-sky-50 text-sky-700']
interface Props {
  create: (kind: Kind) => void
}
export function DocumentTemplates({ create }: Props) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(215px,100%),1fr))] gap-4">
      {DOCUMENT_KINDS.map((k, i) => {
        const Icon = ICONS[i]
        return (
          <button className="rounded-lg bg-white p-[22px] text-left hover:ring-2 hover:ring-primary-100" key={k} onClick={() => create(k)}>
            <span className={cn('inline-grid size-9 place-items-center rounded-lg', COLORS[i])}>
              <Icon />
            </span>
            <h3 className="my-[15px] text-[17px] font-semibold">{TEMPLATE_LABELS[k]}</h3>
            <span className="flex items-center text-xs text-emerald-700">
              Dùng mẫu <ChevronRight size={15} />
            </span>
          </button>
        )
      })}
    </div>
  )
}
