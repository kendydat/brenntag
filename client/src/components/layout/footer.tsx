import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/hooks/use-language";
import { Facebook, Linkedin, Youtube, Twitter, MapPin, Phone, Mail } from "lucide-react";
import tpcLogo from "@assets/Logo-1372x800_1756363560174.png";

export default function Footer() {
  const { t } = useLanguage();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto container-padding section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <img 
              src={tpcLogo} 
              alt="TPC Chemicals" 
              className="h-12 w-auto mb-6 brightness-0 invert"
            />
            <p className="text-primary-foreground/80 mb-6 leading-relaxed">
              {t("footer.description")}
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10" data-testid="social-facebook">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10" data-testid="social-linkedin">
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10" data-testid="social-youtube">
                <Youtube className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10" data-testid="social-twitter">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6">{t("footer.quickLinks")}</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/about">
                  <span className="text-primary-foreground/80 hover:text-primary-foreground transition-colors" data-testid="footer-link-about">
                    {t("nav.about")}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/products">
                  <span className="text-primary-foreground/80 hover:text-primary-foreground transition-colors" data-testid="footer-link-products">
                    {t("nav.products")}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/services">
                  <span className="text-primary-foreground/80 hover:text-primary-foreground transition-colors" data-testid="footer-link-services">
                    {t("nav.services")}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/recruitment">
                  <span className="text-primary-foreground/80 hover:text-primary-foreground transition-colors" data-testid="footer-link-careers">
                    {t("nav.recruitment")}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <span className="text-primary-foreground/80 hover:text-primary-foreground transition-colors" data-testid="footer-link-contact">
                    {t("nav.contact")}
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-lg mb-6">{t("nav.products")}</h4>
            <ul className="space-y-3">
              <li>
                <span className="text-primary-foreground/80 hover:text-primary-foreground transition-colors cursor-pointer" data-testid="footer-product-industrial">
                  {t("products.industrial")}
                </span>
              </li>
              <li>
                <span className="text-primary-foreground/80 hover:text-primary-foreground transition-colors cursor-pointer" data-testid="footer-product-food">
                  {t("products.food")}
                </span>
              </li>
              <li>
                <span className="text-primary-foreground/80 hover:text-primary-foreground transition-colors cursor-pointer" data-testid="footer-product-pharmaceutical">
                  {t("products.pharmaceutical")}
                </span>
              </li>
              <li>
                <span className="text-primary-foreground/80 hover:text-primary-foreground transition-colors cursor-pointer" data-testid="footer-product-cosmetics">
                  {t("products.cosmetics")}
                </span>
              </li>
              <li>
                <span className="text-primary-foreground/80 hover:text-primary-foreground transition-colors cursor-pointer" data-testid="footer-product-agricultural">
                  {t("products.agricultural")}
                </span>
              </li>
            </ul>
          </div>

          {/* Contact Info & Newsletter */}
          <div>
            <h4 className="font-semibold text-lg mb-6">{t("footer.contactInfo")}</h4>
            <div className="space-y-3 mb-6">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary-foreground/80 mt-0.5 flex-shrink-0" />
                <span className="text-primary-foreground/80 text-sm">
                  123 Chemical Industrial Park, District 7, Ho Chi Minh City, Vietnam
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary-foreground/80" />
                <span className="text-primary-foreground/80 text-sm">+84 28 1234 5678</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary-foreground/80" />
                <span className="text-primary-foreground/80 text-sm">info@tpcchemicals.com</span>
              </div>
            </div>

            <div>
              <h5 className="font-medium mb-3">{t("footer.newsletter")}</h5>
              <p className="text-primary-foreground/80 text-sm mb-4">
                {t("footer.newsletterText")}
              </p>
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
                  data-testid="newsletter-email"
                />
                <Button 
                  type="submit" 
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                  data-testid="newsletter-submit"
                >
                  {t("footer.subscribe")}
                </Button>
              </form>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm">
            {t("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}
