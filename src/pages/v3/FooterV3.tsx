import { Link } from 'react-router-dom'
import { Zap } from 'lucide-react'

export default function FooterV3() {
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-5 h-5 rounded bg-agent flex items-center justify-center">
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                  <path d="M2 10L6 2L10 10H8.5L6 5.5L3.5 10H2Z" fill="white"/>
                </svg>
              </div>
              <span className="text-sm font-bold">di-matrix</span>
              <span className="text-[10px] text-agent">.ai</span>
            </div>
            <p className="text-xs text-white/50 leading-relaxed max-w-[240px]">
              AI Agents that get work done for cross-border businesses.
            </p>
            <div className="mt-4 flex items-center gap-2 text-[10px] text-white/40 font-mono-jb">
              <span className="w-2 h-2 rounded-full bg-hk animate-pulse" />
              All systems operational
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-[11px] font-semibold text-white/70 uppercase tracking-wider mb-4 font-mono-jb">
              Product
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'All Agents', to: '/agents' },
                { label: 'Practice', to: '/practice' },
                { label: 'Pricing', to: '/pricing' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-xs text-white/50 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[11px] font-semibold text-white/70 uppercase tracking-wider mb-4 font-mono-jb">
              Company
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'Contact', to: '/contact' },
                { label: 'Partners', to: '/contact?intent=partner' },
                { label: 'Platform', to: '/platform' },
                { label: 'Ecosystem', to: '/ecosystem' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-xs text-white/50 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Compliance */}
          <div>
            <h4 className="text-[11px] font-semibold text-white/70 uppercase tracking-wider mb-4 font-mono-jb">
              Compliance
            </h4>
            <ul className="space-y-2">
              {['PDPO · GDPR', 'SOC 2 Roadmap', 'Data Residency'].map((item) => (
                <li key={item}>
                  <span className="text-xs text-white/50">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10">
          {/* Powered by TokenOcean */}
          <div className="flex items-center gap-2.5 mb-5 pb-5 border-b border-white/10">
            <div className="h-6 w-6 rounded-md bg-sky-500/20 flex items-center justify-center">
              <Zap size={11} className="text-sky-400" />
            </div>
            <span className="text-[11px] text-white/30 font-mono">Powered by</span>
            <a href="https://tokenocean.net" target="_blank" rel="noopener noreferrer"
              className="text-[11px] font-semibold text-sky-400/70 hover:text-sky-400 transition-colors">
              TokenOcean Global Compute
            </a>
            <span className="text-white/20 text-[10px] ml-auto">Token Gateway · Cloud & GPU · IDC Finder</span>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-[10px] text-white/40 font-mono-jb">
              © 2025 Di-Matrix Technology · Built in Hong Kong
            </p>
            <p className="text-[10px] text-white/40">
              Console: brain.di-matrix.com
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
