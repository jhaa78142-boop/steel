import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import { productCategories, companyInfo } from "../data/products";
import logo from "../assets/siyak-logo.png";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Products", to: "/products", mega: true },
  { label: "Industries", to: "/industries" },
  { label: "Quality", to: "/quality" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* Top utility strip */}
      <div className="hidden md:block bg-ink text-steel/80 text-xs tracking-wide">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center py-1.5">
          <span className="font-mono uppercase tracking-[0.18em]">{companyInfo.certification}</span>
          <div className="flex items-center gap-5">
            <a href={`mailto:${companyInfo.emails[0]}`} className="flex items-center gap-1.5 hover:text-teal-light transition-colors">
              <Mail size={12} /> {companyInfo.emails[0]}
            </a>
            <a href={`tel:${companyInfo.phones[2].replace(/\s/g, "")}`} className="flex items-center gap-1.5 hover:text-teal-light transition-colors">
              <Phone size={12} /> {companyInfo.phones[2]}
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-ink/95 backdrop-blur-md shadow-lg shadow-black/20" : "bg-ink"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img src={logo} alt="Siyak Steel International" className="h-12 w-auto" />
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.mega ? (
                <div
                  key={link.to}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <NavLink
                    to={link.to}
                  >
                    {({ isActive }) => (
                      <span className={`flex items-center gap-1 px-4 py-2 text-sm font-display tracking-wide uppercase transition-colors relative ${
                        isActive ? "text-teal-light" : "text-paper/90 hover:text-teal-light"
                      }`}>
                        {link.label}
                        <ChevronDown size={14} className={`transition-transform ${megaOpen ? "rotate-180" : ""}`} />
                        <motion.span
                          className="absolute left-4 right-4 bottom-0 h-0.5 bg-teal-light"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: isActive ? 1 : 0 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                          style={{ transformOrigin: "left" }}
                        />
                      </span>
                    )}
                  </NavLink>

                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[640px]"
                      >
                        <div className="bg-deep border border-teal/30 rounded-lg shadow-2xl shadow-black/40 p-5 grid grid-cols-2 gap-1">
                          {productCategories.map((cat) => (
                            <Link
                              key={cat.slug}
                              to={`/products/${cat.slug}`}
                              className="group flex items-start gap-2 px-3 py-2.5 rounded-md hover:bg-teal/15 transition-colors"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-light shrink-0 group-hover:scale-150 transition-transform" />
                              <span className="text-sm text-paper/85 group-hover:text-teal-light transition-colors font-medium">
                                {cat.name}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                >
                  {({ isActive }) => (
                    <span className={`px-4 py-2 text-sm font-display tracking-wide uppercase transition-colors relative ${
                      isActive ? "text-teal-light" : "text-paper/90 hover:text-teal-light"
                    }`}>
                      {link.label}
                      <motion.span
                        className="absolute left-4 right-4 bottom-0 h-0.5 bg-teal-light"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isActive ? 1 : 0 }}
                        whileHover={{ scaleX: 1 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        style={{ transformOrigin: "left" }}
                      />
                    </span>
                  )}
                </NavLink>
              )
            )}
          </div>

          <div className="hidden lg:block">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-teal hover:bg-teal-light text-ink font-display uppercase text-sm tracking-wide px-5 py-2.5 rounded-sm transition-colors clip-corner"
            >
              Get a Quote
            </Link>
          </div>

          <button
            className="lg:hidden text-paper p-2"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden bg-deep border-t border-teal/20 overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      `py-3 border-b border-white/5 text-sm font-display uppercase tracking-wide ${
                        isActive ? "text-teal-light" : "text-paper/85"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <Link
                  to="/contact"
                  className="mt-4 text-center bg-teal text-ink font-display uppercase text-sm tracking-wide px-5 py-3 rounded-sm"
                >
                  Get a Quote
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
