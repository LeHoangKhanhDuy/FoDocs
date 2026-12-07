import { useState, type ReactNode } from 'react'
import { HardDrive, Menu, PanelLeftClose, PanelLeftOpen, ChevronRight, Building2 } from 'lucide-react'
import logo from '@/assets/FoDocsLogo.png'
import { NAVIGATION } from '@/config/navigation'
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
    <div className="app" data-collapsed={collapsed}>
      {mobile && <button className="scrim" aria-label="Đóng menu" onClick={() => menu(false)} />}
      <aside id="workspace-sidebar" className={mobile ? 'open' : ''}>
        <div className="brand">
          <img src={logo} alt="" width={48} height={48} className="size-12 shrink-0 object-contain" />
          <div>
            Fo<span>Docs</span>
            <small>FOTECH SOLUTIONS</small>
          </div>
        </div>
        <nav>
          {NAVIGATION.map(({ label: p, icon: Icon }, i) => {
            return (
              <div key={p}>
                {(i === 0 || i === 4) && <div className="nav-caption">{i === 0 ? 'KHÔNG GIAN LÀM VIỆC' : 'TÀI NGUYÊN'}</div>}
                <button onClick={() => nav(i)} className={page === i ? 'active' : ''}>
                  <Icon size={18} />
                  {p}
                  {page === i && <i />}
                </button>
              </div>
            )
          })}
        </nav>
        <div className="local">
          <HardDrive size={17} />
          <div>
            Lưu trữ cục bộ<small>Trên trình duyệt này</small>
          </div>
          <i />
        </div>
      </aside>
      <div className="workspace">
        <header className="top">
          <div>
            <button className="mobile-toggle" aria-label="Mở menu" aria-controls="workspace-sidebar" aria-expanded={mobile} onClick={() => menu(true)}>
              <Menu size={20} />
            </button>
            <button
              type="button"
              className="desktop-toggle"
              aria-label={toggleLabel}
              title={toggleLabel}
              aria-controls="workspace-sidebar"
              aria-expanded={!collapsed}
              onClick={() => setCollapsed((value) => !value)}
            >
              {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            </button>
            <em />
            Không gian làm việc
            <ChevronRight size={14} />
            <b>{NAVIGATION[page].label}</b>
          </div>
          <div className="account">
            <img src={logo} alt="" width={40} height={40} className="size-10 shrink-0 object-contain" />
            FoTech Solutions
          </div>
        </header>
        <main>
          {children}{' '}
          <footer className="footer">
            <Building2 size={14} /> FoTech Solutions <i /> Không gian quản lý tài liệu
          </footer>
        </main>
      </div>
    </div>
  )
}
