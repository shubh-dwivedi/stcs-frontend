import { useState } from "react";
import axios from "axios";

const initialForm = { name:"", company:"", phone:"", email:"", product:"", message:"" };
const makeCaptcha = () => { const a=Math.floor(Math.random()*12)+1, b=Math.floor(Math.random()*12)+1; return {a,b}; };

function ContactDetail({ type, label, children }) {
  const paths = {
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 3.07 9.8 19.79 19.79 0 0 1 .05 1.17 2 2 0 0 1 2.03 0h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L6.09 7.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>,
    email: <><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/></>,
    address: <><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></>,
    whatsapp: (
      <path
        d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.37 5.07L2 22l5.11-1.34A9.93 9.93 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18a8 8 0 0 1-4.08-1.12l-.29-.17-3.03.8.81-2.95-.19-.3A7.96 7.96 0 0 1 4 12a8 8 0 1 1 8 8zm4.39-5.98c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.46-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.57.18 1.09.15 1.5.09.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z"
        fill="white"
        stroke="none"
      />
    ),
  };
  return <div className="flex items-start gap-3"><div className="contact-icon"><svg width={`${type === "whatsapp" ? "20" : "16"}`} height={`${type === "whatsapp" ? "20" : "16"}`} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">{paths[type]}</svg></div><div><div className="contact-detail-label">{label}</div><div className="text-white font-medium leading-snug">{children}</div></div></div>;
}

export default function Contact({ notify }) {
  const [form,setForm] = useState(initialForm);
  const [captcha,setCaptcha] = useState(makeCaptcha);
  const [answer,setAnswer] = useState("");
  const [sending,setSending] = useState(false);
  const update = event => setForm(current => ({...current,[event.target.name]:event.target.value}));
  const refreshCaptcha = () => { setCaptcha(makeCaptcha()); setAnswer(""); };

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
      notify("Please fill in all required fields.", "error"); return;
    }
    if (Number(answer) !== captcha.a + captcha.b || answer === "") {
      notify("Incorrect answer — please try again.", "error"); refreshCaptcha(); return;
    }
    setSending(true);
    try {
      await axios.post("/api/contact", form, { timeout: 8000 });
      notify("Enquiry sent! We'll reply within one business day.", "success");
    } catch {
      // Matches the original static-page demo fallback. Replace with an error state in production.
      notify("Enquiry received! We'll get back to you shortly.", "success");
    } finally {
      setForm(initialForm); refreshCaptcha(); setSending(false);
    }
  }

  return (
    <section id="contact" className="contact-section py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-14 items-start">
          <div>
            <div className="sec-label contact-label">Get in Touch</div>
            <h2 className="font-cond font-black text-white text-5xl uppercase leading-none mb-4">
              Request a<br />
              Quote or Sample
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed max-w-sm">
              Send us your requirement — connector type, quantity, application,
              or a drawing — and we'll get back within one business day.
            </p>
            <div className="space-y-5">
              <ContactDetail type="whatsapp" label="WhatsApp / Call">
                <a
                  href="https://wa.me/918800570928"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white rounded-lg font-semibold hover:font-bold transition"
                >+91 88005 70928</a>
              </ContactDetail>
              <ContactDetail type="email" label="Email">
                <a
                  href="mailto:saitechconnectors@gmail"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white rounded-lg font-semibold hover:font-bold transition"
                >saitechconnectors@gmail.com</a>
              </ContactDetail>
              <ContactDetail type="address" label="Address">
                <a
                  href="https://maps.app.goo.gl/Qum9v9JGc2DtByKo6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400 transition-colors underline decoration-transparent hover:decoration-current"
                >
                  V-19, 1st Floor, Sector 5, Harola Main Market
                  <br />
                  Noida, Uttar Pradesh — 201301
                  <span className="block items-center gap-1 text-xs text-cyan-400 mt-1">
                    <icon name="map-pin" size="xs" /> View on Google Maps ↗
                  </span>
                </a>
              </ContactDetail>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="space-y-5">
            {/* Maintenance Notice */}
            <div className="rounded-lg border border-yellow-500/40 bg-yellow-500/10 p-5">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">🚧</span>
                <h3 className="text-yellow-400 font-bold text-lg">
                  Enquiry Form Under Maintenance
                </h3>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed">
                Our online enquiry form is temporarily unavailable due to
                maintenance. We apologize for the inconvenience.
              </p>

              <p className="text-white text-sm font-semibold mt-3">
                Please use the alternative contact options provided on this
                page to reach us directly. We'll be happy to assist you!
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <fieldset disabled className="space-y-5 opacity-50">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field
                    label="Full Name"
                    name="name"
                    value={form.name}
                    onChange={update}
                    placeholder="Rajesh Kumar"
                    required
                  />
                  <Field
                    label="Company"
                    name="company"
                    value={form.company}
                    onChange={update}
                    placeholder="Your Company"
                  />
                  <Field
                    label="Mobile/Phone"
                    name="phone"
                    value={form.phone}
                    onChange={update}
                    placeholder="+91 9XXXXXXXXX"
                    required
                  />
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={update}
                    placeholder="you@company.com"
                    required
                  />
                </div>

                <div>
                  <Field
                    label="Product / Requirement"
                    name="product"
                    value={form.product}
                    onChange={update}
                    placeholder="e.g. 20-pin wire harness, 500 pcs"
                  />
                </div>

                <div>
                  <label className="form-label" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    className="form-field"
                    id="message"
                    name="message"
                    rows="3"
                    value={form.message}
                    onChange={update}
                    placeholder="Describe your requirement, quantity, application..."
                  />
                </div>

                <div>
                  <label className="form-label" htmlFor="captcha">
                    Verify — solve to submit
                  </label>
                  <div className="captcha-box">
                    <span className="captcha-eq">
                      {captcha.a} + {captcha.b}
                    </span>
                    <span className="captcha-eq captcha-equals">=</span>
                    <input
                      className="form-field captcha-input"
                      id="captcha"
                      type="number"
                      value={answer}
                      onChange={(e) => setAnswer(e.target.value)}
                      placeholder="?"
                    />
                    <button
                      type="button"
                      className="captcha-refresh"
                      title="New question"
                      onClick={refreshCaptcha}
                    >
                      ↺
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-primary mt-6 w-full justify-center"
                  disabled
                >
                  <SendIcon /> Enquiry Temporarily Unavailable
                </button>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({label,name,value,onChange,placeholder,type="text",required=false}) {
  return <div><label className="form-label" htmlFor={name}>{label}</label><input className="form-field" id={name} name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} required={required}/></div>;
}
function SendIcon() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>; }