import { memo } from 'react'
import { Check, Plus, ArrowUpRight, FileText, Layers3, FileCheck2, FileSignature } from 'lucide-react'
import { cn } from '@/lib/cn'
function Artwork() {
  return (
    <div
      className="pointer-events-none absolute inset-y-0 right-0 w-[43%] max-[1151px]:w-[39%] max-[851px]:w-2/5 max-[601px]:right-[6%] max-[601px]:w-[29%] max-[601px]:origin-right max-[601px]:scale-[.66]"
      aria-hidden="true"
    >
      <div className="absolute -inset-x-8 -inset-y-24 rotate-[-14deg] -skew-x-12 bg-[linear-gradient(#b1f2cc18_1px,transparent_1px),linear-gradient(90deg,#b1f2cc18_1px,transparent_1px)] bg-size-[29px_29px] mask-linear-to-r mask-linear-from-transparent mask-linear-to-black" />
      <div className="absolute left-[39%] top-[17%] h-[153px] w-[125px] rounded-lg shadow-[3px_8px_0_#073a2c25] max-[601px]:left-0 translate-x-[20px] -translate-y-[5px] rotate-[20deg] border border-[#93cbb4] bg-[#52a98d]" />
      <div className="absolute left-[39%] top-[17%] h-[153px] w-[125px] rounded-lg shadow-[3px_8px_0_#073a2c25] max-[601px]:left-0 translate-x-[9px] -translate-y-[7px] rotate-[8deg] bg-[#aad8c2]" />
      <div className="absolute left-[39%] top-[17%] h-[153px] w-[125px] rounded-lg shadow-[3px_8px_0_#073a2c25] max-[601px]:left-0 -rotate-[10deg] bg-linear-to-br from-[#fafcf4] to-[#d1e8d9] p-[15px] text-[#277056] [&_i]:mt-[5px] [&_i]:block [&_i]:h-[3px] [&_i]:w-3/5 [&_i]:bg-[#a0bfac] [&_i+i]:w-2/5 [&_b]:mt-[13px] [&_b]:block [&_b]:h-[5px] [&_b]:bg-[#669d81]">
        <div className="text-[21px] leading-none font-black [&_span]:text-[#83ac95]">
          F<span> /</span>
        </div>
        <i />
        <i />
        <b />
        <div className="h-[35px] border-b border-[#a9c9b6] bg-[repeating-linear-gradient(0deg,transparent_0_8px,#a9c9b6_8px_9px)]" />
        <div className="mt-[5px] text-right font-serif font-bold italic">Fotech</div>
      </div>
      <div className="absolute top-[65%] left-[calc(39%+86px)] grid size-[41px] -rotate-[10deg] place-items-center rounded-full border-4 border-[#e2f7c8] bg-[#c1eb9b] text-[#146443] shadow-md max-[601px]:left-[85px]">
        <Check />
      </div>
      <span className="absolute text-[#bbe2b7] top-[30%] left-1/4 text-[19px]">✦</span>
      <span className="absolute text-[#bbe2b7] right-[11%] bottom-[24%] text-[13px]">✦</span>
    </div>
  )
}
const CARDS = [
  { label: 'Tổng tài liệu', icon: Layers3, color: 'bg-emerald-50 text-emerald-700', page: 1 },
  { label: 'Báo giá', icon: FileText, color: 'bg-sky-50 text-sky-700', page: 2 },
  { label: 'Hợp đồng', icon: FileSignature, color: 'bg-violet-50 text-violet-600', page: 3 },
  { label: 'Đã duyệt', icon: FileCheck2, color: 'bg-amber-50 text-amber-700', page: 1 },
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
      <section className="relative isolate flex min-h-[201px] items-center overflow-hidden rounded-[14px] bg-linear-[112deg,#063f35,#0b604c_70%,#178565] text-white max-[601px]:min-h-[180px]">
        <div className="z-10 px-[31px] py-6 max-[601px]:max-w-3/4 max-[601px]:p-[18px]">
          <div className="flex items-center gap-2 text-[9px] font-semibold tracking-[1.8px] text-[#b2e2cf] [&_span]:h-[2px] [&_span]:w-[17px] [&_span]:bg-[#75c9a6]">
            <span /> KHÔNG GIAN TÀI LIỆU
          </div>
          <h1 className="my-[9px] text-[clamp(28px,2.6vw,42px)] leading-tight font-semibold tracking-tight max-[601px]:text-[26px]">Tổng quan tài liệu</h1>
          <p className="text-sm text-emerald-100">Quản lý báo giá và hợp đồng website tại một nơi.</p>
          <button
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-[14px] py-[9px] text-xs font-semibold text-emerald-900 hover:bg-emerald-50"
            onClick={() => create()}
          >
            <Plus size={17} />
            Tạo tài liệu
          </button>
        </div>
        <Artwork />
      </section>
      <div className="my-[18px] mb-[23px] grid grid-cols-4 gap-[14px] max-[1151px]:gap-2.5 max-[601px]:my-3 max-[601px]:grid-cols-2">
        {CARDS.map(({ label, icon: Icon, color, page }, i) => (
          <button
            className="grid grid-cols-[1fr_auto] items-center gap-[7px] rounded-lg bg-white px-[18px] py-[15px] text-left hover:ring-2 hover:ring-primary-100 max-[601px]:p-3"
            key={label}
            onClick={() => onSelect(page, i === 3)}
          >
            <div className={cn('inline-grid size-9 place-items-center rounded-lg', color)}>
              <Icon size={20} />
            </div>
            <ArrowUpRight className="self-start text-slate-400" size={15} />
            <small className="text-xs font-medium text-slate-500">{label}</small>
            <strong className="text-[25px] leading-none tracking-tight">{String(counts[i]).padStart(2, '0')}</strong>
          </button>
        ))}
      </div>
    </>
  )
})
