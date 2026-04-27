let cache: ArrayBuffer | null = null

export async function loadNotoSansThai(): Promise<ArrayBuffer> {
  if (cache) return cache

  // Request with an older User-Agent to receive TTF instead of WOFF2.
  // next/og (satori) requires TTF, OTF, or WOFF — not WOFF2.
  const css = await fetch(
    'https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@700',
    {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1',
      },
    }
  ).then((r) => r.text())

  const url = css.match(/url\(([^)]+)\)/)?.[1]
  if (!url) throw new Error('NotoSansThai font URL not found in Google Fonts CSS')

  cache = await fetch(url).then((r) => r.arrayBuffer())
  return cache
}
