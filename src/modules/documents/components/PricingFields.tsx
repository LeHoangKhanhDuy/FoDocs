import { FormInput } from '@/components/ui/FormInput'
import type { FieldErrors } from '@/modules/documents/utils/validation.utils'
import { Plus, Trash2 } from 'lucide-react'
import { formatCurrency, formatNumber, dateLabel } from '@/lib/format'
import { DOCUMENT_KINDS, type Doc } from '@/modules/documents/types/documents.types'
import { total } from '@/modules/documents/utils/pricing.utils'
interface Props {
  errors: FieldErrors
  d: Doc
  patch: (v: Partial<Doc>) => void
}
export function PricingFields({ d, patch, errors }: Props) {
  return (
    <>
      <h3>{d.kind === 'Hợp đồng mua bán' ? 'Danh mục mua bán' : 'Hạng mục dịch vụ'}</h3>
      {d.schedule && (d.kind === 'Hợp đồng thuê' || d.kind === DOCUMENT_KINDS[3]) && (
        <p className="mt-1.5 mb-3 text-xs text-slate-500">
          Nhập giá cho toàn bộ kỳ dịch vụ từ {dateLabel(d.schedule.start)} đến {dateLabel(d.schedule.end)}.
        </p>
      )}
      {d.items.map((it, i) => (
        <div
          className="mb-2.5 grid grid-cols-[2fr_.7fr_1fr_auto] items-end gap-3 max-[601px]:grid-cols-[1fr_1fr_auto] max-[601px]:[&>label:first-child]:col-span-full [&_button]:p-2"
          key={i}
        >
          {(['name', 'quantity', 'price'] as const).map((k, j) => (
            <FormInput
              key={k}
              name={k + '-' + i}
              error={errors[k + '-' + i]}
              label={['Tên hạng mục', 'Số lượng', 'Đơn giá (đ)'][j]}
              placeholder={['Nhập tên hạng mục', 'Nhập số lượng', 'Nhập đơn giá'][j]}
              required
              type={k === 'quantity' ? 'number' : 'text'}
              inputMode={k === 'price' ? 'numeric' : undefined}
              min={j === 1 ? 1 : 0}
              step="1"
              value={k === 'name' ? it.name : !Number.isFinite(it[k]) ? '' : k === 'price' ? formatNumber(it.price) : it.quantity}
              onChange={(e) =>
                patch({
                  items: d.items.map((v, n) =>
                    n === i
                      ? {
                          ...v,
                          [k]:
                            k === 'price'
                              ? e.target.value.replace(/[.\s]/g, '').match(/^\d+$/)
                                ? Number(e.target.value.replace(/[.\s]/g, ''))
                                : NaN
                              : k === 'quantity'
                                ? e.target.valueAsNumber
                                : e.target.value,
                        }
                      : v,
                  ),
                })
              }
            />
          ))}
          <button type="button" aria-label="Xóa hạng mục" disabled={d.items.length === 1} onClick={() => patch({ items: d.items.filter((_, n) => n !== i) })}>
            <Trash2 size={17} />
          </button>
        </div>
      ))}
      <button
        className="inline-flex items-center justify-center gap-2 rounded-lg px-[14px] py-[9px] text-xs font-semibold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
        type="button"
        onClick={() =>
          patch({
            items: [...d.items, { name: '', quantity: 1, price: NaN }],
          })
        }
      >
        <Plus size={16} />
        Thêm hạng mục
      </button>
      <div className="grid grid-cols-2 gap-3 max-[601px]:grid-cols-1 mt-4">
        <FormInput
          label="Thuế (%)"
          name="tax"
          error={errors.tax}
          placeholder="Nhập thuế suất"
          type="number"
          min="0"
          max="100"
          step="0.01"
          value={d.tax}
          onChange={(e) => patch({ tax: Number(e.target.value) })}
        />
        <label>
          Tổng cộng<strong>{formatCurrency(total(d))}</strong>
        </label>
      </div>
    </>
  )
}
