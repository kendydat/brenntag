import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";
import { useLocation } from "wouter";
import { ArrowRight, Play } from "lucide-react";

export default function HeroSection() {
  const { t } = useLanguage();
  const [, setLocation] = useLocation();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
        }}
      />
      <div className="absolute inset-0 hero-gradient opacity-90" />
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-tpc-yellow rounded-full opacity-20 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-16 h-16 bg-tpc-cyan rounded-full opacity-20 animate-pulse" />
      <div className="absolute top-1/2 right-20 w-12 h-12 bg-tpc-red rounded-full opacity-20 animate-pulse" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto container-padding text-center">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            {t("hero.title")}
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 leading-relaxed max-w-3xl mx-auto">
            {t("hero.subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-4 text-lg font-semibold shadow-lg transform hover:scale-105 transition-all duration-300"
              onClick={() => setLocation("/products")}
              data-testid="hero-explore-products"
            >
              <Play className="h-5 w-5 mr-2" />
              {t("hero.exploreProducts")}
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-4 text-lg font-semibold transform hover:scale-105 transition-all duration-300"
              onClick={() => setLocation("/contact")}
              data-testid="hero-get-quote"
            >
              {t("hero.getQuote")}
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
