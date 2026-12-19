import { useEffect, useState } from 'react'
import { slug } from '../data/images'

// Your own photos: put them in src/assets/dishes/<dish-slug>.jpg (e.g. rose-milk.jpg). They are bundled at build time.
const own = import.meta.glob('../assets/dishes/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const ownBySlug: Record<string, string> = {}
Object.entries(own).forEach(([path, url]) => { ownBySlug[path.split('/').pop()!.replace(/\.[^.]+$/, '')] = url })

const cache = new Map<string, string | null>()
async function wikiThumb(title: string): Promise<string | null> {
  if (cache.has(title)) return cache.get(title)!
  try {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 6000)
    const r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`, { signal: ctl.signal })
    clearTimeout(t)
    const j = r.ok ? await r.json() : null
    const url: string | null = j?.thumbnail?.source ?? null
    cache.set(title, url); return url
  } catch { return null }
}
const EMOJI: Record<string, string> = { 'South Indian': '🥞', 'Biryani & Non-Veg': '🍛', Desserts: '🍰', Beverages: '🥤', 'Snacks & Fast Food': '🍟', 'North Indian': '🫓' }

// The name tile is ALWAYS drawn underneath. A photo is laid on top only once it has loaded,
// so a card is never blank, and a wrong or missing photo can never leave an empty box.
export default function FoodImage({ wiki, alt, category = '', className = '' }: { wiki?: string; alt: string; category?: string; className?: string }) {
  const mine = ownBySlug[slug(alt)]
  const [src, setSrc] = useState<string | null>(mine ?? null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    if (mine || !wiki) return
    let live = true
    wikiThumb(wiki).then(u => { if (live && u) setSrc(u) })
    return () => { live = false }
  }, [mine, wiki])
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-beige to-sand ${className}`}>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 p-3 text-center">
        <span className="text-3xl" aria-hidden>{EMOJI[category] ?? '🍽️'}</span>
        <span className="font-display text-sm font-semibold text-soft">{alt}</span>
      </div>
      {src && <img src={src} alt={alt} loading="lazy" referrerPolicy="no-referrer" onLoad={() => setShown(true)} onError={() => setSrc(null)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${shown ? 'opacity-100' : 'opacity-0'}`} />}
    </div>)
}
