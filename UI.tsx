import type { ButtonHTMLAttributes, HTMLAttributes, PropsWithChildren, ReactNode } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Clock3, Sparkles } from 'lucide-react';

export function Button({ children, variant = 'primary', className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost' | 'danger' }) {
  return <button className={`btn btn-${variant} ${className}`} {...props}>{children}</button>;
}

export function LinkButton({ children, to, variant = 'primary', className = '' }: PropsWithChildren<{ to: string; variant?: 'primary' | 'secondary' | 'ghost'; className?: string }>) {
  return <a className={`btn btn-${variant} ${className}`} href={to}>{children}</a>;
}

export function Card({ children, className = '', ...props }: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return <section className={`card ${className}`} {...props}>{children}</section>;
}

export function Badge({ children, tone = 'purple' }: PropsWithChildren<{ tone?: 'purple' | 'green' | 'amber' | 'gray' | 'blue' | 'red' }>) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

export function PageTitle({ eyebrow, title, description, right }: { eyebrow?: string; title: string; description?: string; right?: ReactNode }) {
  return <div className="page-title-row"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p className="page-description">{description}</p>}</div>{right && <div className="page-title-actions">{right}</div>}</div>;
}

export function ProgressBar({ value, label }: { value: number; label?: string }) {
  const safeValue = Math.max(0, Math.min(100, value));
  return <div className="progress-wrap">{label && <div className="progress-label"><span>{label}</span><strong>{safeValue}%</strong></div>}<div className="progress-track"><span style={{ width: `${safeValue}%` }} /></div></div>;
}

export function IconTile({ icon, tone = 'purple', size = 'lg' }: { icon: ReactNode; tone?: string; size?: 'sm' | 'lg' }) {
  return <div className={`icon-tile tone-${tone} icon-${size}`}>{icon}</div>;
}

export function EmptyState({ icon, title, description, action }: { icon: ReactNode; title: string; description: string; action?: ReactNode }) {
  return <div className="empty-state"><div className="empty-icon">{icon}</div><h3>{title}</h3><p>{description}</p>{action}</div>;
}

export function DemoNotice({ children = 'Data dan status di halaman ini merupakan contoh demonstrasi, bukan hasil rekrutmen resmi.' }: PropsWithChildren) {
  return <div className="demo-notice"><Sparkles size={15} /> <span>{children}</span></div>;
}

export function StepItem({ done, title, description, trailing }: { done?: boolean; title: string; description?: string; trailing?: ReactNode }) {
  return <div className="step-item"><div className={`step-check ${done ? 'is-done' : ''}`}>{done ? <Check size={14} /> : <span />}</div><div className="step-copy"><strong>{title}</strong>{description && <span>{description}</span>}</div>{trailing}</div>;
}

export function StatusLine({ icon, title, detail, tone = 'purple' }: { icon?: ReactNode; title: string; detail: string; tone?: string }) {
  return <div className="status-line"><div className={`status-dot tone-${tone}`}>{icon ?? <CheckCircle2 size={16} />}</div><div><strong>{title}</strong><p>{detail}</p></div><Clock3 className="status-clock" size={16} /></div>;
}

export function MiniStat({ value, label, icon }: { value: string; label: string; icon?: ReactNode }) {
  return <div className="mini-stat"><div className="mini-stat-icon">{icon ?? <ArrowUpRight size={17} />}</div><strong>{value}</strong><span>{label}</span></div>;
}
