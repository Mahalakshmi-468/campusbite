import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react'
import type { Group, Member, Order } from '../types'
import { byId } from '../data/catalogue'
import { uid, makeCode, CAMPUS_LOCATIONS, DELIVERY_FEE, PLATFORM_FEE, TAX_RATE } from '../utils/format'

interface State { groups: Group[]; activeGroupId: string | null; activeMemberId: string | null; solo: Record<string, number>; lastOrder: Order | null }

const seed = (): State => ({
  groups: [{
    id: 'g-demo', name: 'Hostel B Late Night (Demo)', code: 'CB-DEMO1', budget: 1000, creator: 'Aarav', location: CAMPUS_LOCATIONS[2],
    members: [
      { id: 'm1', name: 'Aarav', budget: 300, items: { f7: 1, f69: 1 } },
      { id: 'm2', name: 'Meera', budget: 250, items: { f87: 1, f100: 2 } },
      { id: 'm3', name: 'Karthik', budget: 200, items: {} },
    ],
  }],
  activeGroupId: null, activeMemberId: null, solo: {}, lastOrder: null,
})
const KEY = 'campusbite-state-v1'
const load = (): State => { try { const s = localStorage.getItem(KEY); if (s) return JSON.parse(s) } catch { /* ignore */ } return seed() }

export const memberSubtotal = (m: Member) => Object.entries(m.items).reduce((s, [id, q]) => s + (byId(id)?.price ?? 0) * q, 0)
export const bill = (subtotal: number) => {
  const delivery = subtotal > 0 ? DELIVERY_FEE : 0, platform = subtotal > 0 ? PLATFORM_FEE : 0
  const tax = Math.round(subtotal * TAX_RATE)
  return { subtotal, delivery, platform, tax, total: subtotal + delivery + platform + tax }
}

interface Ctx {
  state: State; group: Group | null; member: Member | null; cartCount: number
  qty: (foodId: string) => number
  add: (foodId: string) => void; remove: (foodId: string) => void
  createGroup: (name: string, budget: number, creator: string, myBudget: number) => string
  joinGroup: (code: string, name: string, budget: number) => string | null
  openGroup: (code: string) => boolean
  setActiveMember: (id: string) => void
  setMemberBudget: (id: string, budget: number) => void
  setLocation: (loc: string) => void
  placeOrder: () => Order | null
  leaveGroup: () => void
}
const C = createContext<Ctx>(null!)
export const useApp = () => useContext(C)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(load)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* storage full/blocked */ } }, [state])

  const group = state.groups.find(g => g.id === state.activeGroupId) ?? null
  const member = group?.members.find(m => m.id === state.activeMemberId) ?? null

  const patchGroup = (fn: (g: Group) => Group) => setState(s => ({ ...s, groups: s.groups.map(g => g.id === s.activeGroupId ? fn(g) : g) }))
  const change = (foodId: string, d: number) => {
    if (group && member) {
      patchGroup(g => ({ ...g, members: g.members.map(m => {
        if (m.id !== member.id) return m
        const q = Math.max(0, (m.items[foodId] ?? 0) + d); const items = { ...m.items }
        if (q === 0) delete items[foodId]; else items[foodId] = q
        return { ...m, items }
      }) }))
    } else setState(s => { const q = Math.max(0, (s.solo[foodId] ?? 0) + d); const solo = { ...s.solo }; if (q === 0) delete solo[foodId]; else solo[foodId] = q; return { ...s, solo } })
  }

  const value = useMemo<Ctx>(() => ({
    state, group, member,
    cartCount: group ? group.members.reduce((n, m) => n + Object.values(m.items).reduce((a, b) => a + b, 0), 0) : Object.values(state.solo).reduce((a, b) => a + b, 0),
    qty: id => (group && member ? member.items[id] : state.solo[id]) ?? 0,
    add: id => change(id, 1), remove: id => change(id, -1),
    createGroup: (name, budget, creator, myBudget) => {
      const m: Member = { id: uid('m'), name, budget: myBudget, items: { ...state.solo } }
      m.name = creator
      const g: Group = { id: uid('g'), name, code: makeCode(), budget, creator, members: [m], location: CAMPUS_LOCATIONS[0] }
      setState(s => ({ ...s, groups: [...s.groups, g], activeGroupId: g.id, activeMemberId: m.id, solo: {} }))
      return g.code
    },
    joinGroup: (code, name, budget) => {
      const g = state.groups.find(x => x.code.toLowerCase() === code.trim().toLowerCase())
      if (!g) return 'No group found with that code. Check the code and try again (demo code: CB-DEMO1).'
      if (g.members.some(m => m.name.toLowerCase() === name.trim().toLowerCase())) return 'That name is already taken in this group. Use a different name.'
      const m: Member = { id: uid('m'), name: name.trim(), budget, items: { ...state.solo } }
      setState(s => ({ ...s, groups: s.groups.map(x => x.id === g.id ? { ...x, members: [...x.members, m] } : x), activeGroupId: g.id, activeMemberId: m.id, solo: {} }))
      return null
    },
    openGroup: code => { const g = state.groups.find(x => x.code === code); if (!g) return false; if (g.id !== state.activeGroupId) setState(s => ({ ...s, activeGroupId: g.id, activeMemberId: g.members[0]?.id ?? null })); return true },
    setActiveMember: id => setState(s => ({ ...s, activeMemberId: id })),
    setMemberBudget: (id, budget) => patchGroup(g => ({ ...g, members: g.members.map(m => m.id === id ? { ...m, budget } : m) })),
    setLocation: loc => patchGroup(g => ({ ...g, location: loc })),
    placeOrder: () => {
      if (!group) return null
      const sub = group.members.reduce((s, m) => s + memberSubtotal(m), 0)
      if (sub === 0) return null
      const o: Order = { id: 'CB' + Date.now().toString().slice(-8), groupName: group.name, members: group.members, location: group.location, ...bill(sub), placedAt: new Date().toISOString() }
      setState(s => ({ ...s, lastOrder: o, groups: s.groups.map(g => g.id === group.id ? { ...g, members: g.members.map(m => ({ ...m, items: {} })) } : g) }))
      return o
    },
    leaveGroup: () => setState(s => ({ ...s, activeGroupId: null, activeMemberId: null })),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [state, group, member])
  return <C.Provider value={value}>{children}</C.Provider>
}
