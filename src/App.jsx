import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Preview from './components/Preview'
import InstallGuide from './components/InstallGuide'
import Changelog from './components/Changelog'
import Footer from './components/Footer'
import { useLatestRelease } from './data/release'

export default function App() {
  const { release } = useLatestRelease()

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const videoId = params.get('v')

    if (window.location.pathname.startsWith('/play') && videoId) {
      window.location.href = `tuneswave://play?v=${encodeURIComponent(videoId)}`

      const timer = setTimeout(() => {
        window.history.replaceState({}, '', '/')
      }, 1500)

      return () => clearTimeout(timer)
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#050806] text-[#F4F7F5]">
      <Navbar release={release} />
      <main>
        <Hero release={release} />
        <Features />
        <Preview />
        <InstallGuide release={release} />
        <Changelog release={release} />
      </main>
      <Footer release={release} />
    </div>
  )
}