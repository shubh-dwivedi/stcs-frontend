import { useEffect, useState } from "react";
import { heroSlides } from "../../data/siteData";

function HeroArtwork({ index }) {
  return <div className={`hero-art ${heroSlides[index].theme}`} aria-hidden="true">
    {index === 0 ? <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
      {[150,350,550].map(y=><line key={`h${y}`} x1="0" y1={y} x2="1200" y2={y} />)}
      {[200,500,800,1100].map(x=><line key={`v${x}`} x1={x} y1="0" x2={x} y2="700" />)}
      {[[200,150],[500,350],[800,150],[1100,550],[200,550],[800,350]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i<4?8:6} />)}
      <path d="M500 150 L600 150 L600 250 L700 250 L700 350 M200 350 L300 350 L300 550 L500 550" />
    </svg> : index === 1 ? <svg viewBox="0 0 500 400">
      <path d="M20 200 Q100 100 250 200 Q350 280 480 200 M20 200 Q100 160 250 200 Q350 240 480 200 M20 200 Q90 200 180 180 L200 100 M20 200 Q90 200 180 220 L200 320 M250 200 L280 100 M250 200 L280 320"/>
      <circle cx="20" cy="200" r="16"/><circle cx="480" cy="200" r="16"/>
    </svg> : <svg viewBox="0 0 500 700">
      <rect x="50" y="50" width="400" height="600" rx="12"/><rect x="80" y="80" width="340" height="540" rx="8"/>
      {[200,350,500].map(y=><line key={y} x1="50" y1={y} x2="450" y2={y}/>)}
      {[[250,125],[150,275],[350,275],[150,425],[350,425],[250,575]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i===0||i===5?30:20}/>)}
    </svg>}
  </div>;
}

export default function Hero() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setActive(v => (v + 1) % heroSlides.length), 5000);
    return () => window.clearInterval(timer);
  }, []);
  const slide = heroSlides[active];
  return <section className="hero" id="hero">
    {heroSlides.map((item, index) => <div key={item.theme} className={`hero-slide ${active === index ? "active" : ""}`}><HeroArtwork index={index}/></div>)}
    <div className="hero-overlay"/>
    <div className="hero-content max-w-7xl mx-auto px-6 md:px-10 w-full">
      <div className="max-w-2xl">
        <div className="hero-eyebrow">Precision-engineered in Noida, UP</div>
        <h1 className="hero-title">{slide.title}</h1>
        <p className="hero-sub">{slide.description}</p>
        <div className="flex flex-wrap gap-4 mt-8">
          <a href="#products" className="btn-primary">View Products</a>
          <a href="#contact" className="btn-outline">Request Quote</a>
        </div>
        <div className="hero-dots mt-10" aria-label="Choose hero slide">
          {heroSlides.map((item, index) => <button key={item.theme} aria-label={`Show slide ${index + 1}`} aria-pressed={active === index} className={`hero-dot ${active === index ? "active" : ""}`} onClick={() => setActive(index)}/>)}
        </div>
      </div>
    </div>
  </section>;
}