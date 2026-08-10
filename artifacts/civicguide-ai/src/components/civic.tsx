import { type ReactNode, useState } from 'react';
import { Link, useLocation } from 'wouter';
import {
  ArrowLeft, ArrowRight, BadgeCheck, BookOpen, BriefcaseBusiness, Building2, ChevronDown,
  CircleHelp, FileCheck2, FileText, GraduationCap, HeartPulse, Home, Landmark, Languages,
  LayoutDashboard, LogOut, Menu, MessageCircle, Search, Settings2, ShieldCheck, Sparkles,
  UserRound, X
} from 'lucide-react';

export const Logo = ({ compact = false }: { compact?: boolean }) => (
  <Link href="/" className="flex items-center gap-3 group" data-testid="link-logo">
    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[hsl(var(--sidebar-primary))] text-[hsl(var(--sidebar-primary-foreground))] shadow-sm">
      <Landmark size={21} strokeWidth={2.2} />
    </span>
    {!compact && <span className="leading-none"><span className="block text-[15px] font-bold tracking-tight">CivicGuide</span><span className="mt-1 block text-[10px] font-mono-ui uppercase tracking-[.2em] opacity-70">AI companion</span></span>}
  </Link>
);

const navItems = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/assistant', label: 'Ask CivicGuide', icon: MessageCircle },
  { href: '/schemes', label: 'Explore schemes', icon: BookOpen },
  { href: '/eligibility', label: 'Check eligibility', icon: BadgeCheck },
  { href: '/documents', label: 'Document guide', icon: FileText },
  { href: '/application', label: 'Application guide', icon: FileCheck2 }
];

export function Shell({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [language, setLanguage] = useState('English');
  const isActive = (href: string) => href === '/schemes' ? location.startsWith('/schemes') : location === href;
  const close = () => setMobileOpen(false);
  return (
    <div className="min-h-[100dvh] bg-background cg-noise">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[252px] flex-col bg-[hsl(var(--sidebar))] px-4 py-5 text-[hsl(var(--sidebar-foreground))] lg:flex">
        <div className="px-3"><Logo /></div>
        <div className="mt-10 px-3 text-[10px] font-mono-ui uppercase tracking-[.18em] opacity-55">Your civic desk</div>
        <nav className="mt-3 space-y-1" aria-label="Main navigation">
          {navItems.map(({ href, label, icon: Icon }) => <Link key={href} href={href} onClick={close} data-testid={`link-nav-${label.toLowerCase().replaceAll(' ', '-')}`} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium cg-transition ${isActive(href) ? 'bg-[hsl(var(--sidebar-accent))] text-white shadow-sm' : 'opacity-75 hover:bg-[hsl(var(--sidebar-accent))] hover:opacity-100'}`}><Icon size={18} /><span>{label}</span>{href === '/assistant' && <span className="ml-auto size-2 rounded-full bg-[hsl(var(--sidebar-primary))]" />}</Link>)}
        </nav>
        <div className="mt-auto">
          <div className="mb-3 rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="flex items-center gap-2 text-xs font-semibold"><ShieldCheck size={15} className="text-[hsl(var(--sidebar-primary))]" /> Trusted by design</div>
            <p className="mt-2 text-[11px] leading-relaxed opacity-65">Clear guidance, no guesswork. You stay in control.</p>
          </div>
          <Link href="/profile" data-testid="link-sidebar-profile" className={`flex items-center gap-3 rounded-xl px-3 py-3 ${isActive('/profile') ? 'bg-[hsl(var(--sidebar-accent))]' : 'hover:bg-[hsl(var(--sidebar-accent))]'} cg-transition`}>
            <span className="grid size-9 place-items-center rounded-full bg-[#c8ddd7] text-xs font-bold text-[#153c47]">AM</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold">Aarav Mehta</span><span className="block text-[11px] opacity-60">Resident profile</span></span><Settings2 size={16} className="opacity-60" />
          </Link>
        </div>
      </aside>
      {mobileOpen && <div className="fixed inset-0 z-40 bg-[#102c3a]/35 lg:hidden" onClick={close} />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col bg-[hsl(var(--sidebar))] px-4 py-5 text-[hsl(var(--sidebar-foreground))] transition-transform duration-200 lg:hidden ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between px-3"><Logo /><button onClick={close} aria-label="Close menu" data-testid="button-close-menu"><X size={21} /></button></div>
        <div className="mt-10 px-3 text-[10px] font-mono-ui uppercase tracking-[.18em] opacity-55">Your civic desk</div>
        <nav className="mt-3 space-y-1">{navItems.map(({ href, label, icon: Icon }) => <Link key={href} href={href} onClick={close} data-testid={`link-mobile-${label.toLowerCase().replaceAll(' ', '-')}`} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium ${isActive(href) ? 'bg-[hsl(var(--sidebar-accent))] text-white' : 'opacity-75'}`}><Icon size={18} />{label}</Link>)}</nav>
        <Link href="/profile" onClick={close} className="mt-auto flex items-center gap-3 rounded-xl bg-white/5 px-3 py-3"><span className="grid size-9 place-items-center rounded-full bg-[#c8ddd7] text-xs font-bold text-[#153c47]">AM</span><span className="text-sm font-semibold">Aarav Mehta</span></Link>
      </aside>
      <header className="sticky top-0 z-30 flex h-[70px] items-center justify-between border-b border-border/80 bg-background/90 px-5 backdrop-blur lg:hidden">
        <button onClick={() => setMobileOpen(true)} aria-label="Open menu" data-testid="button-open-menu" className="rounded-lg p-2 hover:bg-muted"><Menu size={22} /></button><Logo compact />
        <Link href="/profile" data-testid="link-mobile-profile" className="grid size-9 place-items-center rounded-full bg-[#c8ddd7] text-xs font-bold text-[#153c47]">AM</Link>
      </header>
      <main className="min-h-[100dvh] lg:pl-[252px]">{children}</main>
    </div>
  );
}

