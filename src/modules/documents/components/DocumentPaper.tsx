import { dateLabel, formatCurrency, formatNumber } from '@/lib/format'
import { DOCUMENT_KINDS } from '@/modules/documents/types/documents.types'
import type { Doc } from '@/modules/documents/types/documents.types'
import { subtotal, total } from '@/modules/documents/utils/pricing.utils'
import { renderTerms } from '@/modules/documents/utils/templates.utils'
interface Props {
  d: Doc
}
export function DocumentPaper({ d }: Props) {
  return (
    <article className="paper">
      <header>
        <b>{d.supplier}</b>
        <span>{d.code}</span>
      </header>
      <p className="paper-date">Ngày {dateLabel(d.date)}</p>
      <h1>{d.title}</h1>
      <div className="parties">
        {[
          {
            title: 'Bên cung cấp (Bên A)',
            name: d.supplier,
            address: d.supplierAddress,
            tax: d.supplierTax,
            rep: d.supplierRep,
            role: d.supplierRole,
            email: d.supplierEmail,
          },
          {
            title: 'Khách hàng (Bên B)',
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
            {p.rep && (
              <p>
                Đại diện: {p.rep}
                {p.role && ' – ' + p.role}
              </p>
            )}
          </section>
        ))}
      </div>
      {d.schedule && (
        <div className="period">
          <b>
            {d.kind === DOCUMENT_KINDS[0]
              ? 'Hiệu lực báo giá'
              : d.kind === DOCUMENT_KINDS[1]
                ? 'Thời gian triển khai'
                : d.kind === DOCUMENT_KINDS[2]
                  ? 'Kỳ thuê website'
                  : 'Thời hạn sử dụng'}
          </b>
          <span>
            {dateLabel(d.schedule.start)} – {dateLabel(d.schedule.end)}
          </span>
        </div>
      )}
      <table>
        <thead>
          <tr>
            {['Hạng mục', 'SL', 'Đơn giá (đ)', 'Thành tiền (đ)'].map((t) => (
              <th key={t}>{t}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {d.items.map((it, i) => (
            <tr key={i}>
              <td>{it.name}</td>
              <td>{it.quantity}</td>
              <td>{formatNumber(it.price)}</td>
              <td>{formatNumber(it.price * it.quantity)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="totals">
        <p>
          Tạm tính <b>{formatCurrency(subtotal(d))}</b>
        </p>
        <p>
          Thuế ({d.tax}%) <b>{formatCurrency(total(d) - subtotal(d))}</b>
        </p>
        <p>
          Tổng cộng <b>{formatCurrency(total(d))}</b>
        </p>
      </div>
      <h3>{d.kind === DOCUMENT_KINDS[0] ? 'Điều kiện báo giá' : 'Điều khoản hợp đồng'}</h3>
      <div className="terms">
        {d.schedule
          ? renderTerms(d)
              .trim()
              .split(/\n\s*\n/)
              .map((block, i) => {
                const [heading, ...body] = block.split('\n')
                return (
                  <section className="article" key={i}>
                    <h4>
                      {d.kind === DOCUMENT_KINDS[0] ? '' : 'Điều '}
                      {i + 1}. {heading}
                    </h4>
                    <p>{body.join('\n')}</p>
                  </section>
                )
              })
          : d.terms}
      </div>
      <div className="sign">
        <section>
          <b>Đại diện bên A</b>
          <small>(Ký, ghi rõ họ tên)</small>
          <strong>{d.supplierRep}</strong>
        </section>
        <section>
          <b>{d.kind === DOCUMENT_KINDS[0] ? 'Xác nhận của khách hàng' : 'Đại diện bên B'}</b>
          <small>(Ký, ghi rõ họ tên)</small>
          <strong>{d.representative}</strong>
        </section>
      </div>
    </article>
  )
}
