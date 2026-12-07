const NUMBER_FORMAT = new Intl.NumberFormat('vi-VN')
export const formatNumber = (value: number) => NUMBER_FORMAT.format(value)
export const formatCurrency = (value: number) => formatNumber(Math.round(value)) + 'đ'
export const removeAccents = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
export const dateLabel = (s: string) => s.split('-').reverse().join('/')
export const localDate = (d = new Date()) => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')
