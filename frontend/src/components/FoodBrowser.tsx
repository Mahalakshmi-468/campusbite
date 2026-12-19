import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import type { FoodItem } from '../types'
import { categories } from '../data/catalogue'
import FoodCard from './FoodCard'
import MemberBar from './MemberBar'

export default function FoodBrowser({ items }: { items: FoodItem[] }) {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const [cat, setCat] = useState('All'), [diet, setDiet] = useState('all'), [max, setMax] = useState(300), [sort, setSort] = useState('popular')
  const list = useMemo(() => {
    const t = q.trim().toLowerCase()
    const r = items.filter(f => (!t || f.name.toLowerCase().includes(t) || f.restaurant.toLowerCase().includes(t) || f.category.toLowerCase().includes(t))
      && (cat === 'All' || f.category === cat) && (diet === 'all' || f.diet === diet) && f.price <= max)
    return [...r].sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : b.popularity - a.popularity)
  }, [items, q, cat, diet, max, sort])
  const cats = ['All', ...categories.filter(c => items.some(i => i.category === c))]
  return (
    <div>
      <MemberBar />
      <div className="card mt-4 space-y-4 p-4">
        <label className="relative block"><Search size={18} className="absolute left-3 top-3 text-soft" />
          <input className="input pl-10" placeholder="Search dishes or restaurants, e.g. Rose Milk, Dream Cake" value={q} onChange={e => setParams(e.target.value ? { q: e.target.value } : {})} aria-label="Search food" /></label>
        <div className="flex flex-wrap gap-2">{cats.map(c => <button key={c} onClick={() => setCat(c)} className={`rounded-full px-3.5 py-1.5 text-sm font-medium ${cat === c ? 'bg-brand text-white' : 'bg-beige hover:bg-sand'}`}>{c}</button>)}</div>
        <div className="grid gap-3 text-sm sm:grid-cols-3">
          <label>Diet<select className="input mt-1" value={diet} onChange={e => setDiet(e.target.value)}><option value="all">All</option><option value="veg">Vegetarian only</option><option value="nonveg">Non-vegetarian only</option></select></label>
          <label>Max price: ₹{max}<input type="range" min={20} max={300} step={10} value={max} onChange={e => setMax(+e.target.value)} className="mt-3 w-full accent-brand" /></label>
          <label>Sort by<select className="input mt-1" value={sort} onChange={e => setSort(e.target.value)}><option value="popular">Popularity</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
        </div>
      </div>
      <p className="mt-4 text-sm text-soft">{list.length} dishes (sample data)</p>
      {list.length === 0 ? <div className="card mt-3 p-10 text-center"><p className="font-semibold">No dishes match your filters.</p><p className="text-sm text-soft">Try a different word, or raise the price limit.</p></div> :
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map(f => <FoodCard key={f.id} item={f} />)}</div>}
    </div>)
}
