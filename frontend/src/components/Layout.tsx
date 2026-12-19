import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ShoppingBag, Users, Menu, X, Utensils } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'

const links = [['/', 'Home'], ['/explore', 'Explore'], ['/restaurants', 'Restaurants'], ['/menu', 'Menu'], ['/how-it-works', 'How it works'], ['/about', 'About']]

export default function Layout() {
  const { cartCount, group } = useApp()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b border-sand/70 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold"><span className="grid h-8 w-8 place-items-center rounded-xl bg-brand text-white"><Utensils size={17} /></span>CampusBite</Link>
          <nav className="hidden flex-1 items-center gap-1 lg:flex">
            {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `rounded-full px-3 py-1.5 text-sm font-medium transition ${isActive ? 'bg-beige text-brand' : 'text-soft hover:text-ink'}`}>{label}</NavLink>)}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Link to={group ? `/group/${group.code}` : '/group/create'} className="btn-ghost hidden sm:inline-flex"><Users size={16} />{group ? 'My group' : 'Start a group'}</Link>
            <Link to="/cart" aria-label="Open cart" className="btn-primary relative"><ShoppingBag size={16} />Cart{cartCount > 0 && <span className="rounded-full bg-white px-1.5 text-xs text-brand">{cartCount}</span>}</Link>
            <button className="lg:hidden" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
          </div>
        </div>
        {open && <nav className="border-t border-sand bg-cream px-4 py-2 lg:hidden">{[...links, ['/group/create', 'Start a group'], ['/group/join', 'Join a group']].map(([to, l]) => <Link key={to} to={to} className="block py-2.5 text-sm font-medium">{l}</Link>)}</nav>}
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="border-t border-sand bg-beige/60">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 text-sm text-soft md:grid-cols-3">
          <div><p className="font-display text-lg font-bold text-ink">CampusBite</p><p className="mt-1">Good Food. Shared Moments. Smarter Budgets.</p></div>
          <div className="space-y-1"><Link className="block hover:text-brand" to="/group/create">Create a group</Link><Link className="block hover:text-brand" to="/group/join">Join a group</Link><Link className="block hover:text-brand" to="/how-it-works">How it works</Link></div>
          <p>A prototype for the Swiggy Food for Thought 2.0 challenge. Not affiliated with or endorsed by Swiggy. All restaurants, dishes, prices and ratings are sample data. No real order or payment is ever placed.</p>
        </div>
      </footer>
    </div>
  )
}
