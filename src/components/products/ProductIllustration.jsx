export default function ProductIllustration({ product, variant }) {
  const c = product.colors;
  if (variant === 0) return <svg viewBox="0 0 400 220" className="product-svg" role="img" aria-label={`${product.name} connector illustration`}>
    <rect width="400" height="220" fill={c[3]}/><rect x="40" y="40" width="200" height="140" rx="8" fill={c[0]} stroke={c[1]} strokeWidth="2"/><rect x="260" y="40" width="100" height="140" rx="6" fill={c[2]}/>
    {[0,1,2,3,4].map(i=><g key={i}><circle cx={65+i*35} cy="80" r="10" fill={c[3]} stroke={c[4]} strokeWidth="2"/><circle cx={65+i*35} cy="140" r="10" fill={c[3]} stroke={c[4]} strokeWidth="2"/></g>)}
    <rect x="240" y="60" width="20" height="100" rx="4" fill={c[1]}/><text x="200" y="200" fill={c[1]} fontSize="11" fontFamily="Barlow Condensed" fontWeight="700" letterSpacing="2" textAnchor="middle" opacity=".6">{product.name.toUpperCase()}</text>
  </svg>;
  if (variant === 1) return <svg viewBox="0 0 400 220" className="product-svg" role="img" aria-label={`${product.name} cross-section illustration`}>
    <rect width="400" height="220" fill={c[5]}/><circle cx="200" cy="110" r="90" stroke={c[1]} strokeWidth="3" fill={c[0]}/><circle cx="200" cy="110" r="65" stroke={c[2]} strokeWidth="2" fill={c[3]}/>
    {Array.from({length:8},(_,i)=>{const a=i*45*Math.PI/180;return <circle key={i} cx={200+55*Math.cos(a)} cy={110+55*Math.sin(a)} r="10" fill={c[1]}/>})}<circle cx="200" cy="110" r="12" fill={c[1]}/>
  </svg>;
  return <svg viewBox="0 0 400 220" className="product-svg" role="img" aria-label={`${product.name} wire routing illustration`}>
    <rect width="400" height="220" fill={c[5]}/><path d="M20 110 Q100 50 200 110 Q300 170 380 110" stroke={c[1]} strokeWidth="10" strokeLinecap="round" fill="none"/><path d="M20 110 Q100 90 200 110" stroke={c[0]} strokeWidth="5" strokeLinecap="round" fill="none"/><path d="M200 110 Q300 150 380 110" stroke={c[2]} strokeWidth="5" strokeLinecap="round" fill="none"/><circle cx="20" cy="110" r="20" fill={c[1]} stroke={c[2]} strokeWidth="2"/><circle cx="380" cy="110" r="20" fill={c[0]} stroke={c[1]} strokeWidth="2"/><path d="M200 110 L200 30 M200 110 L200 190" stroke={c[1]} strokeWidth="4" strokeDasharray="6 3"/><rect x="186" y="16" width="28" height="28" rx="4" fill={c[1]}/><rect x="186" y="176" width="28" height="28" rx="4" fill={c[0]}/>
  </svg>;
}