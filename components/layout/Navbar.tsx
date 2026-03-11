"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Phone, Home, Info, Heart, ShieldCheck, Users, Mail, Flame, ChevronDown, BarChart3, Bookmark, FileText, Map, Globe, Video, Megaphone, Target, Anchor, Tent, BookOpen, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Image from "next/image";

interface NavLink {
  href?: string;
  label: string;
  icon: any;
  subLinks?: {
    href: string;
    label: string;
    icon: any;
  }[];
}

const navLinks: NavLink[] = [
  {
    href: "/",
    label: "Home",
    icon: Home,
  },

  {
    label: "About",
    icon: Info,
    subLinks: [
      { href: "/about", label: "About Us", icon: Info },
      { href: "/how-it-works", label: "How It Works", icon: FileText },
      { href: "/why-moksha-seva", label: "Why Choose Us", icon: Target },
      { href: "/our-reach", label: "Our Reach", icon: Map },
      { href: "/board", label: "Leadership", icon: Users },
    ],
  },

  {
    label: "Services",
    icon: Flame,
    subLinks: [
      { href: "/services", label: "Cremation Services", icon: Flame },
      { href: "/report", label: "Report Unclaimed Body", icon: Megaphone },
    ],
  },

  {
    label: "Campaigns",
    icon: Target,
    subLinks: [
      { href: "/campaigns/dignity-for-all", label: "Dignity For All", icon: Heart },
      { href: "/campaigns/adopt-a-city", label: "Adopt a City", icon: Globe },
      { href: "/campaigns/sacred-river", label: "Sacred River Initiative", icon: Anchor },
      { href: "/campaigns/home-for-saathis", label: "Saathi Shelter", icon: Tent },
    ],
  },

  {
    label: "Impact",
    icon: TrendingUp,
    subLinks: [
      { href: "/impact", label: "Our Impact", icon: TrendingUp },
      { href: "/stories", label: "Stories of Change", icon: Video },
      { href: "/remembrance", label: "Wall of Remembrance", icon: Bookmark },
      { href: "/testimonials", label: "Testimonials", icon: Heart },
    ],
  },

  {
    label: "Get Involved",
    icon: Users,
    subLinks: [
      { href: "/volunteer", label: "Volunteer", icon: Users },
      { href: "/corporate", label: "Corporate Partnerships", icon: Globe },
      { href: "/legacy-giving", label: "Legacy Giving", icon: Heart },
      { href: "/tribute", label: "In Memory Of", icon: Heart },
    ],
  },

  {
    label: "Trust",
    icon: ShieldCheck,
    subLinks: [
      { href: "/transparency", label: "Transparency Dashboard", icon: BarChart3 },
      { href: "/schemes", label: "Government Schemes", icon: BookOpen },
    ],
  },

  {
    label: "Contact",
    icon: Mail,
    subLinks: [
      { href: "/press", label: "Press Room", icon: Megaphone },
      { href: "/documentaries", label: "Documentaries", icon: Video },
      { href: "/contact", label: "Contact Us", icon: Mail },
    ],
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [adminCode, setAdminCode] = useState('');
  const [showAdminInput, setShowAdminInput] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogoClick = (e: React.MouseEvent) => {
    // Check for triple click on logo to show admin access
    if (e.detail === 3) {
      setShowAdminInput(true);
    }
  };

  const handleAdminAccess = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminCode === '8087') {
      router.push('/admin/login');
      setShowAdminInput(false);
      setAdminCode('');
    } else {
      alert('Invalid access code');
      setAdminCode('');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-[1000] bg-white border-b border-stone-100 shadow-sm backdrop-blur-md bg-white/90">
        <div className="max-w-7xl mx-auto px-2 sm:px-3 lg:px-4">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo Section */}
            <Link 
              href="/" 
              className="flex items-center gap-3 group shrink-0"
              onClick={handleLogoClick}
            >
              <div className="relative w-10 h-10 md:w-12 md:h-12 overflow-hidden bg-transparent">
                <Image
                  src="/logo.png"
                  alt="Moksha Seva Logo"
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="hidden sm:block">
                <span className="font-sans text-lg md:text-xl font-bold text-[#1c1917] leading-tight block group-hover:text-[#7ab800] transition-colors">
                  Moksha Seva
                </span>
                <span className="text-[9px] text-stone-400 font-medium leading-none uppercase tracking-wider mt-0.5 block">
                  LIBERATION THROUGH SERVICE
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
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
                        "px-1.5 xl:px-2 py-2 text-xs xl:text-sm font-medium transition-all flex items-center gap-1.5 rounded-lg",
                        pathname === link.href
                          ? "text-[#7ab800] bg-[#7ab800]/5"
                          : "text-stone-700 hover:text-[#7ab800] hover:bg-stone-50"
                      )}
                    >
                      <link.icon className={cn("w-4 h-4", pathname === link.href ? "text-[#7ab800]" : "text-stone-400")} />
                      {link.label}
                    </Link>
                  ) : (
                    <button
                      className={cn(
                        "px-1.5 xl:px-2 py-2 text-xs xl:text-sm font-medium transition-all flex items-center gap-1.5 rounded-lg cursor-default",
                        link.subLinks?.some(sub => sub.href === pathname)
                          ? "text-[#7ab800]"
                          : "text-stone-700 group-hover:text-[#7ab800]"
                      )}
                    >
                      <link.icon className={cn("w-4 h-4", link.subLinks?.some(sub => sub.href === pathname) ? "text-[#7ab800]" : "text-stone-400 group-hover:text-[#7ab800]")} />
                      {link.label}
                      <ChevronDown className="w-3 h-3 opacity-60 group-hover:rotate-180 transition-transform duration-300" />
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
                            <span className="text-sm font-medium">{sub.label}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Contact & Donate Buttons */}
            <div className="hidden lg:flex items-center gap-1">
              <Link href="/donate">
                <Button size="sm" className="px-2 py-1.5 text-sm font-medium bg-[#7ab800] shadow-lg shadow-[#7ab800]/10">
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
      </header>

      {/* Hidden Admin Access Modal */}
      {showAdminInput && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[2000]">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4">
            <h3 className="text-lg font-semibold text-stone-900 mb-4">Admin Access</h3>
            <form onSubmit={handleAdminAccess}>
              <input
                type="password"
                placeholder="Enter access code"
                value={adminCode}
                onChange={(e) => setAdminCode(e.target.value)}
                className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent mb-4"
                autoFocus
              />
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowAdminInput(false);
                    setAdminCode('');
                  }}
                  className="flex-1 px-4 py-2 text-stone-600 border border-stone-300 rounded-lg hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-saffron-600 text-white rounded-lg hover:bg-saffron-700"
                >
                  Access
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Navigation Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-stone-100 bg-white shadow-2xl fixed inset-x-0 top-16 md:top-20 h-[calc(100vh-4rem)] md:h-[calc(100vh-5rem)] overflow-y-auto z-50">
          <nav className="flex flex-col p-3 sm:p-4 gap-2" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <div key={link.label} className="border-b border-stone-50 last:border-none">
                {link.href ? (
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "px-3 py-3 text-sm font-medium flex items-center gap-4 rounded-lg transition-colors",
                      pathname === link.href ? "text-[#7ab800] bg-[#7ab800]/5" : "text-stone-700 active:bg-stone-50"
                    )}
                  >
                    <link.icon className="w-5 h-5 flex-shrink-0" />
                    <span className="truncate">{link.label}</span>
                  </Link>
                ) : (
                  <div className="flex flex-col">
                    <button
                      onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                      className={cn(
                        "w-full px-3 py-3 text-sm font-medium flex items-center justify-between rounded-lg transition-colors active:bg-stone-50",
                        link.subLinks?.some(sub => sub.href === pathname) ? "text-[#7ab800]" : "text-stone-700"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <link.icon className="w-5 h-5 flex-shrink-0" />
                        <span className="truncate">{link.label}</span>
                      </div>
                      <ChevronDown className={cn("w-4 h-4 transition-transform flex-shrink-0", openDropdown === link.label && "rotate-180")} />
                    </button>
                    {openDropdown === link.label && (
                      <div className="bg-stone-50/50 rounded-xl mb-3 mt-2 p-2 flex flex-col gap-1 animate-fade-in">
                        {link.subLinks?.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => {
                              setMobileOpen(false);
                              setOpenDropdown(null);
                            }}
                            className={cn(
                              "px-3 py-2.5 text-sm font-medium flex items-center gap-3 rounded-lg transition-colors",
                              pathname === sub.href ? "text-[#7ab800] bg-white shadow-sm" : "text-stone-600 active:bg-white"
                            )}
                          >
                            <sub.icon className="w-4 h-4 flex-shrink-0" />
                            <span className="truncate">{sub.label}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
            
            {/* Mobile CTA Section */}
            <div className="mt-6 flex flex-col gap-3 pb-6">
              <a 
                href="tel:+911800123456" 
                className="flex items-center gap-4 bg-stone-50 p-4 rounded-xl active:bg-stone-100 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-[#7ab800] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs text-stone-400 font-medium">24/7 HELPLINE</span>
                  <span className="text-lg font-bold text-[#1c1917] truncate">1800-123-456</span>
                </div>
              </a>
              
              <Link 
                href="/donate" 
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                <Button className="w-full py-4 text-sm font-medium shadow-lg shadow-[#7ab800]/20 bg-[#7ab800] hover:bg-[#6a9f00] transition-colors">
                  <Heart className="w-4 h-4 mr-2" />
                  DONATE NOW
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}