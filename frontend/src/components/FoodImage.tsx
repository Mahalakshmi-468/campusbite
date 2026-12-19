import { useState } from 'react'
export default function FoodImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [bad, setBad] = useState(false)
  if (bad) return <div className={`grid place-items-center bg-gradient-to-br from-beige to-sand p-3 text-center font-display text-sm font-semibold text-soft ${className}`}>{alt}</div>
  return <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className={`object-cover ${className}`} />
}
