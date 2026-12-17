import {
  Download,
  Play,
  Zap,
  Heart,
  Smartphone,
  ShieldCheck,
  Search,
  Home,
  Settings,
} from 'lucide-react'

const TRUST_ITEMS = [
  { icon: Zap, title: 'Fast & Smooth', subtitle: 'Zero-Ad Playback' },
  { icon: Heart, title: 'Save Your', subtitle: 'Favourite Songs' },
  { icon: Smartphone, title: 'Lightweight', subtitle: 'App Size' },
  { icon: ShieldCheck, title: '100% Safe &', subtitle: 'Direct APK' },
]

const MOCK_TRACKS = [
  { title: 'Vazhithunaiye', artist: 'Leon James • Tamil', color: 'from-emerald-500 to-teal-700' },
  { title: 'Munbe Vaa', artist: 'A.R. Rahman • Melody', color: 'from-sky-500 to-indigo-700' },
  { title: 'Hukum (Live 8D)', artist: 'Anirudh • Mass Hit', color: 'from-amber-500 to-orange-700' },
]

export default function Hero({ release }) {
  const handleDownloadClick = () => {
    const payload = JSON.stringify({
      version: release?.version || 'Latest',
      referrer: document.referrer || 'Direct',
    })

    const blob = new Blob([payload], { type: 'application/json' })
    const sent = navigator.sendBeacon('/api/track-download', blob)

    if (!sent) {
      fetch('/api/track-download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: payload,
      }).catch(() => {})
    }
  }

  return (
    <section className="relative overflow-hidden border-b border-[#1B2821] bg-[#050806]">
      {/* Subtle Top-Right & Bottom-Left Ambient Emerald Wash */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-[#22E584]/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 h-[320px] w-[320px] rounded-full bg-[#22E584]/8 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Copy + CTAs */}
          <div className="lg:col-span-7">
            {/* Two-Line Headline */}
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-[#F4F7F5] sm:text-5xl lg:text-[58px]">
              Listen to Your
              <span className="block text-[#22E584]">Favourite Music</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#98A69E] sm:text-lg">
              Stream, discover, and play your local songs with spinning vinyl mode, live 8D audio,
              and synced lyrics — anytime, anywhere.
            </p>

            {/* Primary & Secondary Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={release.downloadUrl}
                onClick={handleDownloadClick}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#22E584] px-7 py-3.5 text-sm font-bold text-[#050806] transition-colors duration-150 hover:bg-[#3BF096] active:scale-[0.98]"
              >
                <Download className="h-4 w-4 stroke-[2.5]" />
                <span>Download Now</span>
              </a>

              <a
                href="#preview"
                className="group inline-flex items-center gap-3 rounded-full py-2 pr-4 pl-1.5 text-sm font-semibold text-[#F4F7F5] transition-colors hover:text-[#22E584]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#24352C] bg-[#0B110E] transition-colors group-hover:border-[#22E584]">
                  <Play className="h-4 w-4 fill-current text-[#F4F7F5] group-hover:text-[#22E584]" />
                </span>
                <span>Watch Preview</span>
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#5F6E66]">
              <span>{release.minAndroid}</span>
              <span>•</span>
              <span>{release.sizeLabel} APK</span>
              <span>•</span>
              <span>Updated {release.publishedAt}</span>
            </div>
          </div>

          {/* Right Column: Tilted Phone Mockup + Green Orbital Ring */}
          <div className="relative flex justify-center lg:col-span-5">
            {/* Orbital Ring */}
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 h-[260px] w-[340px] -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-full border border-[#22E584]/35 sm:w-[390px]"
              aria-hidden="true"
            />

            {/* Tilted Device Frame */}
            <div className="relative w-[270px] rotate-[5deg] rounded-[36px] border-[3px] border-[#26342D] bg-[#070B09] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.85)] transition-transform duration-300 hover:rotate-[2deg] sm:w-[290px]">
              {/* Notch */}
              <div className="mx-auto mb-2.5 h-1.5 w-16 rounded-full bg-[#1B2821]" />

              {/* App Screen */}
              <div className="overflow-hidden rounded-[26px] border border-[#16221C] bg-[#090E0B] p-3.5">
                {/* App Top Bar */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#22E584]" />
                    <span className="text-xs font-bold tracking-tight text-[#F4F7F5]">
                      Tunes<span className="text-[#22E584]">Wave</span>
                    </span>
                  </div>
                  <Search className="h-3.5 w-3.5 text-[#98A69E]" />
                </div>

                {/* Featured Banner */}
                <div className="mt-3 rounded-2xl border border-[#22E584]/25 bg-gradient-to-br from-[#0F291C] via-[#0B1711] to-[#070B09] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-[#22E584]/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#22E584]">
                      8D + VINYL
                    </span>
                    <div className="flex items-end gap-0.5">
                      <span className="h-2.5 w-0.5 rounded-full bg-[#22E584]" />
                      <span className="h-4 w-0.5 rounded-full bg-[#3BF096]" />
                      <span className="h-3 w-0.5 rounded-full bg-[#22E584]" />
                      <span className="h-2 w-0.5 rounded-full bg-[#22E584]/70" />
                    </div>
                  </div>
                  <p className="mt-4 text-sm font-bold text-[#F4F7F5]">Feel the Music</p>
                  <p className="text-[10px] text-[#98A69E]">Pure dark-mode audio experience</p>
                </div>

                {/* Track List */}
                <div className="mt-3.5 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#F4F7F5]">Popular Songs</span>
                  <span className="text-[10px] text-[#22E584]">See All →</span>
                </div>

                <div className="mt-2 space-y-2">
                  {MOCK_TRACKS.map((track) => (
                    <div
                      key={track.title}
                      className="flex items-center justify-between rounded-xl border border-[#15201A] bg-[#0D1410] p-2"
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`h-8 w-8 rounded-lg bg-gradient-to-br ${track.color}`}
                        />
                        <div>
                          <div className="text-[11px] font-semibold text-[#F4F7F5]">
                            {track.title}
                          </div>
                          <div className="text-[9px] text-[#98A69E]">{track.artist}</div>
                        </div>
                      </div>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#17241D] text-[#22E584]">
                        <Play className="h-2.5 w-2.5 fill-current" />
                      </span>
                    </div>
                  ))}
                </div>

                {/* App Bottom Nav */}
                <div className="mt-3.5 flex items-center justify-around border-t border-[#15201A] pt-2.5 text-[9px]">
                  <span className="flex flex-col items-center gap-0.5 text-[#22E584]">
                    <Home className="h-3.5 w-3.5" />
                    Home
                  </span>
                  <span className="flex flex-col items-center gap-0.5 text-[#5F6E66]">
                    <Heart className="h-3.5 w-3.5" />
                    Liked
                  </span>
                  <span className="flex flex-col items-center gap-0.5 text-[#5F6E66]">
                    <Settings className="h-3.5 w-3.5" />
                    Settings
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Item Trust & Feature Strip */}
        <div className="mt-16 grid grid-cols-2 gap-4 border-t border-[#1B2821] pt-8 sm:grid-cols-4">
          {TRUST_ITEMS.map(({ icon: Icon, title, subtitle }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1B2821] bg-[#0B110E] text-[#22E584]">
                <Icon className="h-4 w-4" />
              </div>
              <div className="text-xs leading-snug">
                <div className="font-semibold text-[#F4F7F5]">{title}</div>
                <div className="text-[#98A69E]">{subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Bottom Green Wave Accent */}
      <svg
        viewBox="0 0 1440 70"
        fill="none"
        preserveAspectRatio="none"
        className="block h-10 w-full sm:h-14"
        aria-hidden="true"
      >
        <path
          d="M0 36C240 0 480 68 720 42C960 16 1200 64 1440 24V70H0V36Z"
          fill="#22E584"
          fillOpacity="0.14"
        />
        <path
          d="M0 48C300 18 620 70 960 34C1160 14 1320 42 1440 32V70H0V48Z"
          fill="#22E584"
          fillOpacity="0.22"
        />
      </svg>
    </section>
  )
}