export const Page = ({ children, title, eyebrow, actions }: { children: ReactNode; title?: string; eyebrow?: string; actions?: ReactNode }) => (
  <div className="mx-auto max-w-[1320px] px-5 py-7 md:px-9 md:py-10">
    {(title || eyebrow || actions) && <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div>{eyebrow && <div className="mb-2 font-mono-ui text-[10px] uppercase tracking-[.18em] text-[hsl(var(--accent))]">{eyebrow}</div>}{title && <h1 className="text-3xl font-bold tracking-[-.035em] text-balance md:text-[40px]">{title}</h1>}</div>{actions}</div>}
    {children}
  </div>
);

export const BackLink = ({ href, children = 'Back' }: { href: string; children?: ReactNode }) => <Link href={href} data-testid="link-back" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[hsl(var(--primary))] hover:gap-3 cg-transition"><ArrowLeft size={16} />{children}</Link>;
export const Button = ({ children, href, onClick, variant = 'primary', type = 'button', disabled = false, className = '', testId }: { children: ReactNode; href?: string; onClick?: () => void; variant?: 'primary'|'secondary'|'ghost'|'dark'; type?: 'button'|'submit'; disabled?: boolean; className?: string; testId?: string }) => {
  const styles = { primary: 'bg-[hsl(var(--primary))] text-white hover:bg-[#123f64]', secondary: 'bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))] hover:bg-[#d9ecef]', ghost: 'text-[hsl(var(--primary))] hover:bg-[hsl(var(--secondary))]', dark: 'bg-[#102f42] text-white hover:bg-[#17495e]' };
  const cls = `inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold cg-transition disabled:cursor-not-allowed disabled:opacity-45 ${styles[variant]} ${className}`;
  return href ? <Link href={href} data-testid={testId} className={cls}>{children}</Link> : <button type={type} onClick={onClick} disabled={disabled} data-testid={testId} className={cls}>{children}</button>;
};

