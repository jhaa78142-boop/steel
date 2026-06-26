import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import IndiaMap from "../components/IndiaMap";
import { companyInfo } from "../data/products";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", product: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Enquiry from ${form.name || "website"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nProduct Interest: ${form.product}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${companyInfo.emails[0]}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <PageHero eyebrow="Get In Touch" title="Let's talk about your requirement" crumb="Contact" />

      <section className="bg-paper py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1fr_1.2fr] gap-14">
          {/* Contact details */}
          <Reveal direction="right">
            <div className="space-y-6">
              <div className="bg-white border border-teal-pale rounded-lg p-7 flex gap-4">
                <MapPin size={22} className="text-teal shrink-0" />
                <div>
                  <h3 className="font-display uppercase text-sm tracking-wide text-deep">Address</h3>
                  <p className="mt-1.5 text-sm text-steel-dark leading-relaxed">{companyInfo.address}</p>
                </div>
              </div>
              <div className="bg-white border border-teal-pale rounded-lg p-7 flex gap-4">
                <Phone size={22} className="text-teal shrink-0" />
                <div>
                  <h3 className="font-display uppercase text-sm tracking-wide text-deep">Phone</h3>
                  <div className="mt-1.5 flex flex-col gap-1">
                    {companyInfo.phones.map((p) => (
                      <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="text-sm text-steel-dark hover:text-teal transition-colors">
                        {p}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <div className="bg-white border border-teal-pale rounded-lg p-7 flex gap-4">
                <Mail size={22} className="text-teal shrink-0" />
                <div>
                  <h3 className="font-display uppercase text-sm tracking-wide text-deep">Email</h3>
                  <div className="mt-1.5 flex flex-col gap-1">
                    {companyInfo.emails.map((e) => (
                      <a key={e} href={`mailto:${e}`} className="text-sm text-steel-dark hover:text-teal transition-colors">
                        {e}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* India Map */}
              <IndiaMap />
            </div>
          </Reveal>

          {/* Form */}
          <Reveal direction="left">
            <div className="bg-white border border-teal-pale rounded-lg p-8 sm:p-10">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle2 size={48} className="text-teal mx-auto mb-4" />
                  <h3 className="font-display uppercase text-xl text-deep">Message ready to send</h3>
                  <p className="mt-2 text-steel-dark text-sm max-w-sm mx-auto">
                    Your email app should now be open with the enquiry pre-filled. Hit send there to
                    reach our team directly.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 text-sm font-semibold text-teal hover:text-teal-light transition-colors"
                  >
                    Send another enquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-display uppercase text-2xl text-deep mb-2">Send an Enquiry</h2>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-wide text-steel-dark mb-2">
                        Full Name
                      </label>
                      <input
                        required
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full bg-paper border border-teal-pale rounded-md px-4 py-3 text-sm text-deep focus:border-teal outline-none transition-colors"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wide text-steel-dark mb-2">
                        Phone
                      </label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full bg-paper border border-teal-pale rounded-md px-4 py-3 text-sm text-deep focus:border-teal outline-none transition-colors"
                        placeholder="+91"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wide text-steel-dark mb-2">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full bg-paper border border-teal-pale rounded-md px-4 py-3 text-sm text-deep focus:border-teal outline-none transition-colors"
                      placeholder="you@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wide text-steel-dark mb-2">
                      Product Interest
                    </label>
                    <input
                      name="product"
                      value={form.product}
                      onChange={handleChange}
                      className="w-full bg-paper border border-teal-pale rounded-md px-4 py-3 text-sm text-deep focus:border-teal outline-none transition-colors"
                      placeholder="e.g. Flanges, Pipes & Tubes"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wide text-steel-dark mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      className="w-full bg-paper border border-teal-pale rounded-md px-4 py-3 text-sm text-deep focus:border-teal outline-none transition-colors resize-none"
                      placeholder="Tell us about your requirement — grades, sizes, quantities..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2 bg-teal hover:bg-teal-light text-white font-display uppercase text-sm tracking-wide px-7 py-3.5 rounded-sm clip-corner transition-colors"
                  >
                    Send Enquiry
                    <Send size={15} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
