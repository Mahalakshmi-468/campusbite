import { useEffect, useState } from 'react'
const cache = new Map<string, string | null>()
async function wikiThumb(title: string): Promise<string | null> {
  if (cache.has(title)) return cache.get(title)!
  try {
    const r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`)
    const j = r.ok ? await r.json() : null
    const url: string | null = j?.thumbnail?.source ?? null
    cache.set(title, url); return url
  } catch { cache.set(title, null); return null }
}
const EMOJI: Record<string, string> = { 'South Indian': '🥞', 'Biryani & Non-Veg': '🍛', Desserts: '🍰', Beverages: '🥤', 'Snacks & Fast Food': '🍟', 'North Indian': '🫓' }

// Order: own local photo -> Wikipedia photo -> plain tile.
export default function FoodImage({ local, wiki, alt, category = '', className = '' }: { local?: string; wiki?: string; alt: string; category?: string; className?: string }) {
  const [src, setSrc] = useState<string | undefined>(local)
  const [stage, setStage] = useState<'local' | 'wiki' | 'tile'>(local ? 'local' : wiki ? 'wiki' : 'tile')
  useEffect(() => {
    if (stage !== 'wiki' || !wiki) { if (stage === 'wiki') setStage('tile'); return }
    let live = true
    wikiThumb(wiki).then(u => { if (!live) return; if (u) setSrc(u); else setStage('tile') })
    return () => { live = false }
  }, [stage, wiki])
  const next = () => setStage(stage === 'local' && wiki ? 'wiki' : 'tile')
  if (stage === 'tile' || !src) return <div className={`flex flex-col items-center justify-center gap-1 bg-gradient-to-br from-beige to-sand p-3 text-center ${className}`}><span className="text-3xl" aria-hidden>{EMOJI[category] ?? '🍽️'}</span><span className="font-display text-sm font-semibold text-soft">{alt}</span></div>
  return <img src={src} alt={alt} loading="lazy" onError={next} className={`object-cover ${className}`} />
}
