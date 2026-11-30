import { useState } from "react";

const links = [["Home", "#hero"], ["Products", "#products"], ["About", "#why"], ["Contact", "#contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <nav className="site-nav">
    <div className="max-w-7xl mx-auto px-5 flex items-center justify-between h-16">
      <a href="#hero" className="flex items-center gap-3" aria-label="Sai Tech home">
        <span className="brand-symbol">
          <img src="/logo-3.png" alt="Sai Tech logo" className="w-auto h-full object-contain my-auto" />
        </span>
        <span className="font-cond font-bold text-white text-lg tracking-wide leading-none">
          SAI TECH <span className="text-gray-400 font-medium text-sm block">CONNECTOR SOURCE</span>
        </span>
      </a>
      <div className="hidden md:flex items-center gap-7">
        {links.map(([label, href]) => <a key={href} href={href} className="nav-link">{label}</a>)}
      </div>
      <a href="#contact" className="hidden md:inline-flex btn-primary text-sm py-2 px-5">Get a Quote</a>
      <button className="md:hidden text-white p-2" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(v => !v)}>
        <svg width="22" height="16" viewBox="0 0 22 16" fill="none"><rect y="0" width="22" height="2.5" rx="1.25" fill="currentColor"/><rect y="6.75" width="22" height="2.5" rx="1.25" fill="currentColor"/><rect y="13.5" width="22" height="2.5" rx="1.25" fill="currentColor"/></svg>
      </button>
    </div>
    {open && <div className="md:hidden px-5 pb-4 mobile-menu">
      {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="nav-link block py-2 border-b border-gray-700">{label}</a>)}
    </div>}
  </nav>;
}