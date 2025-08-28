import { useEffect } from "react";
import HeroSection from "@/components/sections/hero-section";
import StatsSection from "@/components/sections/stats-section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/hooks/use-language";
import { useLocation } from "wouter";
import { 
  Shield, 
  Globe, 
  Award, 
  Clock, 
  ArrowRight,
  CheckCircle,
  Microscope,
  Truck,
  Headphones
} from "lucide-react";

export default function Home() {
  const { t, language } = useLanguage();
  const [, setLocation] = useLocation();

  useEffect(() => {
    document.title = `TPC Chemicals - ${t("hero.title")}`;
  }, [t]);

  const features = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: language === "vi" ? "Đảm bảo chất lượng" : "Quality Assurance",
      description: language === "vi" 
        ? "Sản phẩm được chứng nhận ISO với kiểm tra toàn diện"
        : "ISO certified products with comprehensive testing",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: <Truck className="h-8 w-8" />,
      title: language === "vi" ? "Logistics toàn cầu" : "Global Logistics", 
      description: language === "vi"
        ? "Vận chuyển toàn thế giới với đóng gói an toàn"
        : "Worldwide shipping with secure packaging",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      icon: <Headphones className="h-8 w-8" />,
      title: language === "vi" ? "Hỗ trợ 24/7" : "24/7 Support",
      description: language === "vi"
        ? "Hỗ trợ kỹ thuật 24/7"
        : "Round-the-clock technical assistance",
      color: "text-tpc-yellow",
      bgColor: "bg-tpc-yellow/10",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: language === "vi" ? "15+ năm kinh nghiệm" : "15+ Years Experience",
      description: language === "vi"
        ? "Chuyên môn ngành và thành tích đã được chứng minh"
        : "Industry expertise and proven track record",
      color: "text-tpc-cyan", 
      bgColor: "bg-tpc-cyan/10",
    },
  ];

  const productCategories = [
    {
      title: language === "vi" ? "Hóa chất công nghiệp" : "Industrial Chemicals",
      description: language === "vi" 
        ? "Dung môi, axit và hóa chất cơ bản"
        : "Solvents, acids, and base chemicals",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600",
      gradient: "from-primary/70 to-primary/50",
    },
    {
      title: language === "vi" ? "Hóa chất phân tích" : "Laboratory Reagents",
      description: language === "vi"
        ? "Hóa chất phân tích độ tinh khiết cao" 
        : "High-purity analytical chemicals",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600",
      gradient: "from-accent/70 to-accent/50",
    },
    {
      title: language === "vi" ? "Hóa chất chuyên dụng" : "Specialty Chemicals",
      description: language === "vi"
        ? "Công thức và hợp chất tùy chỉnh"
        : "Custom formulations and compounds",
      image: "https://images.unsplash.com/photo-1532187643603-ba119ca4109e?w=600", 
      gradient: "from-tpc-yellow/70 to-tpc-yellow/50",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Stats Section */}
      <StatsSection />

      {/* Features Section */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              {language === "vi" ? "Tại sao chọn TPC Chemicals?" : "Why Choose TPC Chemicals?"}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {language === "vi" 
                ? "Chúng tôi cung cấp giải pháp hóa chất toàn diện với đảm bảo chất lượng và dịch vụ chuyên nghiệp"
                : "We provide comprehensive chemical solutions with quality assurance and professional service"
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group border-border hover:border-primary transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 ${feature.bgColor} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <div className={feature.color}>
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories Preview */}
      <section className="section-padding bg-secondary">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              {language === "vi" ? "Danh mục sản phẩm" : "Our Product Categories"}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {language === "vi"
                ? "Đa dạng hóa chất công nghiệp và chuyên dụng"
                : "Comprehensive range of industrial and specialty chemicals"
              }
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productCategories.map((category, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl border border-border hover:border-primary transition-all duration-300 cursor-pointer product-card"
                onClick={() => setLocation("/products")}
                data-testid={`home-product-category-${index}`}
              >
                <div 
                  className="h-64 relative bg-cover bg-center"
                  style={{ backgroundImage: `url(${category.image})` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} group-hover:opacity-80 transition-opacity duration-300`} />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {category.title}
                    </h3>
                    <p className="text-white/90 leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg"
              onClick={() => setLocation("/products")}
              className="px-8 py-4 text-lg font-semibold"
              data-testid="home-view-all-products"
            >
              {language === "vi" ? "Xem tất cả sản phẩm" : "View All Products"}
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <img 
                src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800" 
                alt="Chemical laboratory"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                {language === "vi" ? "Cam kết chất lượng và an toàn" : "Commitment to Quality and Safety"}
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                {language === "vi"
                  ? "Với hơn 15 năm kinh nghiệm trong ngành hóa chất, TPC Chemicals đã xây dựng được mạng lưới đối tác rộng khắp và danh tiếng vững chắc trên thị trường quốc tế."
                  : "With over 15 years of experience in the chemical industry, TPC Chemicals has built an extensive partner network and solid reputation in the international market."
                }
              </p>
              <div className="space-y-4 mb-8">
                {[
                  language === "vi" ? "Chứng nhận ISO 9001:2015 về quản lý chất lượng" : "ISO 9001:2015 certified for quality management",
                  language === "vi" ? "Tuân thủ nghiêm ngặt các tiêu chuẩn an toàn quốc tế" : "Strict compliance with international safety standards", 
                  language === "vi" ? "Đội ngũ chuyên gia giàu kinh nghiệm" : "Team of experienced professionals"
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => setLocation("/about")}
                data-testid="home-learn-more"
              >
                {language === "vi" ? "Tìm hiểu thêm" : "Learn More"}
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
