import watermark from '@/assets/FINA_Logo.png'
import { dateLabel, formatCurrency, formatNumber } from '@/lib/format'
import { DOCUMENT_KINDS } from '@/modules/documents/types/documents.types'
import type { Doc } from '@/modules/documents/types/documents.types'
import { subtotal, total } from '@/modules/documents/utils/pricing.utils'
import { renderTerms } from '@/modules/documents/utils/templates.utils'
interface Props {
  d: Doc
}
export function DocumentPaper({ d }: Props) {
  const tasks = d.kind === 'Báo giá'
  return (
    <article className="relative isolate mx-auto min-h-[770px] max-w-[760px] bg-white p-9 leading-[1.55] wrap-anywhere text-slate-900 [print-color-adjust:exact] max-[601px]:p-[14px] max-[601px]:text-[11px] print:text-[11pt] print:leading-[1.42] print:static print:block print:m-0 print:h-auto print:max-h-none print:min-h-0 print:w-full print:max-w-none print:overflow-visible print:border-0 print:bg-white print:box-decoration-clone print:p-[16mm]">
      <img
        src={watermark}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[65%] max-w-[130mm] -translate-1/2 select-none opacity-[0.075] print:fixed"
      />
      <header className="flex justify-between gap-3 border-b-2 border-[#2B7FFF] pb-2.5 text-[#2B7FFF] print:[print-color-adjust:exact]">
        <b>{d.supplier}</b>
        <span>{d.code}</span>
      </header>
      <p className="mt-2 text-right text-xs">Ngày {dateLabel(d.date)}</p>
      <h1 className="my-6 text-center text-2xl font-bold text-[#2B7FFF] uppercase max-[601px]:text-lg print:text-[18pt]">{d.title}</h1>
      <div className="mb-5 grid grid-cols-2 gap-5 [&_small]:block [&_small]:text-slate-500 [&_strong]:block print:[&_section]:break-inside-avoid">
        {[
          {
            title: d.kind === 'Hợp đồng mua bán' ? 'Bên bán (Bên A)' : 'Bên cung cấp (Bên A)',
            name: d.supplier,
            address: d.supplierAddress,
            tax: d.supplierTax,
            rep: d.supplierRep,
            role: d.supplierRole,
            email: d.supplierEmail,
          },
          {
            title: d.kind === 'Hợp đồng mua bán' ? 'Bên mua (Bên B)' : 'Khách hàng (Bên B)',
            name: d.client,
            address: d.address,
            tax: d.taxId,
            rep: d.representative,
            role: d.clientRole,
            email: d.clientEmail,
          },
        ].map((p) => (
          <section key={p.title}>
            <small>{p.title}</small>
            <strong>{p.name}</strong>
            {p.email && <p>Email: {p.email}</p>}
            {p.address && <p>{p.address}</p>}
            {p.tax && <p>MST: {p.tax}</p>}
            {p.rep && <p>Người đại diện: {p.rep}</p>}
            {p.role && <p>Chức vụ: {p.role}</p>}
          </section>
        ))}
      </div>
      {d.schedule && (
        <div className="my-[15px] flex justify-between gap-3 border-y border-[#2B7FFF]/25 bg-[#2B7FFF]/10 px-2.5 py-2 text-[.92em] print:break-inside-avoid">
          <b>
            {d.kind === DOCUMENT_KINDS[0]
              ? 'Hiệu lực báo giá'
              : d.kind === DOCUMENT_KINDS[1]
                ? 'Thời gian triển khai'
                : d.kind === 'Hợp đồng mua bán'
                  ? 'Thời hạn bàn giao'
                  : d.kind === 'Hợp đồng thuê'
                    ? 'Kỳ thuê website'
                    : 'Thời hạn sử dụng'}
          </b>
          <span>
            {dateLabel(d.schedule.start)} – {dateLabel(d.schedule.end)}
          </span>
        </div>
      )}
      <table className="w-full border-collapse [&_:is(th,td)]:border [&_:is(th,td)]:border-slate-300 [&_:is(th,td)]:p-2 [&_:is(th,td)]:text-right [&_th]:bg-[#2B7FFF]/10 [&_tr>:first-child]:text-left print:[&_tr]:break-inside-avoid print:[&_th]:[print-color-adjust:exact]">
        <thead>
          <tr>
            {(tasks ? ['Tên công việc', 'Hoàn thành', 'Bảo hành sau nghiệm thu', 'SL', 'Đơn giá (đ)', 'Thành tiền (đ)'] : ['Hạng mục', 'SL', 'Đơn giá (đ)', 'Thành tiền (đ)']).map(
              (t) => (
                <th key={t} scope="col" className={t === 'SL' ? 'whitespace-nowrap' : undefined}>
                  {t}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {d.items.map((it, i) => (
            <tr key={i}>
              <td>{it.name}</td>
              {tasks && (
                <>
                  <td>{it.completionDays == null ? '—' : it.completionDays + ' ngày'}</td>
                  <td>{it.warrantyDays == null ? '—' : it.warrantyDays === 0 ? 'Không bảo hành' : it.warrantyDays + ' ngày'}</td>
                </>
              )}
              <td className="whitespace-nowrap">{it.quantity}</td>
              <td>{formatNumber(it.price)}</td>
              <td>{formatNumber(it.price * it.quantity)}</td>
            </tr>
          ))}
        </tbody>
        {tasks && (
          <tfoot className="bg-[#2B7FFF]/5 font-semibold print:table-row-group">
            <tr>
              <th scope="row">Tổng cộng</th>
              <td className="whitespace-nowrap">
                {d.items.every((item) => item.completionDays != null) ? formatNumber(d.items.reduce((sum, item) => sum + (item.completionDays ?? 0), 0)) + ' ngày' : '—'}
              </td>
              <td />
              <td className="whitespace-nowrap">{formatNumber(d.items.reduce((sum, item) => sum + item.quantity, 0))}</td>
              <td />
              <td className="whitespace-nowrap">{formatNumber(subtotal(d))}</td>
            </tr>
          </tfoot>
        )}
      </table>
      <div className="mt-2.5 mb-[15px] ml-auto max-w-[280px] print:break-inside-avoid [&_p]:flex [&_p]:justify-between [&_p]:gap-3 [&_p:last-child]:border-t [&_p:last-child]:border-slate-300 [&_p:last-child]:pt-1">
        {!tasks && (
          <p>
            Tạm tính <b>{formatCurrency(subtotal(d))}</b>
          </p>
        )}
        <p>
          Thuế ({d.tax}%) <b>{formatCurrency(total(d) - subtotal(d))}</b>
        </p>
        <p>
          Tổng cộng <b>{formatCurrency(total(d))}</b>
        </p>
      </div>
      <h3 className="break-after-avoid font-bold">{d.kind === DOCUMENT_KINDS[0] ? 'Điều kiện báo giá' : 'Điều khoản hợp đồng'}</h3>
      <div className="text-justify whitespace-pre-line">
        {d.schedule
          ? renderTerms(d)
              .trim()
              .split(/\n\s*\n/)
              .map((block, i) => {
                const [heading, ...body] = block.split('\n')
                return (
                  <section
                    className="my-2.5 print:break-inside-avoid [&_h4]:break-after-avoid [&_h4]:font-semibold [&_h4]:text-[#225ba8] [&_p]:[orphans:3] [&_p]:[widows:3]"
                    key={i}
                  >
                    <h4 className="text-left">
                      {d.kind === DOCUMENT_KINDS[0] ? '' : 'Điều '}
                      {i + 1}. {heading}
                    </h4>
                    <p>{body.join('\n')}</p>
                  </section>
                )
              })
          : d.terms}
      </div>
      <div className="mt-[30px] grid grid-cols-2 gap-5 text-center print:mt-5 print:break-inside-avoid [&_small]:block [&_strong]:mt-12 [&_strong]:block">
        <section>
          <b>Đại diện bên A</b>
          <small>(Ký, ghi rõ họ tên và đóng dấu)</small>
          <strong>{d.supplierRep}</strong>
        </section>
        <section>
          <b>Đại diện bên B</b>
          <small>(Ký, ghi rõ họ tên và đóng dấu)</small>
          <strong>{d.representative}</strong>
        </section>
      </div>
    </article>
  )
}
