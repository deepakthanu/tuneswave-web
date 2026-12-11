import {
  Disc3,
  AudioLines,
  Headphones,
  DownloadCloud,
  Palette,
  Languages,
} from 'lucide-react'

const FEATURES = [
  {
    icon: Disc3,
    tag: 'PLAYER',
    title: 'Spinning Vinyl & Full-Bleed Modes',
    description:
      'Switch cleanly between classic artwork, spinning vinyl disc, and immersive full-bleed player styles with a single tap.',
  },
  {
    icon: Headphones,
    tag: 'SPATIAL',
    title: 'Live 8D Audio & Equalizer',
    description:
      'Built-in real-time 8D spatial panning and multi-band equalizer with bass boost for wired and Bluetooth headphones.',
  },
  {
    icon: AudioLines,
    tag: 'VISUALS',
    title: 'Live Visualizer & Synced Lyrics',
    description:
      'Real-time audio frequency bars paired with time-synced lyrics so you can follow every line without leaving the player.',
  },
  {
    icon: DownloadCloud,
    tag: 'OFFLINE',
    title: 'Offline Downloads & Local Music',
    description:
      'Download tracks for offline listening and play MP3/FLAC files stored on your phone from one unified library.',
  },
  {
    icon: Languages,
    tag: 'DISCOVERY',
    title: 'Language-First Feed & Search',
    description:
      'Pick your preferred music languages to prioritize regional charts, decades, and instant search results.',
  },
  {
    icon: Palette,
    tag: 'THEMES',
    title: 'Dynamic Accent Themes',
    description:
      'AMOLED-friendly dark interface with customizable accent colors that update across the player, search, and decade cards.',
  },
]

export default function Features() {
  return (
    <section id="features" className="border-b border-[#1B2821] bg-[#050806] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#22E584]">
            Core Capabilities
          </p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#F4F7F5] sm:text-4xl">
            Built for listeners who hate clutter.
          </h2>
          <p className="mt-3 text-base text-[#98A69E]">
            No banner ads, no bloated social feeds. Just fast playback, crisp audio controls, and
            full control over your library.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, tag, title, description }) => (
            <div
              key={title}
              className="group rounded-2xl border border-[#1B2821] bg-[#0B110E] p-6 transition-colors duration-150 hover:border-[#22E584]/50 hover:bg-[#0E1712]"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1B2821] bg-[#060A08] text-[#22E584] transition-colors group-hover:border-[#22E584]/40">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-[10px] tracking-widest text-[#5F6E66]">
                  {tag}
                </span>
              </div>

              <h3 className="mt-5 text-base font-bold text-[#F4F7F5]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#98A69E]">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}