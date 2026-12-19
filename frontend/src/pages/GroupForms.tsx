import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Page, Field } from '../components/Page'
import { useApp } from '../context/AppContext'

export function CreateGroup() {
  const { createGroup } = useApp(); const nav = useNavigate()
  const [f, setF] = useState({ name: '', creator: '', budget: '1000', mine: '300' }); const [err, setErr] = useState<Record<string, string>>({})
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); const er: Record<string, string> = {}
    if (f.name.trim().length < 3) er.name = 'Give your group a name (at least 3 characters).'
    if (!f.creator.trim()) er.creator = 'Enter your name.'
    if (!(+f.budget > 0)) er.budget = 'Enter a group budget above ₹0.'
    if (!(+f.mine > 0)) er.mine = 'Enter your personal budget above ₹0.'
    setErr(er); if (Object.keys(er).length) return
    nav(`/group/${createGroup(f.name.trim(), +f.budget, f.creator.trim(), +f.mine)}`)
  }
  return <Page title="Create a group" sub="You get an invite code to share with friends."><form onSubmit={submit} className="card max-w-lg space-y-4 p-6" noValidate>
    <Field label="Group name" error={err.name}><input className="input" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} placeholder="e.g. Block A Study Break" /></Field>
    <Field label="Your name (group creator)" error={err.creator}><input className="input" value={f.creator} onChange={e => setF({ ...f, creator: e.target.value })} /></Field>
    <div className="grid gap-4 sm:grid-cols-2"><Field label="Group budget (₹)" error={err.budget}><input type="number" className="input" value={f.budget} onChange={e => setF({ ...f, budget: e.target.value })} /></Field>
      <Field label="Your budget (₹)" error={err.mine}><input type="number" className="input" value={f.mine} onChange={e => setF({ ...f, mine: e.target.value })} /></Field></div>
    <button className="btn-primary w-full">Create group</button></form></Page>
}

export function JoinGroup() {
  const { joinGroup } = useApp(); const nav = useNavigate(); const [p] = useSearchParams()
  const [f, setF] = useState({ code: p.get('code') ?? '', name: '', budget: '250' }); const [err, setErr] = useState('')
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!f.code.trim() || !f.name.trim()) return setErr('Enter both the invite code and your name.')
    if (!(+f.budget > 0)) return setErr('Enter a budget above ₹0.')
    const r = joinGroup(f.code, f.name, +f.budget); if (r) return setErr(r)
    nav(`/group/${f.code.trim().toUpperCase()}`)
  }
  return <Page title="Join a group" sub="Enter the invite code a friend shared. Try the demo code CB-DEMO1."><form onSubmit={submit} className="card max-w-lg space-y-4 p-6" noValidate>
    <Field label="Invite code"><input className="input uppercase" value={f.code} onChange={e => setF({ ...f, code: e.target.value })} placeholder="CB-XXXXX" /></Field>
    <Field label="Your name"><input className="input" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></Field>
    <Field label="Your budget (₹)"><input type="number" className="input" value={f.budget} onChange={e => setF({ ...f, budget: e.target.value })} /></Field>
    {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
    <button className="btn-primary w-full">Join group</button></form></Page>
}
