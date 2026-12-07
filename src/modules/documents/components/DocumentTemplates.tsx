import { FileText, PenTool, CalendarDays, Globe, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import { DOCUMENT_KINDS, type Kind } from '@/modules/documents/types/documents.types'
const ICONS = [FileText, PenTool, CalendarDays, Globe]
const COLORS = ['green', 'purple', 'amber', 'blue']
interface Props {
  create: (kind: Kind) => void
}
export function DocumentTemplates({ create }: Props) {
  return (
    <div className="template-grid">
      {DOCUMENT_KINDS.map((k, i) => {
        const Icon = ICONS[i]
        return (
          <button key={k} onClick={() => create(k)}>
            <span className={cn('tile', COLORS[i])}>
              <Icon />
            </span>
            <h3>{k} website</h3>
            <span>
              Dùng mẫu <ChevronRight size={15} />
            </span>
          </button>
        )
      })}
    </div>
  )
}
