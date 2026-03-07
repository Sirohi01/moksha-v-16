"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Home, Info, Heart, ShieldCheck, Users, Mail, Flame, ChevronDown, BarChart3, Bookmark, FileText, Map, Globe, Video, Megaphone, Target, Anchor, Tent, BookOpen, User, Globe2, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Image from "next/image";

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  {
    label: "Mission",
    icon: Flame,
    subLinks: [
      { href: "/how-it-works", label: "How It Works", icon: FileText },
      { href: "/services", label: "Cremation Services", icon: Flame },
      { href: "/report", label: "Report a Body", icon: Megaphone },
      { href: "/our-reach", label: "Our Reach", icon: Map },
    ]
  },
  {
    label: "Campaigns",
    icon: Target,
    subLinks: [
      { href: "/campaigns/dignity-for-all", label: "Dignity for All", icon: Heart },
      { href: "/campaigns/adopt-a-city", label: "Adopt a City", icon: Globe },
      { href: "/campaigns/sacred-river", label: "The Sacred River", icon: Anchor },
      { href: "/campaigns/home-for-saathis", label: "Saathi Shelter", icon: Tent },
    ]
  },
  {
    label: "Trust",
    icon: ShieldCheck,
    subLinks: [
      { href: "/transparency", label: "Transparency Dashboard", icon: BarChart3 },
      { href: "/impact", label: "Impact Report 2024", icon: Target },
      { href: "/compliance", label: "Audit & Compliance", icon: ShieldCheck },
      { href: "/schemes", label: "Government Schemes", icon: BookOpen },
      { href: "/board", label: "Our Board", icon: Users },
      { href: "/legal", label: "Legal Center", icon: ShieldCheck },
      { href: "/about", label: "About Us", icon: Info },
    ]
  },
  {
    label: "Legacy",
    icon: Heart,
    subLinks: [
      { href: "/remembrance", label: "Wall of Remembrance", icon: Bookmark },
      { href: "/legacy-giving", label: "Legacy Giving", icon: Heart },
      { href: "/tribute", label: "In Memory Of", icon: Heart },
    ]
  },
  {
    label: "Force",
    icon: Users,
    subLinks: [
      { href: "/volunteer", label: "Saathi Portal", icon: Users },
      { href: "/saathis", label: "Meet the Saathis", icon: User },
      { href: "/corporate", label: "Partnerships", icon: Globe },
      { href: "/partners", label: "Institutional Partners", icon: Globe2 },
      { href: "/stories", label: "Stories of Change", icon: Video },
    ]
  },
  {
    label: "Media",
    icon: Mail,
    subLinks: [
      { href: "/journal", label: "The Journal", icon: BookOpen },
      { href: "/press", label: "Press Room", icon: Megaphone },
      { href: "/documentaries", label: "Documentaries", icon: Video },
      { href: "/help", label: "Help Center", icon: HelpCircle },
      { href: "/contact", label: "Contact Us", icon: Mail },
    ]
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-[1000] bg-white border-b border-stone-100 shadow-sm backdrop-blur-md bg-white/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative w-12 h-12 md:w-14 md:h-14 overflow-hidden bg-transparent">
              <Image
                src="/logo.png"
                alt="Moksha Seva Logo"
                fill
                className="object-contain group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="hidden sm:block">
              <span className="font-sans text-xl md:text-2xl font-black text-[#1c1917] leading-[0.8] block tracking-tighter uppercase whitespace-nowrap group-hover:text-[#7ab800] transition-colors">
                Moksha Seva
              </span>
              <span className="text-[10px] text-stone-400 font-bold leading-none uppercase tracking-[0.3em] mt-1.5 block">
                LIBERATION THROUGH SERVICE
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative group py-4"
                onMouseEnter={() => setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                {link.href ? (
                  <Link
                    href={link.href}
                    className={cn(
                      "px-3 py-2 text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 rounded-lg",
                      pathname === link.href
                        ? "text-[#7ab800] bg-[#7ab800]/5"
                        : "text-stone-700 hover:text-[#7ab800] hover:bg-stone-50"
                    )}
                  >
                    <link.icon className={cn("w-4 h-4 outline-none", pathname === link.href ? "text-[#7ab800]" : "text-stone-400 opacity-60")} />
                    {link.label}
                  </Link>
                ) : (
                  <button
                    className={cn(
                      "px-3 py-2 text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 rounded-lg cursor-default",
                      link.subLinks?.some(sub => sub.href === pathname)
                        ? "text-[#7ab800]"
                        : "text-stone-700 group-hover:text-[#7ab800]"
                    )}
                  >
                    <link.icon className={cn("w-4 h-4", link.subLinks?.some(sub => sub.href === pathname) ? "text-[#7ab800]" : "text-stone-400 opacity-60 group-hover:opacity-100")} />
                    {link.label}
                    <ChevronDown className="w-3.5 h-3.5 opacity-40 group-hover:rotate-180 transition-transform duration-300" />
                  </button>
                )}

                {/* Dropdown Menu */}
                {link.subLinks && (
                  <div className="absolute top-full left-0 pt-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200">
                    <div className="bg-white border border-stone-100 shadow-2xl rounded-2xl p-2 min-w-[220px]">
                      {link.subLinks.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className={cn(
                            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                            pathname === sub.href
                              ? "bg-[#7ab800]/5 text-[#7ab800]"
                              : "text-stone-600 hover:bg-stone-50 hover:text-[#7ab800]"
                          )}
                        >
                          <sub.icon className="w-4 h-4 opacity-70" />
                          <span className="text-xs font-black uppercase tracking-widest leading-none">{sub.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Contact & Donate Buttons */}
          <div className="hidden lg:flex items-center gap-5">

            <Link href="/donate">
              <Button size="sm" className="px-5 py-2.5 text-xs font-black uppercase tracking-widest bg-[#7ab800] shadow-lg shadow-[#7ab800]/10">
                DONATE
              </Button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-stone-600 hover:bg-stone-50 transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6 text-[#7ab800]" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-stone-100 bg-white shadow-2xl animate-fade-in fixed inset-x-0 h-[calc(100vh-64px)] overflow-y-auto">
          <nav className="flex flex-col p-6 gap-2" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <div key={link.label} className="border-b border-stone-50 last:border-none">
                {link.href ? (
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "px-4 py-4 text-sm font-black uppercase tracking-widest flex items-center gap-4",
                      pathname === link.href ? "text-[#7ab800]" : "text-stone-700"
                    )}
                  >
                    <link.icon className="w-4 h-4" />
                    {link.label}
                  </Link>
                ) : (
                  <div className="flex flex-col">
                    <button
                      onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                      className={cn(
                        "w-full px-4 py-4 text-sm font-black uppercase tracking-widest flex items-center justify-between",
                        link.subLinks?.some(sub => sub.href === pathname) ? "text-[#7ab800]" : "text-stone-700"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <link.icon className="w-4 h-4" />
                        {link.label}
                      </div>
                      <ChevronDown className={cn("w-4 h-4 transition-transform", openDropdown === link.label && "rotate-180")} />
                    </button>
                    {openDropdown === link.label && (
                      <div className="bg-stone-50/50 rounded-2xl mb-4 p-2 flex flex-col gap-1">
                        {link.subLinks?.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              "px-4 py-3 text-[11px] font-black uppercase tracking-widest flex items-center gap-3 rounded-xl",
                              pathname === sub.href ? "text-[#7ab800] bg-white shadow-sm" : "text-stone-500"
                            )}
                          >
                            <sub.icon className="w-3.5 h-3.5" />
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-8 flex flex-col gap-4">
              <a href="tel:+911800123456" className="flex items-center gap-4 bg-stone-50 p-4 rounded-2xl">
                <div className="w-10 h-10 rounded-full bg-[#7ab800] flex items-center justify-center">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">HELPLINE</span>
                  <span className="text-lg font-black text-[#1c1917]">1800-123-456</span>
                </div>
              </a>
              <Link href="/donate" onClick={() => setMobileOpen(false)}>
                <Button className="w-full py-5 text-sm font-black uppercase tracking-widest shadow-xl shadow-[#7ab800]/20">
                  DONATE NOW
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
