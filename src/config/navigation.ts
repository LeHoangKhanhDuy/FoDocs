import { LayoutDashboard, Files, FileText, FileSignature, PanelsTopLeft } from 'lucide-react'
import { PATHS } from '@/routes/paths'
export const NAVIGATION = [
  { label: 'Tổng quan', path: PATHS.overview, icon: LayoutDashboard },
  { label: 'Tất cả tài liệu', path: PATHS.documents, icon: Files },
  { label: 'Báo giá', path: PATHS.quotes, icon: FileText },
  { label: 'Hợp đồng', path: PATHS.contracts, icon: FileSignature },
  { label: 'Thư viện mẫu', path: PATHS.templates, icon: PanelsTopLeft },
] as const
