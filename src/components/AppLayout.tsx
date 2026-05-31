import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { cx } from '@/lib/utils'

const NAV = [
  { to: '/', label: '首页', icon: '🏠', exact: true },
  { to: '/templates', label: '模板', icon: '🎞️' },
  { to: '/dictionary', label: '词典', icon: '📖' },
  { to: '/projects', label: '项目', icon: '🎬' },
  { to: '/tools', label: '工具', icon: '🧰' },
  { to: '/profile', label: '我的', icon: '👤' },
]

export function AppLayout() {
  const loc = useLocation()
  // 详情页等深层页面不显示底栏
  const hideNav =
    /^\/(template|technique|project|create|ai-generate|subtitle|admin|guide|search|favorites|video|videos)\b/.test(
      loc.pathname
    ) ||
    loc.pathname === '/admin' ||
    /^\/tools\//.test(loc.pathname)

  return (
    <div className="mx-auto max-w-[480px] min-h-full relative">
      <main className={cx('pt-safe', !hideNav && 'pb-nav')}>
        <Outlet />
      </main>

      {!hideNav && (
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-40">
          <div
            className="glass border-t border-[var(--color-line)] pb-safe"
            style={{ backdropFilter: 'blur(16px)' }}
          >
            <div className="flex items-stretch justify-around px-2 pt-2 pb-2">
              {NAV.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.exact}
                  className={({ isActive }) =>
                    cx(
                      'flex flex-col items-center gap-1 flex-1 py-1 rounded-xl transition',
                      isActive
                        ? 'text-[var(--color-brand)]'
                        : 'text-[var(--color-text-dim)]'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={cx(
                          'text-lg leading-none transition',
                          isActive && 'drop-shadow-[0_0_8px_rgba(53,224,212,0.7)]'
                        )}
                      >
                        {n.icon}
                      </span>
                      <span className="text-[10px] font-medium">{n.label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        </nav>
      )}
    </div>
  )
}

// ===== 详情页通用顶栏 =====
export function TopBar({
  title,
  right,
}: {
  title: string
  right?: React.ReactNode
}) {
  return (
    <header className="sticky top-0 z-30 glass border-b border-[var(--color-line)] pt-safe">
      <div className="flex items-center gap-2 px-4 h-12">
        <button
          onClick={() => history.back()}
          className="w-8 h-8 -ml-1 flex items-center justify-center rounded-lg active:bg-[var(--color-surface-2)] text-lg"
          aria-label="返回"
        >
          ‹
        </button>
        <h1 className="text-sm font-semibold truncate flex-1 text-center pr-6">
          {title}
        </h1>
        {right && <div className="absolute right-3">{right}</div>}
      </div>
    </header>
  )
}
