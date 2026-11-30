import { advantages } from "../../data/siteData";

function ConnectorVisual() {
  return <svg viewBox="0 0 400 300" className="connector-visual" role="img" aria-label="Technical illustration of a 10 by 2 pin connector">
    <rect x="20" y="40" width="360" height="220" rx="10" fill="#1a1a1a" stroke="#C01820" strokeWidth="2"/>
    {Array.from({length:10},(_,i)=><g key={i}><rect x={50+i*30} y="80" width="14" height="40" rx="3" fill="#E8252F"/><rect x={50+i*30} y="180" width="14" height="40" rx="3" fill="#8B0F14"/></g>)}
    <rect x="35" y="65" width="330" height="170" rx="6" stroke="#C01820" strokeWidth="2.5" strokeDasharray="8 4" fill="none"/>
  </svg>;
}

const metrics = [["Consistent","Build Quality"],["Customizable","Connector Options"],["Large","Product Line"],["Reliable","Delivery Schedule"]];

export default function WhyUs() {
  return <section id="why" className="py-20 why-section">
    <div className="max-w-7xl mx-auto px-6"><div className="grid md:grid-cols-2 gap-14 items-start">
      <div><div className="sec-label">Why Sai Tech</div><h2 className="sec-title mb-6">Built on precision.<br/>Backed by experience.</h2><p className="text-gray-600 mb-8 leading-relaxed max-w-prose">We've been designing and manufacturing electrical connectors and wire harnesses since 2009, serving automotive OEMs, industrial automation, and electronics manufacturing supply chains across India.</p>
        <div className="space-y-7">{advantages.map(([number,title,description])=><article className="why-card" key={number}><div className="why-num">{number}</div><h3 className="font-cond font-bold text-xl text-charcoal uppercase tracking-wide mt-1">{title}</h3><p className="text-gray-500 text-sm mt-1 leading-relaxed">{description}</p></article>)}</div>
      </div>
      <div className="mt-6 md:mt-0 feature-visual"><div className="feature-corner"/><ConnectorVisual/><div className="mt-6 grid grid-cols-2 gap-4">{metrics.map(([value,label])=><div className="text-center" key={label}><div className="feature-metric">{value}</div><div className="feature-label">{label}</div></div>)}</div></div>
    </div></div>
  </section>;
}