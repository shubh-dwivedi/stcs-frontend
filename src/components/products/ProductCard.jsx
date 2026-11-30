import { useEffect, useState } from "react";
import ProductIllustration from "./ProductIllustration";

export default function ProductCard({ product }) {
  const [active, setActive] = useState(0);
  const move = (direction) =>
    setActive((current) => (current + direction + 3) % 3);
  useEffect(() => {
    const timer = window.setInterval(() => move(1), 3800);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <article className="product-card">
      <div className="prod-carousel">
        {product.images?.map((image, index) => (
          <div
            key={index}
            className={`prod-img ${active === index ? "active" : ""}`}
          >
            {image ? (
              <img
                src={image}
                alt={`${product.name} - Image ${index + 1}`}
                className="w-full h-full object-cover "
              />
            ) : (
              <ProductIllustration product={product} variant={index} />
            )}
          </div>
        ))}
        <button
          className="prod-nav-btn left"
          aria-label={`Previous ${product.name} image`}
          onClick={() => move(-1)}
        >
          ‹
        </button>
        <button
          className="prod-nav-btn right"
          aria-label={`Next ${product.name} image`}
          onClick={() => move(1)}
        >
          ›
        </button>
        <div className="prod-dots">
          {[0, 1, 2].map((index) => (
            <button
              key={index}
              aria-label={`Show image ${index + 1}`}
              aria-pressed={active === index}
              className={`prod-dot ${active === index ? "active" : ""}`}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
        {product.badge && (
          <div className="product-badge-wrap">
            <span className="prod-badge">{product.badge}</span>
          </div>
        )}
      </div>
      <div className="product-card-content">
        <h3>{product.name}</h3>
        <p>{product.desc}</p>
        <ul>
          {product.specs.map((spec) => (
            <li key={spec}>{spec}</li>
          ))}
        </ul>
        <div className="product-card-bottom">
          <div className="price-tag">{product.price}</div>
          <a href="#contact" className="enquire-link">
            Enquire
          </a>
        </div>
      </div>
    </article>
  );
}
