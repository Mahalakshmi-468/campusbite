import { Link, useNavigate } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { Page, Notice } from '../components/Page'
import { useApp, memberSubtotal } from '../context/AppContext'
import { BillBox } from './Cart'
import { byId } from '../data/catalogue'
import { inr, CAMPUS_LOCATIONS } from '../utils/format'

export function Checkout() {
  const { group, setLocation, placeOrder } = useApp(); const nav = useNavigate()
  if (!group) return <Page title="Checkout" sub="Checkout works for group orders."><Link to="/group/create" className="btn-primary">Create a group</Link></Page>
  const sub = group.members.reduce((s, m) => s + memberSubtotal(m), 0)
  if (!sub) return <Page title="Checkout"><p className="text-soft">Nothing to check out yet.</p><Link to="/explore" className="btn-primary mt-3">Add food</Link></Page>
  const over = group.members.filter(m => memberSubtotal(m) > m.budget)
  return <Page title="Checkout" sub={group.name}><div className="grid gap-6 lg:grid-cols-[1fr_340px]">
    <div className="space-y-4">
      <div className="card p-4"><label className="text-sm font-semibold">Delivery location (sample campus spots)<select className="input mt-2" value={group.location} onChange={e => setLocation(e.target.value)}>{CAMPUS_LOCATIONS.map(l => <option key={l}>{l}</option>)}</select></label></div>
      {group.members.map(m => <div key={m.id} className="card p-4 text-sm"><p className="font-semibold">{m.name} · {inr(memberSubtotal(m))}</p>
        {Object.entries(m.items).map(([id, q]) => <p key={id} className="text-soft">{byId(id)?.name} × {q}</p>)}</div>)}
      {over.length > 0 && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">Over budget: {over.map(m => m.name).join(', ')}. You can still place this demo order, or go back and adjust.</p>}
    </div>
    <div className="space-y-3"><BillBox subtotal={sub} people={group.members.length} /><Notice />
      <button className="btn-primary w-full" onClick={() => { if (placeOrder()) nav('/success') }}>Place demo order</button></div></div></Page>
}

export function Success() {
  const { state } = useApp(); const o = state.lastOrder
  if (!o) return <Page title="No order yet"><Link to="/explore" className="btn-primary">Explore food</Link></Page>
  return <Page title="Demo order confirmed"><div className="card mx-auto max-w-xl space-y-4 p-8 text-center">
    <CheckCircle2 size={48} className="mx-auto text-green-600" /><p className="text-sm text-soft">Demo order ID</p><p className="font-mono text-2xl font-bold">{o.id}</p>
    <p className="text-sm">{o.groupName} · {o.members.length} people · delivering to {o.location} · total {inr(o.total)}</p>
    <Notice /><div className="flex justify-center gap-3"><Link to="/" className="btn-primary">Back to home</Link><Link to="/explore" className="btn-ghost">Order again</Link></div></div></Page>
}
