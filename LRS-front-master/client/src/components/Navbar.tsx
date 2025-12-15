import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";

const navItems = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Produits", href: "/produits" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50" data-testid="navbar">
      {/* Gradient background updated with multiple shades of blue */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-500 to-blue-300 backdrop-blur-2xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <Link
            href="/"
            data-testid="link-home-logo"
            className="group flex items-center gap-4 transition-transform duration-500 hover:scale-105"
          >
            <div className="relative flex flex-col leading-none">
              <div className="absolute -inset-2 bg-gradient-to-br from-blue-600/30 via-blue-400/30 to-blue-200/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0" />
              <img
                src="/pictures/LRS.png"
                alt="Laboratoires Réunis de Soin"
                className="h-32 md:h-32 object-contain relative z-10 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant="ghost"
                  className={cn(
                    "relative px-8 py-3 text-base font-medium tracking-wide overflow-hidden rounded-full transition-all duration-500",
                    location === item.href
                      ? "text-white shadow-2xl"
                      : "text-white/80 hover:text-white"
                  )}
                  data-testid={`link-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {location === item.href && (
                    <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 rounded-full" />
                  )}
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  <span className="relative z-10">{item.label}</span>
                </Button>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden relative rounded-full w-12 h-12 hover:bg-blue-900/10 transition-all duration-300"
            onClick={() => setIsOpen(!isOpen)}
            data-testid="button-mobile-menu"
            aria-label="Menu"
          >
            <div className="relative">
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
              <span className="absolute inset-0 bg-blue-500/20 rounded-full scale-0 animate-ping" />
            </div>
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "md:hidden fixed inset-x-0 top-20 md:top-24 bg-blue-700/95 backdrop-blur-2xl border-b border-blue-300/30 shadow-2xl transition-all duration-700 ease-out",
          isOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        )}
      >
        <div className="px-8 py-12 space-y-6">
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "block transition-all duration-700",
                isOpen ? `translate-x-0 opacity-100 delay-${index * 100}` : "-translate-x-full opacity-0"
              )}
            >
              <Button
                variant={location === item.href ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start text-2xl font-light tracking-wider py-8 rounded-2xl",
                  location === item.href
                    ? "bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 text-white shadow-xl"
                    : "hover:bg-blue-900/5"
                )}
                onClick={() => setIsOpen(false)}
                data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {item.label}
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
