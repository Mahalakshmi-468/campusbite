import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, Users, Wallet, Receipt } from 'lucide-react'
import { useState } from 'react'
import { catalogue, restaurants } from '../data/catalogue'
import FoodCard from '../components/FoodCard'
import FoodImage from '../components/FoodImage'

const Row = ({ title, to, items }: { title: string; to: string; items: typeof catalogue }) => (
  <section className="mx-auto max-w-6xl px-4 py-8">
    <div className="mb-4 flex items-end justify-between"><h2 className="font-display text-2xl font-bold">{title}</h2><Link to={to} className="text-sm font-semibold text-brand">See all</Link></div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{items.map(f => <FoodCard key={f.id} item={f} />)}</div>
  </section>)

export default function Home() {
  const [q, setQ] = useState(''); const nav = useNavigate()
  const pick = (names: string[]) => names.map(n => catalogue.find(f => f.name === n)!).filter(Boolean)
  const hero = catalogue.find(f => f.name === 'Masala Dosa')!
  return (
    <>
      <section className="bg-beige/60">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-16">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-4xl font-bold leading-tight md:text-5xl">One order for the whole hostel corridor. Everyone stays in budget.</h1>
            <p className="mt-4 max-w-lg text-soft">Start a group, share the code, and let each friend pick their own food and set their own limit. See one transparent bill before you check out.</p>
            <form onSubmit={e => { e.preventDefault(); nav(`/explore?q=${encodeURIComponent(q)}`) }} className="relative mt-6 max-w-md">
              <Search size={18} className="absolute left-4 top-3.5 text-soft" />
              <input aria-label="Search food" className="input rounded-full py-3 pl-11 pr-28" placeholder="Try Rose Milk or Dream Cake" value={q} onChange={e => setQ(e.target.value)} />
              <button className="btn-primary absolute right-1.5 top-1.5">Search</button></form>
            <div className="mt-5 flex flex-wrap gap-3"><Link to="/group/create" className="btn-primary">Start a group order</Link><Link to="/group/join" className="btn-ghost">I have a code</Link></div>
          </motion.div>
          <FoodImage local={hero.image} wiki={hero.wiki} category={hero.category} alt={hero.name} className="h-72 w-full rounded-3xl shadow-card md:h-96" />
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-10 md:grid-cols-3">
        {[[Users, 'Shared group room', 'Everyone joins with one code and adds their own dishes.'], [Wallet, 'Personal budgets', 'Each person sets a limit and gets a warning before overspending.'], [Receipt, 'One clear bill', 'Delivery and fees are shared, so you see who spends what.']].map(([I, t, d]: any) => <div key={t} className="card p-5"><I className="text-brand" /><h3 className="mt-3 font-semibold">{t}</h3><p className="mt-1 text-sm text-soft">{d}</p></div>)}
      </section>
      <Row title="Recommended for your group" to="/explore" items={pick(['Masala Dosa', 'Chicken Biryani', 'Paneer Butter Masala', 'Veg Momos', 'Cold Coffee', 'Rose Milk', 'Dream Cake', 'Kothu Parotta'])} />
      <Row title="Best sellers (demo)" to="/menu" items={[...catalogue].sort((a, b) => b.popularity - a.popularity).slice(0, 4)} />
      <Row title="Popular desserts" to="/explore?q=cake" items={catalogue.filter(f => f.category === 'Desserts').sort((a, b) => b.popularity - a.popularity).slice(0, 4)} />
      <Row title="South Indian favourites" to="/explore" items={catalogue.filter(f => f.category === 'South Indian').sort((a, b) => b.popularity - a.popularity).slice(0, 4)} />
      <section className="mx-auto max-w-6xl px-4 pb-12"><h2 className="mb-4 font-display text-2xl font-bold">Restaurants near campus (sample)</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{restaurants.slice(0, 4).map(r => <Link key={r.id} to={`/restaurants/${r.id}`} className="card p-4 transition hover:-translate-y-0.5"><p className="font-semibold">{r.name}</p><p className="text-sm text-soft">{r.cuisine}</p></Link>)}</div></section>
    </>)
}
