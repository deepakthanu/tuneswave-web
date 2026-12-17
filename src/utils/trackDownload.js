export function trackDownload(version = 'Latest') {
  const payload = JSON.stringify({
    version,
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