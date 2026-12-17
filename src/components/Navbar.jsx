import { useEffect, useState } from 'react'
import { Download, Menu, X, ArrowUpRight } from 'lucide-react'
import { trackDownload } from '../utils/trackDownload'

const NAV_LINKS = [
  { label: 'Home', href: '#', desc: 'Overview & direct APK download' },
  { label: 'Features', href: '#features', desc: 'Audio engine, vinyl mode & 8D sound' },
  { label: 'Preview', href: '#preview', desc: 'App screens & player modes' },
  { label: 'Install', href: '#install', desc: '3-step Android APK setup guide' },
  { label: 'Changelog', href: '#changelog', desc: 'Latest release notes & FAQ' },
]

export default function Navbar({ release }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#1B2821]/80 bg-[#050806]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Wordmark */}
          <a
            href="#"
            onClick={closeMenu}
            className="flex items-center gap-2.5 focus:outline-none"
          >
            <img
              src="/logo.webp"
              alt="TunesWave logo"
              className="h-9 w-9 rounded-lg object-cover"
            />
            <span className="text-[18px] font-bold tracking-tight text-[#F4F7F5]">
              Tunes<span className="text-[#22E584]">Wave</span>
            </span>
          </a>

          {/* Universal Burger Menu Button Only */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1B2821] bg-[#0B110E] text-[#F4F7F5] transition-colors duration-150 hover:border-[#22E584]/60 hover:text-[#22E584]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Slide-Out Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40">
          <div
            onClick={closeMenu}
            className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <aside
            aria-label="Site navigation"
            className="fixed top-16 right-0 bottom-0 flex w-full max-w-sm flex-col justify-between border-l border-[#1B2821] bg-[#070C09] p-5 shadow-2xl"
          >
            <nav className="space-y-1">
              <p className="px-3 pb-2 font-mono text-[11px] uppercase tracking-widest text-[#5F6E66]">
                Menu
              </p>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="group flex items-center justify-between rounded-xl border border-transparent px-3.5 py-3 transition-colors duration-150 hover:border-[#1B2821] hover:bg-[#0E1712]"
                >
                  <div>
                    <div className="text-[15px] font-semibold text-[#F4F7F5] group-hover:text-[#22E584]">
                      {link.label}
                    </div>
                    <div className="mt-0.5 text-xs text-[#98A69E]">{link.desc}</div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#5F6E66] transition-colors group-hover:text-[#22E584]" />
                </a>
              ))}
            </nav>

            <div className="border-t border-[#1B2821] pt-4">
              <div className="mb-3 flex items-center justify-between px-1 font-mono text-xs text-[#98A69E]">
                <span>{release.version}</span>
                <span>
                  {release.minAndroid} • {release.sizeLabel}
                </span>
              </div>
              <a
                href={release.downloadUrl}
                onClick={() => {
                  trackDownload(release?.version)
                  closeMenu()
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#22E584] px-4 py-3 text-sm font-bold text-[#050806] transition-colors duration-150 hover:bg-[#3BF096] active:scale-[0.99]"
              >
                <Download className="h-4 w-4 stroke-[2.25]" />
                <span>Download APK ({release.sizeLabel})</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}