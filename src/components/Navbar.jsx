import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "Who We Are" },
  { to: "/gallery", label: "Gallery" },
  { to: "/invoice", label: "Invoice" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="relative z-20 px-6 md:px-12 py-6">
      <div className="flex justify-between items-center">
        <Link to="/" className="text-xl font-bold tracking-wide text-white">
          MJR<span className="text-yellow-400">.</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex gap-8 text-sm text-gray-300">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={location.pathname === link.to ? "text-yellow-400" : "hover:text-yellow-400 transition"}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop contact */}
        <a
          href="mailto:mjrdecorators.uk@gmail.com"
          className="hidden md:inline-block border border-yellow-400 text-yellow-400 px-4 py-2 rounded-lg text-sm hover:bg-yellow-400 hover:text-black transition"
        >
          Contact
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white p-2"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden mt-4 bg-black/90 backdrop-blur-md border border-white/10 rounded-xl p-4 space-y-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={
                "block py-2 px-3 rounded-lg text-sm transition " +
                (location.pathname === link.to
                  ? "text-yellow-400 bg-white/10"
                  : "text-gray-300 hover:text-yellow-400 hover:bg-white/5")
              }
            >
              {link.label}
            </Link>
          ))}
          <a
            href="mailto:mjrdecorators.uk@gmail.com"
            className="block py-2 px-3 rounded-lg text-sm text-yellow-400 border border-yellow-400 text-center hover:bg-yellow-400 hover:text-black transition"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
