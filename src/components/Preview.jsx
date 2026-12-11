import { Disc3, AlignLeft, Search, Sliders } from 'lucide-react'

const SCREENS = [
  {
    id: 'home',
    label: '01 / HOME FEED',
    title: 'Language-First Discovery',
    caption: 'Quick Picks, Decades, and Regional Vibes tailored to your selected languages.',
    icon: Search,
    image: null, // Drop '/screenshots/home.png' here later
  },
  {
    id: 'player',
    label: '02 / NOW PLAYING',
    title: 'Spinning Vinyl & Visualizer',
    caption: 'Smooth rotating vinyl art with live audio bars and one-tap 8D toggle.',
    icon: Disc3,
    image: null, // Drop '/screenshots/player.png' here later
  },
  {
    id: 'lyrics',
    label: '03 / LYRICS',
    title: 'Time-Synced Lyrics',
    caption: 'Clean full-screen lyrics view that scrolls automatically with the beat.',
    icon: AlignLeft,
    image: null, // Drop '/screenshots/lyrics.png' here later
  },
  {
    id: 'settings',
    label: '04 / AUDIO & THEMES',
    title: 'Equalizer & Accent Colors',
    caption: 'Fine-tune bass boost, streaming quality, and accent themes in seconds.',
    icon: Sliders,
    image: null, // Drop '/screenshots/settings.png' here later
  },
]

export default function Preview() {
  return (
    <section id="preview" className="border-b border-[#1B2821] bg-[#070B09] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#22E584]">
              Interface Preview
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#F4F7F5] sm:text-4xl">
              Designed for one-handed use.
            </h2>
          </div>
          <p className="font-mono text-xs text-[#5F6E66]">SWIPE HORIZONTALLY →</p>
        </div>

        <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
          {SCREENS.map(({ id, label, title, caption, icon: Icon, image }) => (
            <div
              key={id}
              className="w-[270px] shrink-0 snap-start rounded-2xl border border-[#1B2821] bg-[#0B110E] p-4 sm:w-[290px]"
            >
              {/* Phone Viewport */}
              <div className="relative flex aspect-[9/16] flex-col justify-between overflow-hidden rounded-xl border border-[#16221C] bg-[#050806] p-4">
                {image ? (
                  <img
                    src={image}
                    alt={title}
                    className="h-full w-full rounded-lg object-cover"
                    loading="lazy"
                  />
                ) : (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-[#22E584]">{label}</span>
                      <span className="h-1.5 w-8 rounded-full bg-[#1B2821]" />
                    </div>

                    <div className="my-auto flex flex-col items-center text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#22E584]/30 bg-[#0E1B14] text-[#22E584]">
                        <Icon className="h-8 w-8" />
                      </div>
                      <p className="mt-4 text-sm font-bold text-[#F4F7F5]">{title}</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#98A69E]">{caption}</p>
                    </div>

                    <div className="space-y-2">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#16221C]">
                        <div className="h-full w-2/3 rounded-full bg-[#22E584]" />
                      </div>
                      <div className="flex justify-between font-mono text-[9px] text-[#5F6E66]">
                        <span>1:42</span>
                        <span>3:18</span>
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="mt-4 px-1">
                <h3 className="text-sm font-bold text-[#F4F7F5]">{title}</h3>
                <p className="mt-1 text-xs text-[#98A69E]">{caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}