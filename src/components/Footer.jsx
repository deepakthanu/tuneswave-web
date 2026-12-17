import { trackDownload } from '../utils/trackDownload'

export default function Footer({ release }) {
  return (
    <footer className="bg-[#050806] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <span className="text-base font-bold tracking-tight text-[#F4F7F5]">
            Tunes<span className="text-[#22E584]">Wave</span>
          </span>
          <p className="mt-1 text-xs text-[#5F6E66]">
            Crafted by TSDS • Independent Android Music Player
          </p>
        </div>

        <div className="flex items-center gap-5 font-mono text-xs text-[#98A69E]">
          <span>{release.version}</span>
          <a href="#features" className="hover:text-[#22E584]">
            Features
          </a>
          <a href="#install" className="hover:text-[#22E584]">
            Install
          </a>
          <a
            href={release.downloadUrl}
            onClick={() => trackDownload(release?.version)}
            className="text-[#22E584] hover:underline"
          >
            Download
          </a>
        </div>
      </div>
    </footer>
  )
}