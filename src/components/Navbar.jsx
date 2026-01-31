import { NavLink } from "react-router-dom";
import { useState } from "react";
import data from "../data/data.json";
import {
  Phone,
  Mail,
  Menu,
  X,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";

const socialIcons = {
  facebook: Facebook,
  twitter: Twitter,
  instagram: Instagram,
  youtube: Youtube,
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { topBar, logo, navLinks, cta } = data.navBar;

  return (
    <header className="w-full sticky top-0 z-50">
      {/* TOP BAR */}
      <div className="bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-2 hidden md:flex justify-between text-sm text-gray-700">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${topBar.phone}`}
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Phone size={14} />
              <span>{topBar.phone}</span>
            </a>

            <a
              href={`mailto:${topBar.email}`}
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Mail size={14} />
              <span>{topBar.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            {topBar.socials.map((social) => {
              const Icon = socialIcons[social.name];
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-black transition"
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* MAIN NAV */}
      <nav className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* LOGO */}
          <NavLink to="/" className="flex items-center gap-2">
            <img src={logo.src} alt={logo.alt} className="h-10" />
          </NavLink>

          {/* DESKTOP LINKS */}
          <div className="hidden md:flex items-center gap-12">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `uppercase text-sm tracking-wide font-semibold ${
                    isActive ? "text-black" : "text-gray-500"
                  } hover:text-black transition`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <NavLink
              to={cta.path}
              className="bg-black text-white px-8 py-3 rounded-md text-sm font-semibold tracking-wide hover:bg-gray-800 transition"
            >
              {cta.label}
            </NavLink>
          </div>

          {/* MOBILE TOGGLE */}
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white border-t">
          <div className="max-w-7xl mx-auto px-6 py-6 space-y-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className="block font-medium text-gray-700"
              >
                {link.label}
              </NavLink>
            ))}

            <NavLink
              to={cta.path}
              onClick={() => setOpen(false)}
              className="block text-center bg-black text-white py-3 rounded-md"
            >
              {cta.label}
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
