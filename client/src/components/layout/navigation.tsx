import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import LanguageSwitcher from "@/components/ui/language-switcher";
import { useLanguage } from "@/hooks/use-language";
import { Menu, X } from "lucide-react";
import tpcLogo from "@assets/Logo-1372x800_1756363560174.png";

export default function Navigation() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { path: "/", label: t("nav.home") },
    { path: "/about", label: t("nav.about") },
    { path: "/products", label: t("nav.products") },
    { path: "/services", label: t("nav.services") },
    { path: "/recruitment", label: t("nav.recruitment") },
    { path: "/contact", label: t("nav.contact") },
  ];

  const NavLink = ({ path, label, mobile = false }: { path: string; label: string; mobile?: boolean }) => {
    const isActive = location === path;
    const baseClasses = mobile
      ? "block px-3 py-2 text-base font-medium transition-colors"
      : "px-3 py-2 text-sm font-medium transition-colors";
    
    const activeClasses = isActive 
      ? "text-primary" 
      : "text-muted-foreground hover:text-primary";

    return (
      <Link href={path}>
        <span className={`${baseClasses} ${activeClasses}`} data-testid={`nav-link-${path.slice(1) || 'home'}`}>
          {label}
        </span>
      </Link>
    );
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm" : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto container-padding">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center space-x-2" data-testid="logo">
              <img 
                src={tpcLogo} 
                alt="TPC Chemicals" 
                className="h-10 w-auto"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <NavLink key={item.path} path={item.path} label={item.label} />
            ))}
          </div>

          {/* Desktop Language Switcher */}
          <div className="hidden md:flex items-center space-x-4">
            <LanguageSwitcher />
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden flex items-center space-x-4">
            <LanguageSwitcher />
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" data-testid="mobile-menu-trigger">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex items-center justify-between mb-8">
                  <img src={tpcLogo} alt="TPC Chemicals" className="h-8 w-auto" />
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    data-testid="mobile-menu-close"
                  >
                    <X className="h-6 w-6" />
                  </Button>
                </div>
                <nav className="space-y-4">
                  {navItems.map((item) => (
                    <div key={item.path} onClick={() => setIsMobileMenuOpen(false)}>
                      <NavLink path={item.path} label={item.label} mobile />
                    </div>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
