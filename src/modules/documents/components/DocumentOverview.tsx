import { memo } from 'react'
import { Check, Plus, ArrowUpRight, FileText, Layers3, FileCheck2, FileSignature } from 'lucide-react'
import { cn } from '@/lib/cn'
function Artwork() {
  return (
    <div className="art" aria-hidden="true">
      <div className="art-grid" />
      <div className="sheet back" />
      <div className="sheet middle" />
      <div className="sheet front">
        <div className="art-logo">
          F<span> /</span>
        </div>
        <i />
        <i />
        <b />
        <div className="art-table" />
        <div className="art-sign">Fotech</div>
      </div>
      <div className="art-seal">
        <Check />
      </div>
      <span className="star a">✦</span>
      <span className="star b">✦</span>
    </div>
  )
}
const CARDS = [
  { label: 'Tổng tài liệu', icon: Layers3, color: 'green', page: 1 },
  { label: 'Báo giá', icon: FileText, color: 'blue', page: 2 },
  { label: 'Hợp đồng', icon: FileSignature, color: 'purple', page: 3 },
  { label: 'Đã duyệt', icon: FileCheck2, color: 'amber', page: 1 },
]
interface Props {
  counts: number[]
  create: () => void
  onSelect: (p: number, approved: boolean) => void
}
export const DocumentOverview = memo(function DocumentOverview({ counts, create, onSelect }: Props) {
  return (
    <>
      {' '}
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span /> KHÔNG GIAN TÀI LIỆU
          </div>
          <h1>Tổng quan tài liệu</h1>
          <p>Quản lý báo giá và hợp đồng website tại một nơi.</p>
          <button onClick={() => create()}>
            <Plus size={17} />
            Tạo tài liệu
          </button>
        </div>
        <Artwork />
      </section>
      <div className="stats">
        {CARDS.map(({ label, icon: Icon, color, page }, i) => (
          <button key={label} onClick={() => onSelect(page, i === 3)}>
            <div className={cn('tile', color)}>
              <Icon size={20} />
            </div>
            <ArrowUpRight className="stat-arrow" size={15} />
            <small>{label}</small>
            <strong>{String(counts[i]).padStart(2, '0')}</strong>
          </button>
        ))}
      </div>
    </>
  )
})
