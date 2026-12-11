import { Download, ShieldAlert, Music } from 'lucide-react'

const STEPS = [
  {
    step: '01',
    icon: Download,
    title: 'Download the APK',
    description:
      'Tap the Download button on this page to get the latest signed TunesWave Android package directly from GitHub Releases.',
  },
  {
    step: '02',
    icon: ShieldAlert,
    title: 'Allow Unknown Sources',
    description:
      'Open the downloaded .apk file. If Android prompts you, enable "Allow from this source" for your browser or file manager.',
  },
  {
    step: '03',
    icon: Music,
    title: 'Pick Languages & Play',
    description:
      'Launch TunesWave, choose your preferred music languages, and enjoy ad-free playback immediately.',
  },
]

export default function InstallGuide({ release }) {
  return (
    <section id="install" className="border-b border-[#1B2821] bg-[#050806] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#22E584]">
            Direct Android Setup
          </p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#F4F7F5] sm:text-4xl">
            Install in under 60 seconds.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {STEPS.map(({ step, icon: Icon, title, description }) => (
            <div
              key={step}
              className="rounded-2xl border border-[#1B2821] bg-[#0B110E] p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#22E584]">
                  STEP {step}
                </span>
                <Icon className="h-5 w-5 text-[#98A69E]" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#F4F7F5]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#98A69E]">{description}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#22E584]/30 bg-[#0B1610] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold text-[#F4F7F5]">
              Ready to install TunesWave {release.version}?
            </p>
            <p className="mt-1 font-mono text-xs text-[#98A69E]">
              {release.minAndroid} • {release.sizeLabel} • Auto-synced with GitHub Releases
            </p>
          </div>
          <a
            href={release.downloadUrl}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#22E584] px-6 py-3 text-sm font-bold text-[#050806] transition-colors hover:bg-[#3BF096] active:scale-[0.98]"
          >
            <Download className="h-4 w-4 stroke-[2.5]" />
            <span>Download APK</span>
          </a>
        </div>
      </div>
    </section>
  )
}