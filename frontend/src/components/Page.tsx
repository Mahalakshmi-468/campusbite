import { ReactNode } from 'react'
export const Page = ({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) => (
  <div className="mx-auto max-w-6xl px-4 py-8"><h1 className="font-display text-3xl font-bold md:text-4xl">{title}</h1>{sub && <p className="mt-1 max-w-2xl text-soft">{sub}</p>}<div className="mt-6">{children}</div></div>)
export const Notice = () => <p className="rounded-xl border border-brand/30 bg-brand/10 p-3 text-sm font-medium text-coral">This is a prototype simulation. No real food order or payment has been placed.</p>
export const Field = ({ label, error, children }: { label: string; error?: string; children: ReactNode }) => (
  <label className="block text-sm font-medium">{label}<div className="mt-1">{children}</div>{error && <p role="alert" className="mt-1 text-xs text-red-600">{error}</p>}</label>)
