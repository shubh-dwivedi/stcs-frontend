const companyLinks = [["Home","#hero"],["Products","#products"],["About Us","#why"],["Contact","#contact"],["Request Quote","#contact"]];
const productLinks = ["Wire Harnesses","PCB Connectors","Automotive Connectors","Panel Connectors","Crimping Tools"];

export default function Footer() {
  return (
    <footer>
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-gray-700">
          <div>
            <div className="mb-4 flex items-start gap-3">
              <div className="my-auto">
                <span className="brand-symbol">
                  <img
                    src="/logo-3.png"
                    alt="Sai Tech logo"
                    className="w-auto h-12 object-contain my-auto"
                  />
                </span>
              </div>
              <div>
                <span className="font-cond font-black text-white text-2xl tracking-wide">
                  SAI TECH
                </span>
                <span className="font-cond font-medium text-gray-300 text-sm block tracking-widest">
                  CONNECTOR SOURCE
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Manufacturer and supplier of electrical connectors, wire
              harnesses, and cable assemblies. Serving industrial, automotive,
              and manufacturing sectors since 2009.
            </p>
            {/* <div className="footer-heading">Certifications</div><div className="flex gap-2 flex-wrap">{["ISO 9001:2015","IATF 16949","RoHS"].map(item=><span className="certification" key={item}>{item}</span>)}</div> */}
            <div>
              <a
                href="https://local.google.com/place?placeid=ChIJ1wmPylnkDDkREdl7xmqcQLE&utm_medium=noren&utm_source=gbp&utm_campaign=2026"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-5 hidden md:block"
              >
                <img
                  src="/google-profile.png"
                  alt="Visit Sai Tech Google Business Profile"
                  className="w-40 h-auto object-contain rounded-md hover:opacity-80 transition-opacity"
                  loading="lazy"
                />
                <span className="text-white mt-2 block text-left">
                  Visit our Google Business Profile
                </span>
              </a>
            </div>
          </div>
          <div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="footer-heading">Company</div>
                {companyLinks.map(([label, href]) => (
                  <a href={href} className="footer-link" key={label}>
                    {label}
                  </a>
                ))}
              </div>
              <div>
                <div className="footer-heading">Products</div>
                {productLinks.map((item) => (
                  <span className="footer-link" key={item}>
                    {item}
                  </span>
                ))}
              </div>
              <div className="inline-block flex md:hidden col-span-2">
                <a
                  href="https://local.google.com/place?placeid=ChIJ1wmPylnkDDkREdl7xmqcQLE&utm_medium=noren&utm_source=gbp&utm_campaign=2026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-5 w-[90%] mx-auto"
                >
                  <img
                    src="/google-profile.png"
                    alt="Visit Sai Tech Google Business Profile"
                    className="w-full h-auto object-contain rounded-md hover:opacity-80 transition-opacity"
                    loading="lazy"
                  />
                  <span className="text-white mt-2 block text-center">
                    Visit our Google Business Profile
                  </span>
                </a>
              </div>
            </div>
            
          </div>
          <div>
            <div className="footer-heading">Our Location</div>
            <div className="map-container mb-4">
              <iframe
                src="https://www.google.com/maps?q=28.5844929,77.3196276&z=16&output=embed"
                width="100%"
                height="350"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sai Tech Connector Source Location"
                allowFullScreen
              />
              <a
                href="https://www.google.com/maps/search/?api=1&query=28.5844929%2C77.3196276&query_place_id=ChIJ1wmPylnkDDkREdl7xmqcQLE"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors mb-4"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M15 3h6v6M10 14 21 3" />
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                </svg>
                Open in Google Maps
              </a>
            </div>
            <div>
              <address className="footer-address">
                V-19, 2nd Floor, Sector 5, Harola Main Market
                <br />
                Noida, Uttar Pradesh — 201301
                <br />
                <a href="tel:+918800570928">+91 88005 70928</a>
                <br />
                <a href="mailto:sales@saitechconnector.com">
                  saitechconnectors@gmail.com
                </a>
              </address>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center pt-5 gap-3">
          <p className="text-gray-600 text-xs">
            © 2026 Sai Tech Connector Source. All rights reserved.
          </p>
          <p className="text-gray-700 text-xs">
            Made in India 🇮🇳 · Noida, Uttar Pradesh
          </p>
        </div>
      </div>
    </footer>
  );
}