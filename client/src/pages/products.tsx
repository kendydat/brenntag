import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";
import ProductFilter from "@/components/sections/product-filter";
import ProductGrid from "@/components/sections/product-grid";
import QuoteModal from "@/components/modals/quote-modal";
import { ArrowRight } from "lucide-react";

export default function Products() {
  const { t, language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  useEffect(() => {
    document.title = `${t("products.title")} - TPC Chemicals`;
  }, [t]);

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="hero-gradient text-primary-foreground section-padding">
        <div className="max-w-7xl mx-auto container-padding text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            {t("products.title")}
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed animate-slide-up">
            {t("products.subtitle")}
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto container-padding">
          {/* Product Filter */}
          <ProductFilter
            activeFilter={activeFilter}
            onFilterChange={handleFilterChange}
          />

          {/* Product Grid */}
          <ProductGrid filter={activeFilter} />

          {/* CTA Section */}
          <div className="text-center mt-16">
            <Card className="bg-secondary border-border max-w-4xl mx-auto">
              <CardContent className="p-12 text-center">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {language === "vi" 
                    ? "Không tìm thấy sản phẩm bạn cần?"
                    : "Can't find the product you need?"
                  }
                </h3>
                <p className="text-muted-foreground mb-8 text-lg">
                  {language === "vi"
                    ? "Chúng tôi có thể cung cấp giải pháp hóa chất tùy chỉnh theo yêu cầu cụ thể của bạn"
                    : "We can provide custom chemical solutions tailored to your specific requirements"
                  }
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    onClick={() => setIsQuoteModalOpen(true)}
                    data-testid="products-request-quote"
                  >
                    {language === "vi" ? "Yêu cầu báo giá tùy chỉnh" : "Request Custom Quote"}
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    data-testid="products-contact-expert"
                  >
                    {language === "vi" ? "Tư vấn chuyên gia" : "Expert Consultation"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quote Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />
    </div>
  );
}
