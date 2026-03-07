"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Flame, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/transparency", label: "Transparency" },
  { href: "/volunteer", label: "Volunteer" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-cream-50/95 backdrop-blur-md border-b border-cream-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-saffron-500 to-gold-600 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Flame className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <div>
              <span className="font-serif text-lg font-bold text-saffron-700 leading-none block">
                Moksha Seva
              </span>
              <span className="text-xs text-stone-500 leading-none">
                Dignity in Departure
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "bg-saffron-100 text-saffron-700"
                    : "text-stone-600 hover:text-saffron-600 hover:bg-saffron-50"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+911800123456" className="flex items-center gap-1.5 text-sm text-stone-600 hover:text-saffron-600">
              <Phone className="w-3.5 h-3.5" />
              <span>1800-123-456</span>
            </a>
            <Link href="/donate">
              <Button size="sm" variant="primary">Donate Now</Button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-md text-stone-600 hover:bg-stone-100"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-cream-200 bg-cream-50 py-4 px-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "px-4 py-2.5 rounded-md text-sm font-medium",
                  pathname === link.href
                    ? "bg-saffron-100 text-saffron-700"
                    : "text-stone-600 hover:bg-saffron-50"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/donate" onClick={() => setMobileOpen(false)}>
              <Button size="sm" variant="primary" className="mt-3 w-full">
                Donate Now
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
