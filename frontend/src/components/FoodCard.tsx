import { Plus, Minus, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { FoodItem } from '../types'
import { useApp } from '../context/AppContext'
import { inr } from '../utils/format'
import FoodImage from './FoodImage'

export const DietMark = ({ diet }: { diet: 'veg' | 'nonveg' }) => (
  <span title={diet === 'veg' ? 'Vegetarian' : 'Non-vegetarian'} className={`inline-grid h-4 w-4 place-items-center rounded-sm border-2 ${diet === 'veg' ? 'border-green-600' : 'border-red-700'}`}>
    <span className={`h-1.5 w-1.5 rounded-full ${diet === 'veg' ? 'bg-green-600' : 'bg-red-700'}`} /></span>)

export default function FoodCard({ item }: { item: FoodItem }) {
  const { qty, add, remove, member, group } = useApp()
  const q = qty(item.id)
  return (
    <article className="card flex flex-col overflow-hidden transition hover:-translate-y-0.5">
      <FoodImage local={item.image} wiki={item.wiki} category={item.category} alt={item.name} className="h-40 w-full" />
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-snug"><span className="mr-1.5 align-middle"><DietMark diet={item.diet} /></span>{item.name}</h3>
          <span className="font-semibold">{inr(item.price)}</span>
        </div>
        <p className="line-clamp-2 text-xs text-soft">{item.description}</p>
        <Link to={`/restaurants/${item.restaurantId}`} className="text-xs font-medium text-brand hover:underline">{item.restaurant}</Link>
        <p className="flex items-center gap-1 text-xs text-soft"><Star size={12} className="fill-brand text-brand" />{item.rating} <span className="rounded bg-beige px-1.5">demo rating</span></p>
        <div className="mt-auto pt-3">
          {q === 0 ? <button onClick={() => add(item.id)} className="btn-primary w-full">Add to cart{group && member ? ` for ${member.name}` : ''}</button> :
            <div className="flex items-center justify-between rounded-full border border-brand px-1 py-1">
              <button aria-label={`Remove one ${item.name}`} onClick={() => remove(item.id)} className="grid h-8 w-8 place-items-center rounded-full hover:bg-beige"><Minus size={16} /></button>
              <span className="font-semibold">{q}</span>
              <button aria-label={`Add one ${item.name}`} onClick={() => add(item.id)} className="grid h-8 w-8 place-items-center rounded-full bg-brand text-white hover:bg-coral"><Plus size={16} /></button>
            </div>}
        </div>
      </div>
    </article>)
}
