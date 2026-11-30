import { products } from "../../data/siteData";
import ProductCard from "../products/ProductCard";

export default function Products() {
  return <section id="products" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-12"><div className="sec-label">Our Product Range</div><h2 className="sec-title">Industrial-Grade<br/>Electrical Connectors</h2><p className="mt-3 text-gray-500 max-w-xl text-base">From machine-spec wire harnesses to panel connectors — every connector is built for reliability under demanding conditions.</p></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{products.map(product => <ProductCard key={product.name} product={product}/>)}</div>
      <div className="mt-14 text-center bg-gray-50 border border-gray-200 rounded-xl p-8 md:p-10">
        <h3 className="text-2xl font-bold text-gray-900 mb-3">
          Looking for Something Specific?
        </h3>

        <p className="text-gray-600 max-w-2xl mx-auto mb-6 leading-relaxed">
          Explore our extensive range of electrical connectors, wire harnesses,
          and custom cable assemblies. Many more product categories and
          configurations are available.
          Contact us today to discuss your requirements and find the right
          solution for your application.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="https://wa.me/918800570928"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
          >
            WhatsApp Us
          </a>

          <a
            href="tel:+918800570928"
            className="px-6 py-3 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition"
          >
            Call Us
          </a>
        </div>
      </div>
    </div>
  </section>;
}