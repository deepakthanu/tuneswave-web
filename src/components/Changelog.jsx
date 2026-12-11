import { useState } from 'react'
import { ChevronDown, ExternalLink, CheckCircle2 } from 'lucide-react'

const FAQS = [
  {
    q: 'Why is TunesWave not on the Google Play Store?',
    a: 'TunesWave is distributed directly as a lightweight Android APK via GitHub Releases so updates ship faster without store restrictions or ad trackers.',
  },
  {
    q: 'What if Google Play Protect shows a warning?',
    a: 'Android shows a standard prompt for apps installed outside the Play Store. Tap "More details" and then "Install anyway" to proceed.',
  },
  {
    q: 'How do I get future app updates?',
    a: 'This website automatically pulls the latest APK from GitHub Releases. You can also tap "Check for Updates" inside TunesWave Settings.',
  },
]

export default function Changelog({ release }) {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section id="changelog" className="border-b border-[#1B2821] bg-[#070B09] py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: Latest Release Notes */}
        <div className="lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-widest text-[#22E584]">
            Release Notes
          </p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#F4F7F5]">
            What&apos;s new in {release.version}
          </h2>
          <p className="mt-2 font-mono text-xs text-[#98A69E]">
            Published {release.publishedAt} • {release.sizeLabel}
          </p>

          <ul className="mt-6 space-y-3 rounded-2xl border border-[#1B2821] bg-[#0B110E] p-6">
            {release.notes.map((note, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-[#D2DCD6]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22E584]" />
                <span>{note}</span>
              </li>
            ))}
          </ul>

          <a
            href={release.releasesUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-[#22E584] hover:underline"
          >
            <span>View all releases on GitHub</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Right: FAQ Accordion */}
        <div className="lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-widest text-[#22E584]">FAQ</p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#F4F7F5]">
            Common questions
          </h2>

          <div className="mt-6 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-[#1B2821] bg-[#0B110E]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#F4F7F5]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#22E584] transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#1B2821] px-5 py-4 text-sm leading-relaxed text-[#98A69E]">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}