export const Badge = ({ children, tone = 'blue' }: { children: ReactNode; tone?: 'blue'|'green'|'amber'|'gray' }) => {
  const colors = { blue: 'bg-[#e4f0f5] text-[#1e5c70]', green: 'bg-[#e0f1e9] text-[#237153]', amber: 'bg-[#fff0cf] text-[#89631e]', gray: 'bg-muted text-muted-foreground' };
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold ${colors[tone]}`}>{children}</span>;
};

export const SchemeIcon = ({ category, size = 20 }: { category: string; size?: number }) => {
  const Icon = category === 'Education' || category === 'Digital access' ? GraduationCap : category === 'Health' ? HeartPulse : category === 'Employment' ? BriefcaseBusiness : category === 'Housing' ? Home : category === 'Small business' ? Building2 : category === 'Transport' ? ArrowRight : category === 'Agriculture' ? Landmark : UserRound;
  return <Icon size={size} />;
};

export function SchemeCard({ scheme, compact = false }: { scheme: any; compact?: boolean }) {
  return <Link href={`/schemes/${scheme.id}`} data-testid={`card-scheme-${scheme.id}`} className={`group cg-card cg-transition block ${compact ? 'p-4' : 'p-5'}`}>
    <div className="flex items-start justify-between gap-3"><span className="grid size-10 place-items-center rounded-xl bg-[hsl(var(--secondary))] text-[hsl(var(--primary))]"><SchemeIcon category={scheme.category} /></span><Badge tone={scheme.state === 'National' ? 'blue' : 'green'}>{scheme.state}</Badge></div>
    <div className="mt-4"><div className="mb-2 flex flex-wrap gap-2"><Badge tone="gray">{scheme.category}</Badge><Badge tone="gray">{scheme.target}</Badge></div><h3 className="text-lg font-bold leading-snug group-hover:text-[hsl(var(--primary))]">{scheme.name}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{scheme.summary}</p></div>
    <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs font-bold text-[hsl(var(--primary))]"><span>{scheme.benefitType}</span><ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></div>
  </Link>;
}

export const SectionHeading = ({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: ReactNode }) => <div className="mb-5 flex items-end justify-between gap-4"><div>{eyebrow && <div className="mb-2 font-mono-ui text-[10px] uppercase tracking-[.18em] text-[hsl(var(--accent))]">{eyebrow}</div>}<h2 className="text-2xl font-bold tracking-[-.025em]">{title}</h2></div>{action}</div>;
export const EmptyState = ({ icon: Icon = CircleHelp, title, description, action }: { icon?: any; title: string; description: string; action?: ReactNode }) => <div className="cg-card flex flex-col items-center justify-center px-6 py-14 text-center"><span className="grid size-14 place-items-center rounded-2xl bg-[hsl(var(--secondary))] text-[hsl(var(--primary))]"><Icon size={25} /></span><h3 className="mt-5 text-lg font-bold">{title}</h3><p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{description}</p>{action && <div className="mt-5">{action}</div>}</div>;
export const StatCard = ({ label, value, note, icon: Icon }: { label: string; value: string; note: string; icon: any }) => <div className="cg-card cg-shadow p-5"><div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[.1em] text-muted-foreground">{label}</span><span className="grid size-9 place-items-center rounded-lg bg-[hsl(var(--secondary))] text-[hsl(var(--primary))]"><Icon size={18} /></span></div><div className="mt-5 text-3xl font-bold tracking-tight">{value}</div><p className="mt-1 text-xs text-muted-foreground">{note}</p></div>;

export const SelectField = ({ label, value, onChange, options, id }: { label: string; value: string; onChange: (value: string) => void; options: string[]; id: string }) => <label className="block text-sm font-semibold"><span className="mb-2 block">{label}</span><span className="relative block"><select id={id} value={value} onChange={(e) => onChange(e.target.value)} data-testid={`select-${id}`} className="w-full appearance-none rounded-lg border border-input bg-card px-3.5 py-3 pr-9 text-sm font-medium outline-none focus:border-[hsl(var(--ring))] focus:ring-2 focus:ring-[hsl(var(--ring)/.18)]">{options.map((option) => <option key={option}>{option}</option>)}</select><ChevronDown size={16} className="pointer-events-none absolute right-3 top-3.5 text-muted-foreground" /></span></label>;
export const Footer = () => <footer className="border-t border-border bg-[#edf4f4] px-5 py-10 text-[#244252] md:px-9"><div className="mx-auto flex max-w-[1320px] flex-col gap-8 md:flex-row md:items-end md:justify-between"><div><Logo compact={false} /><p className="mt-4 max-w-xs text-sm leading-relaxed text-[#55727e]">A clearer way to understand public services. Built for everyday questions.</p></div><div className="text-left md:text-right"><div className="font-mono-ui text-[10px] uppercase tracking-[.15em] text-[#55727e]">Demo prototype</div><p className="mt-2 text-sm">Information is fictional. Always verify with the official portal.</p></div></div></footer>;

export const LanguageSelect = ({ value, onChange }: { value: string; onChange: (value: string) => void }) => <label className="flex items-center gap-2 text-sm font-semibold"><Languages size={16} className="text-muted-foreground" /><select value={value} onChange={(e) => onChange(e.target.value)} data-testid="select-language" className="bg-transparent text-sm outline-none"><option>English</option><option>हिन्दी</option><option>मराठी</option><option>ಕನ್ನಡ</option></select></label>;