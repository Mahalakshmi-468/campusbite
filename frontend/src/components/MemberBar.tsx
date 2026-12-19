import { Link } from 'react-router-dom'
import { useApp, memberSubtotal } from '../context/AppContext'
import { inr } from '../utils/format'
export default function MemberBar() {
  const { group, member, state, setActiveMember } = useApp()
  if (!group) return <div className="card flex flex-wrap items-center justify-between gap-2 bg-beige p-3 text-sm"><span>Ordering solo. Want to split food and budgets with friends?</span><Link className="font-semibold text-brand" to="/group/create">Start a group</Link></div>
  return (
    <div className="card flex flex-wrap items-center gap-3 p-3 text-sm">
      <Link to={`/group/${group.code}`} className="font-semibold text-brand">{group.name}</Link><span className="text-soft">Adding food for:</span>
      <select aria-label="Choose participant" className="input w-auto" value={state.activeMemberId ?? ''} onChange={e => setActiveMember(e.target.value)}>{group.members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}</select>
      {member && <span className={memberSubtotal(member) > member.budget ? 'font-semibold text-red-600' : 'text-soft'}>{inr(memberSubtotal(member))} of {inr(member.budget)}</span>}
    </div>)
}
