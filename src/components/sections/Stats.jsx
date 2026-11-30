import { stats } from "../../data/siteData";

export default function Stats() {
  return <section className="stats-strip py-8" aria-label="Company statistics">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-red-700">
      {stats.map(([number, label]) => <div key={label} className="text-center md:py-2"><div className="stat-num">{number}</div><div className="stat-label">{label}</div></div>)}
    </div>
  </section>;
}