import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";
import data from "../data/data.json";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  ChevronRight,
} from "lucide-react";

const socialIcons = {
  facebook: Facebook,
  twitter: Twitter,
  instagram: Instagram,
  youtube: Youtube,
};

const Footer = () => {
  const { contact, importantLinks, newsletter, socials, copyright } =
    data.footer;

  return (
    <footer className="bg-gray-50 mt-20">
      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-3">
        {/* CONTACT */}
        <div>
          <h3 className="font-semibold text-lg mb-6">Contact</h3>

          <p className="mb-2">
            <span className="font-semibold">Phone:</span>{" "}
            <a href={`tel:${contact.phone}`} className="text-blue-600">
              {contact.phone}
            </a>
          </p>

          <p className="mb-6">
            <span className="font-semibold">Email:</span>{" "}
            <a href={`mailto:${contact.email}`} className="text-blue-600">
              {contact.email}
            </a>
          </p>

          <div className="space-y-1 text-sm text-gray-700">
            {Object.values(contact.address).map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>
        </div>

        {/* IMPORTANT LINKS */}
        <div>
          <h3 className="font-semibold text-lg mb-6">Important</h3>
          <ul className="space-y-3">
            {importantLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className="flex items-center gap-2 text-gray-700 hover:text-black transition"
                >
                  <ChevronRight size={14} />
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h3 className="font-semibold text-lg mb-6">{newsletter.title}</h3>
          <p className="text-sm text-gray-600 mb-4">{newsletter.description}</p>

          <div className="flex w-full max-w-sm">
            <input
              type="email"
              placeholder="E-mail"
              className="w-full border border-gray-300 px-3 py-2 text-sm outline-none"
            />
            <Link
              to="/contact"
              className="bg-black text-white px-4 py-2 text-sm font-semibold inline-flex items-center"
            >
              SUBSCRIBE
            </Link>
          </div>

          <div className="flex gap-4 mt-6">
            {socials.map((social) => {
              const Icon = socialIcons[social.name];
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-gray-700 hover:text-black transition"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t text-center text-sm py-4">{copyright}</div>
    </footer>
  );
};

export default Footer;
