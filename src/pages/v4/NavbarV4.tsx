import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, MessageSquare } from 'lucide-react'
import { cn } from '@/lib/utils'

const PURPLE = '#5B2C82'

const NAV_LINKS = [
  { label: 'Workforce', path: '/agents' },
  { label: 'Studios', path: '/studios' },
  { label: 'Practice', path: '/practice' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Platform', path: '/platform' },
  { label: 'Contact', path: '/contact' },
]

export default function NavbarV4() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="flex items-center justify-between h-[68px]">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-[22px] h-[22px] rounded-[4px] bg-agent flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 10L6 2L10 10H8.5L6 5.5L3.5 10H2Z" fill="white"/>
              </svg>
            </div>
            <span className="text-[15px] font-bold text-ink">di-matrix</span>
            <span className="text-[11px] font-medium text-agent">.ai</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {/* Chat 入口 */}
            <Link
              to="/chat"
              className={cn(
                "inline-flex items-center gap-1.5 text-[13px] font-semibold transition-all",
                location.pathname === '/chat'
                  ? "text-white px-3 h-7 rounded-full shadow-sm"
                  : "hover:opacity-80"
              )}
              style={
                location.pathname === '/chat'
                  ? { backgroundColor: PURPLE }
                  : { color: PURPLE }
              }
            >
              <MessageSquare size={13} strokeWidth={2.4} />
              Chat
              <span
                className="inline-block px-1 py-px rounded-[3px] text-[8.5px] font-bold tracking-wider"
                style={{
                  backgroundColor: location.pathname === '/chat' ? 'rgba(255,255,255,0.2)' : `${PURPLE}15`,
                  color: location.pathname === '/chat' ? '#fff' : PURPLE,
                }}
              >
                NEW
              </span>
            </Link>

            {/* 普通导航链接 */}
            {NAV_LINKS.filter(l => l.path !== '/platform').map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-[13px] font-medium transition-colors hover:text-agent",
                  location.pathname === link.path || location.pathname.startsWith(link.path + '/')
                    ? "text-agent font-semibold"
                    : "text-ink-soft"
                )}
              >
                {link.label}
              </Link>
            ))}
            {/* Platform 开放平台入口 */}
            <Link
              to="/platform"
              className={cn(
                "text-[13px] font-medium transition-colors hover:text-agent",
                location.pathname === '/platform'
                  ? "text-agent font-semibold"
                  : "text-ink-soft"
              )}
            >
              Platform
            </Link>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/signup"
              className="text-[13px] font-medium text-ink-soft hover:text-ink transition-colors"
            >
              Sign in
            </Link>
            <Link
              to="/signup"
              className="h-8 px-4 rounded-md bg-agent text-white text-[13px] font-semibold flex items-center hover:bg-agent-deep transition-colors"
            >
              Try Free →
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-border px-6 py-4 space-y-2">
          <Link
            to="/chat"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2.5 rounded-lg font-semibold text-sm"
            style={{ backgroundColor: `${PURPLE}10`, color: PURPLE }}
          >
            <MessageSquare size={15} strokeWidth={2.4} />
            <span className="flex-1">Chat · 与小迪对话</span>
            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold tracking-wider" style={{ backgroundColor: PURPLE, color: '#fff' }}>NEW</span>
          </Link>
          <div className="border-t border-border my-2" />
          {NAV_LINKS.filter(l => l.path !== '/platform').map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "block px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                location.pathname === link.path
                  ? "bg-warm-soft/60 text-agent"
                  : "text-ink-soft hover:text-agent hover:bg-warm-soft/40"
              )}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/platform"
            onClick={() => setMobileOpen(false)}
            className={cn(
              "block px-3 py-2 rounded-lg text-sm font-semibold border transition-colors",
              location.pathname === '/platform'
                ? "bg-agent/10 text-agent border-agent/20"
                : "text-agent border-agent/20 hover:bg-agent/5"
            )}
          >
            Platform · 开放平台
          </Link>
          <div className="pt-3 border-t border-border flex flex-col gap-2">
            <Link to="/signup" className="text-sm text-ink-soft">Sign in</Link>
            <Link
              to="/signup"
              className="h-10 px-4 rounded-md bg-agent text-white text-sm font-semibold flex items-center justify-center"
            >
              Try Free →
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
