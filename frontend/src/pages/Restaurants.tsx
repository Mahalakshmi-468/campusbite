import { Link, useParams } from 'react-router-dom'
import { Star, Clock, MapPin } from 'lucide-react'
import { Page } from '../components/Page'
import FoodBrowser from '../components/FoodBrowser'
import { catalogue, restaurants } from '../data/catalogue'

export const Restaurants = () => (
  <Page title="Restaurants" sub="Sample restaurants for the prototype. No real partnerships or live availability.">
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{restaurants.map(r => (
      <Link key={r.id} to={`/restaurants/${r.id}`} className="card p-5 transition hover:-translate-y-0.5">
        <h3 className="font-display text-lg font-bold">{r.name}</h3><p className="text-sm text-soft">{r.cuisine}</p>
        <div className="mt-3 flex flex-wrap gap-3 text-xs text-soft"><span className="flex items-center gap-1"><Star size={13} className="fill-brand text-brand" />{r.rating} demo</span><span className="flex items-center gap-1"><Clock size={13} />{r.eta}</span><span className="flex items-center gap-1"><MapPin size={13} />{r.area}</span></div>
        <p className="mt-3 text-sm font-semibold text-brand">{catalogue.filter(f => f.restaurantId === r.id).length} dishes</p></Link>))}</div></Page>)

export function RestaurantDetail() {
  const { id } = useParams(); const r = restaurants.find(x => x.id === id)
  if (!r) return <Page title="Restaurant not found"><Link to="/restaurants" className="btn-primary">See all restaurants</Link></Page>
  return <Page title={r.name} sub={`${r.cuisine} · ${r.area} · ${r.eta} · ${r.rating} demo rating`}><FoodBrowser items={catalogue.filter(f => f.restaurantId === r.id)} /></Page>
}
