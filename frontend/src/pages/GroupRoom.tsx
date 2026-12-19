import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Copy, Check, AlertTriangle, Plus, Minus } from 'lucide-react'
import { Page } from '../components/Page'
import { useApp, memberSubtotal } from '../context/AppContext'
import { byId } from '../data/catalogue'
import { inr } from '../utils/format'

export default function GroupRoom() {
  const { code = '' } = useParams(); const nav = useNavigate()
  const { group, openGroup, state, setActiveMember, setMemberBudget, add, remove } = useApp()
  const [copied, setCopied] = useState('')
  const found = openGroup(code)
  useEffect(() => { /* openGroup sets active group */ }, [code])
  if (!found) return <Page title="Group not found" sub="This code isn't in this browser's demo data."><Link to="/group/join" className="btn-primary">Join with a code</Link></Page>
  if (!group) return null
  const link = `${window.location.origin}/group/join?code=${group.code}`
  const copy = (t: string, k: string) => { navigator.clipboard?.writeText(t).then(() => { setCopied(k); setTimeout(() => setCopied(''), 1500) }) }
  const total = group.members.reduce((s, m) => s + memberSubtotal(m), 0)
  const pct = Math.min(100, (total / group.budget) * 100)
  return (
    <Page title={group.name} sub={`Created by ${group.creator}`}>
      <div className="card flex flex-wrap items-center gap-3 p-4">
        <span className="text-sm text-soft">Invite code</span><span className="rounded-lg bg-beige px-3 py-1 font-mono font-semibold">{group.code}</span>
        <button className="btn-ghost" onClick={() => copy(group.code, 'c')}>{copied === 'c' ? <Check size={15} /> : <Copy size={15} />}Copy code</button>
        <button className="btn-ghost" onClick={() => copy(link, 'l')}>{copied === 'l' ? <Check size={15} /> : <Copy size={15} />}Copy invite link</button>
      </div>
      <div className="card mt-4 p-4"><div className="flex justify-between text-sm"><span>Group total {inr(total)} of {inr(group.budget)}</span><span className={total > group.budget ? 'font-semibold text-red-600' : 'text-soft'}>{total > group.budget ? `Over by ${inr(total - group.budget)}` : `${inr(group.budget - total)} left`}</span></div>
        <div className="mt-2 h-2.5 rounded-full bg-beige"><div className={`h-full rounded-full ${total > group.budget ? 'bg-red-500' : 'bg-brand'}`} style={{ width: pct + '%' }} /></div></div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">{group.members.map(m => {
        const spent = memberSubtotal(m), over = spent > m.budget, p = Math.min(100, m.budget ? (spent / m.budget) * 100 : 0)
        return <section key={m.id} className={`card p-4 ${state.activeMemberId === m.id ? 'ring-2 ring-brand' : ''}`}>
          <div className="flex items-center justify-between"><h3 className="font-semibold">{m.name}{m.name === group.creator && <span className="ml-2 rounded bg-beige px-1.5 text-xs">creator</span>}</h3>
            <label className="flex items-center gap-1 text-xs text-soft">Budget ₹<input type="number" min={1} aria-label={`${m.name} budget`} className="input w-20 py-1" value={m.budget} onChange={e => setMemberBudget(m.id, Math.max(0, +e.target.value))} /></label></div>
          <div className="mt-3 h-2 rounded-full bg-beige"><div className={`h-full rounded-full ${over ? 'bg-red-500' : 'bg-brand'}`} style={{ width: p + '%' }} /></div>
          <p className="mt-1 text-sm">Spent {inr(spent)} · <span className={over ? 'font-semibold text-red-600' : ''}>{over ? `Over by ${inr(spent - m.budget)}` : `${inr(m.budget - spent)} remaining`}</span></p>
          {over && <p className="mt-2 flex items-center gap-1.5 rounded-lg bg-red-50 p-2 text-xs text-red-700"><AlertTriangle size={14} />{m.name} is over budget. Remove an item or raise the limit.</p>}
          <ul className="mt-3 space-y-1.5 text-sm">{Object.entries(m.items).map(([id, q]) => { const f = byId(id); if (!f) return null
            return <li key={id} className="flex items-center justify-between gap-2"><span>{f.name}</span><span className="flex items-center gap-2"><button aria-label={`Remove ${f.name}`} onClick={() => { setActiveMember(m.id); remove(id) }} className="rounded-full border border-sand p-1"><Minus size={12} /></button>{q}<button aria-label={`Add ${f.name}`} onClick={() => { setActiveMember(m.id); add(id) }} className="rounded-full border border-sand p-1"><Plus size={12} /></button><span className="w-12 text-right text-soft">{inr(f.price * q)}</span></span></li> })}
            {Object.keys(m.items).length === 0 && <li className="text-soft">No food picked yet.</li>}</ul>
          <button className="btn-ghost mt-3 w-full" onClick={() => { setActiveMember(m.id); nav('/explore') }}>Add food for {m.name}</button>
        </section> })}</div>
      <div className="mt-6 flex flex-wrap gap-3"><Link to="/cart" className="btn-primary">View shared cart</Link><Link to="/group/join" className="btn-ghost">Join another group</Link></div>
    </Page>)
}
