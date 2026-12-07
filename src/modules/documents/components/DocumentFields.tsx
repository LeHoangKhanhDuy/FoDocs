import { FormInput } from '@/components/ui/FormInput'
import type { FieldErrors } from '@/modules/documents/utils/validation.utils'
import { DocumentDateField } from '@/modules/documents/components/DocumentDateField'
import { ChoiceGroup } from '@/components/ui/ChoiceGroup'
import { DOCUMENT_KINDS, TEMPLATE_LABELS, DOCUMENT_STATUSES, type Kind, type Doc } from '@/modules/documents/types/documents.types'
interface Props {
  errors: FieldErrors
  d: Doc
  patch: (v: Partial<Doc>) => void
  changeKind: (v: Kind) => void
}
export function DocumentFields({ d, patch, changeKind, errors }: Props) {
  const field = (
    label: string,
    key:
      | 'code'
      | 'title'
      | 'client'
      | 'address'
      | 'taxId'
      | 'representative'
      | 'supplier'
      | 'supplierAddress'
      | 'supplierTax'
      | 'supplierRole'
      | 'clientRole'
      | 'supplierEmail'
      | 'clientEmail'
      | 'supplierRep',
    required = false,
  ) => (
    <FormInput
      name={key}
      label={label}
      error={errors[key]}
      placeholder={key.endsWith('Email') ? 'Ví dụ: lienhe@congty.vn' : 'Nhập ' + label.toLocaleLowerCase('vi')}
      required={required}
      type={key.endsWith('Email') ? 'email' : 'text'}
      value={d[key] ?? ''}
      onChange={(e) => patch({ [key]: e.target.value })}
    />
  )
  return (
    <>
      <h3>Thông tin tài liệu</h3>
      <div className="grid grid-cols-2 gap-3 max-[601px]:grid-cols-1">
        <ChoiceGroup
          label="Loại tài liệu"
          options={d.kind === 'Hợp đồng thuê' ? [...DOCUMENT_KINDS, d.kind] : DOCUMENT_KINDS}
          labels={TEMPLATE_LABELS}
          value={d.kind}
          onChange={changeKind}
        />
        {field('Mã tài liệu', 'code', true)}
        {field('Tên tài liệu', 'title', true)}
        <DocumentDateField label="Ngày lập" value={d.date} onChange={(date) => patch({ date })} />
        <ChoiceGroup label="Trạng thái" options={DOCUMENT_STATUSES} value={d.status} onChange={(status) => patch({ status })} />
      </div>
      <h3>{d.kind === 'Hợp đồng mua bán' ? 'Bên bán' : 'Bên cung cấp'}</h3>
      <div className="grid grid-cols-2 gap-3 max-[601px]:grid-cols-1">
        {field('Tên đơn vị', 'supplier', true)}
        {field('Mã số thuế', 'supplierTax')}
        {field('Địa chỉ', 'supplierAddress')}
        {field('Người đại diện', 'supplierRep', true)}
        {field('Chức vụ', 'supplierRole')}
        {field('Email liên hệ', 'supplierEmail', true)}
      </div>
      <h3>{d.kind === 'Hợp đồng mua bán' ? 'Bên mua' : 'Khách hàng'}</h3>
      <div className="grid grid-cols-2 gap-3 max-[601px]:grid-cols-1">
        {field('Tên khách hàng', 'client', true)}
        {field('Mã số thuế', 'taxId')}
        {field('Địa chỉ', 'address')}
        {field('Người đại diện', 'representative', true)}
        {field('Chức vụ', 'clientRole')}
        {field('Email liên hệ', 'clientEmail', true)}
      </div>
    </>
  )
}
