import { useState, type ReactNode } from 'react'
import { ChevronRight, HardDrive, Menu, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import logo from '@/assets/FoDocsLogo.png'
import { NAVIGATION } from '@/config/navigation'
import { cn } from '@/lib/cn'

interface Props {
  page: number
  mobile: boolean
  menu: (v: boolean) => void
  nav: (p: number) => void
  children: ReactNode
}
export function MainLayout({ page, mobile, menu, nav, children }: Props) {
  const [collapsed, setCollapsed] = useState(false)
  const toggleLabel = collapsed ? 'Mở thanh bên' : 'Thu gọn thanh bên'
  return (
    <div
      className="print:hidden [--sidebar:220px] max-[1151px]:[--sidebar:190px] max-[851px]:[--sidebar:0px] data-[collapsed=true]:[--sidebar:0px] [--footer:calc(36px+env(safe-area-inset-bottom,0px))]"
      data-collapsed={collapsed}
    >
      {mobile && <button className="fixed inset-0 z-40 bg-slate-900/40 min-[851px]:hidden" aria-label="Đóng menu" onClick={() => menu(false)} />}
      <aside
        id="workspace-sidebar"
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[220px] flex-col border-r border-slate-200 bg-white max-[1151px]:w-[190px]',
          collapsed && 'min-[851px]:hidden',
          !mobile && 'max-[851px]:hidden',
        )}
      >
        <div className="flex items-center gap-[11px] px-[23px] pt-[27px] pb-[33px] text-[26px] leading-none font-bold tracking-tight">
          <img src={logo} alt="" width={48} height={48} className="size-12 shrink-0 object-contain" />
          <div>
            Fo<span className="text-primary-600">Docs</span>
            <small className="mt-[7px] block text-[8px] tracking-[1.55px] text-slate-500">FOTECH SOLUTIONS</small>
          </div>
        </div>
        <nav className="px-[13px]">
          {NAVIGATION.map(({ label, icon: Icon }, i) => (
            <div key={label} className="last:mt-[18px] last:border-t last:border-slate-200 last:pt-2">
              {(i === 0 || i === 4) && (
                <div className="px-[13px] pt-4 pb-[11px] text-[9px] font-bold tracking-widest text-slate-500">{i === 0 ? 'KHÔNG GIAN LÀM VIỆC' : 'TÀI NGUYÊN'}</div>
              )}
              <button
                onClick={() => nav(i)}
                className={cn(
                  'my-[3px] flex w-full items-center gap-3 rounded-lg px-[13px] py-[11px] text-left font-medium',
                  page === i ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50',
                )}
              >
                <Icon size={18} />
                {label}
                {page === i && <i className="ml-auto size-[6px] rounded-full bg-emerald-600" />}
              </button>
            </div>
          ))}
        </nav>
        <div className="mx-[18px] mt-auto mb-5 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs font-semibold">
          <HardDrive size={17} />
          <div>
            Lưu trữ cục bộ<small className="block text-[10px] font-normal text-slate-500">Trên trình duyệt này</small>
          </div>
          <i className="ml-auto size-[6px] rounded-full bg-emerald-600" />
        </div>
      </aside>
      <div className="ml-(--sidebar) pb-(--footer)">
        <header className="flex h-[62px] items-center justify-between border-b border-slate-200 bg-white px-[20px] text-xs text-slate-500 max-[601px]:h-[52px] max-[601px]:px-3 max-[601px]:text-[10px]">
          <div className="flex items-center gap-3 max-[601px]:gap-2">
            <button className="min-[851px]:hidden" aria-label="Mở menu" aria-controls="workspace-sidebar" aria-expanded={mobile} onClick={() => menu(true)}>
              <Menu size={20} />
            </button>
            <button
              className="grid size-8 place-items-center rounded-md hover:bg-slate-100 max-[851px]:hidden"
              aria-label={toggleLabel}
              title={toggleLabel}
              aria-controls="workspace-sidebar"
              aria-expanded={!collapsed}
              onClick={() => setCollapsed((v) => !v)}
            >
              {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            </button>
            <em className="h-4 w-px bg-slate-200" />
            Không gian làm việc
            <ChevronRight size={14} />
            <b>{NAVIGATION[page].label}</b>
          </div>
          <div className="flex items-center gap-3 font-semibold text-slate-700 max-[601px]:text-[0px]">
            <img src={logo} alt="" width={40} height={40} className="size-10 shrink-0 object-contain" />
            FoTech Solutions
          </div>
        </header>
        <main className="p-[20px] max-[601px]:px-3 max-[601px]:py-[14px]">{children}</main>
        <footer className="fixed right-0 bottom-0 left-(--sidebar) z-10 flex h-(--footer) items-center justify-center gap-2 bg-slate-50 px-3 pb-[env(safe-area-inset-bottom,0px)] text-[10px] text-slate-500">
          FoTech Solutions
          <i className="h-[10px] w-px bg-slate-200" />
          Không gian quản lý tài liệu
        </footer>
      </div>
    </div>
  )
}
