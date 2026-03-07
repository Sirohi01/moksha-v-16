import Link from "next/link";
import { Flame, Phone, Mail, MapPin, Heart } from "lucide-react";

const footerLinks = {
  Services: [
    { label: "Cremation Services", href: "/services" },
    { label: "Documentation", href: "/services" },
    { label: "Family Support", href: "/services" },
    { label: "How It Works", href: "/how-it-works" },
  ],
  "Get Involved": [
    { label: "Volunteer", href: "/volunteer" },
    { label: "Donate", href: "/donate" },
    { label: "Report a Body", href: "/report" },
    { label: "Partner NGO", href: "/contact" },
  ],
  Resources: [
    { label: "Transparency Dashboard", href: "/transparency" },
    { label: "Unidentified Database", href: "/database" },
    { label: "Government Schemes", href: "/schemes" },
    { label: "Media & Awareness", href: "/media" },
    { label: "FAQ", href: "/faq" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      {/* Top CTA bar */}
      <div className="bg-saffron-700 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white font-medium text-sm">
            Found an unclaimed body? Report immediately and we&apos;ll respond within 24 hours.
          </p>
          <Link
            href="/report"
            className="bg-white text-saffron-700 px-5 py-2 rounded-lg text-sm font-semibold hover:bg-cream-100 transition-colors whitespace-nowrap"
          >
            Report Now →
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-saffron-500 to-gold-600 rounded-lg flex items-center justify-center">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-serif text-lg font-bold text-white">Moksha Seva</span>
                <span className="text-xs text-stone-400 block">Dignity in Departure</span>
              </div>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed mb-6 max-w-xs">
              Providing dignified cremation services for unclaimed bodies, homeless individuals,
              and poor families — because every soul deserves a respectful farewell.
            </p>
            <div className="space-y-2 text-sm">
              <a href="tel:+911800123456" className="flex items-center gap-2 text-stone-400 hover:text-saffron-400">
                <Phone className="w-4 h-4" />
                <span>1800-123-456 (Toll Free)</span>
              </a>
              <a href="mailto:info@mokshaseva.org" className="flex items-center gap-2 text-stone-400 hover:text-saffron-400">
                <Mail className="w-4 h-4" />
                <span>info@mokshaseva.org</span>
              </a>
              <div className="flex items-center gap-2 text-stone-400">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>Mohan Nagar, Ghaziabad, Uttar Pradesh, India</span>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold text-sm mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-stone-400 hover:text-saffron-400 text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-stone-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-stone-500 text-xs">
            © {new Date().getFullYear()} Moksha Seva. Registered NGO — 12A & 80G certified.
          </p>
          <p className="text-stone-500 text-xs flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-saffron-500 fill-saffron-500" /> for humanity
          </p>
        </div>
      </div>
    </footer>
  );
}
