import { useEffect, useState } from 'react'

// Change these two values once your GitHub repo is ready
export const RELEASE_CONFIG = {
  githubOwner: 'deepakthanu',
  githubRepo: 'tuneswave-updates',
  apkAssetName: 'TunesWave.apk',
}
const PERMANENT_DOWNLOAD_URL = `https://github.com/${RELEASE_CONFIG.githubOwner}/${RELEASE_CONFIG.githubRepo}/releases/latest/download/${RELEASE_CONFIG.apkAssetName}`
const RELEASES_PAGE_URL = `https://github.com/${RELEASE_CONFIG.githubOwner}/${RELEASE_CONFIG.githubRepo}/releases`

export const FALLBACK_RELEASE = {
  version: 'v1.0.0',
  publishedAt: 'Dec 2026',
  sizeLabel: '15.2 MB',
  minAndroid: 'Android 8.0+',
  downloadUrl: PERMANENT_DOWNLOAD_URL,
  releasesUrl: RELEASES_PAGE_URL,
  notes: [
    'Spinning Vinyl, Classic, and Full-Bleed player modes',
    'Live Gold Audio Visualizer & Synced Lyrics view',
    'Live 8D Audio mode with built-in Equalizer & Bass Boost',
    'Multi-language feed, dynamic accent themes, and local device songs',
  ],
  isLiveFromGithub: false,
}

function formatBytesToMb(bytes) {
  if (!bytes || Number.isNaN(bytes)) return FALLBACK_RELEASE.sizeLabel
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function formatReleaseDate(isoDate) {
  if (!isoDate) return FALLBACK_RELEASE.publishedAt
  try {
    return new Date(isoDate).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  } catch {
    return FALLBACK_RELEASE.publishedAt
  }
}

function parseReleaseNotes(body) {
  if (!body || typeof body !== 'string') return FALLBACK_RELEASE.notes
  const lines = body
    .split('\n')
    .map((line) => line.replace(/^[-*•]\s*/, '').trim())
    .filter((line) => line.length > 0 && !line.startsWith('#'))
  return lines.length > 0 ? lines.slice(0, 8) : FALLBACK_RELEASE.notes
}

export function useLatestRelease() {
  const [release, setRelease] = useState(FALLBACK_RELEASE)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (RELEASE_CONFIG.githubOwner === 'deepakthanu') {
      return
    }

    const controller = new AbortController()
    setLoading(true)

    fetch(
      `https://api.github.com/repos/${RELEASE_CONFIG.githubOwner}/${RELEASE_CONFIG.githubRepo}/releases/latest`,
      {
        signal: controller.signal,
        headers: { Accept: 'application/vnd.github+json' },
      }
    )
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API ${res.status}`)
        return res.json()
      })
      .then((data) => {
        const apkAsset = Array.isArray(data.assets)
          ? data.assets.find((asset) => asset.name?.toLowerCase().endsWith('.apk'))
          : null

        setRelease({
          version: data.tag_name || FALLBACK_RELEASE.version,
          publishedAt: formatReleaseDate(data.published_at),
          sizeLabel: apkAsset ? formatBytesToMb(apkAsset.size) : FALLBACK_RELEASE.sizeLabel,
          minAndroid: FALLBACK_RELEASE.minAndroid,
          downloadUrl: apkAsset?.browser_download_url || PERMANENT_DOWNLOAD_URL,
          releasesUrl: data.html_url || RELEASES_PAGE_URL,
          notes: parseReleaseNotes(data.body),
          isLiveFromGithub: true,
        })
      })
      .catch(() => {
        // Silently keep permanent fallback download link
      })
      .finally(() => {
        setLoading(false)
      })

    return () => controller.abort()
  }, [])

  return { release, loading }
}