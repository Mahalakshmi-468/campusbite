import { Link } from 'react-router-dom'
import { Page } from '../components/Page'
import { useApp, memberSubtotal, bill } from '../context/AppContext'
import { byId } from '../data/catalogue'
import { inr, DELIVERY_FEE } from '../utils/format'

export const BillBox = ({ subtotal, people }: { subtotal: number; people?: number }) => {
  const b = bill(subtotal)
  const rows: [string, number][] = [['Food subtotal', b.subtotal], ['Delivery (shared, illustrative)', b.delivery], ['Platform fee (illustrative)', b.platform], ['GST 5% (illustrative)', b.tax]]
  return <div className="card space-y-2 p-5 text-sm">{rows.map(([l, v]) => <div key={l} className="flex justify-between"><span className="text-soft">{l}</span><span>{inr(v)}</span></div>)}
    <div className="flex justify-between border-t border-sand pt-2 text-base font-bold"><span>Total</span><span>{inr(b.total)}</span></div>
    {people && people > 1 && b.subtotal > 0 && <p className="rounded-lg bg-beige p-2 text-xs">One shared delivery fee instead of {people} separate ones saves about {inr(DELIVERY_FEE * (people - 1))} in this simulation.</p>}</div>
}

export default function Cart() {
  const { group, state } = useApp()
  if (group) {
    const sub = group.members.reduce((s, m) => s + memberSubtotal(m), 0)
    return <Page title="Shared cart" sub={group.name}>
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]"><div className="space-y-4">{group.members.map(m => { const s = memberSubtotal(m)
        return <div key={m.id} className="card p-4"><div className="flex justify-between font-semibold"><span>{m.name}</span><span className={s > m.budget ? 'text-red-600' : ''}>{inr(s)} / {inr(m.budget)}</span></div>
          {Object.entries(m.items).map(([id, q]) => { const f = byId(id); return f && <div key={id} className="mt-1 flex justify-between text-sm"><span>{f.name} × {q}</span><span className="text-soft">{inr(f.price * q)}</span></div> })}
          {!Object.keys(m.items).length && <p className="mt-1 text-sm text-soft">Nothing added yet.</p>}
          {s > m.budget && <p className="mt-2 text-xs font-medium text-red-600">Over budget by {inr(s - m.budget)}</p>}</div> })}</div>
        <div className="space-y-3"><BillBox subtotal={sub} people={group.members.filter(m => memberSubtotal(m) > 0).length} />
          {sub > 0 ? <Link to="/checkout" className="btn-primary w-full">Go to checkout</Link> : <Link to="/explore" className="btn-primary w-full">Add food to begin</Link>}</div></div></Page>
  }
  const entries = Object.entries(state.solo); const sub = entries.reduce((s, [id, q]) => s + (byId(id)?.price ?? 0) * q, 0)
  return <Page title="Your cart" sub="You're ordering solo. Create or join a group to split with friends and keep your budget."><div className="grid gap-6 lg:grid-cols-[1fr_340px]">
    <div className="card p-4">{entries.length ? entries.map(([id, q]) => { const f = byId(id); return f && <div key={id} className="flex justify-between py-1 text-sm"><span>{f.name} × {q}</span><span>{inr(f.price * q)}</span></div> }) : <p className="text-soft">Your cart is empty. <Link className="font-semibold text-brand" to="/explore">Explore food</Link></p>}</div>
    <div className="space-y-3"><BillBox subtotal={sub} /><Link to="/group/create" className="btn-primary w-full">Turn this into a group order</Link><Link to="/group/join" className="btn-ghost w-full">Join a group</Link></div></div></Page>
}
