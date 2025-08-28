import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";
import { useLocation } from "wouter";
import {
  Ship,
  Truck,
  Cog,
  Award,
  Lightbulb,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Globe,
  Microscope,
  Users,
  Clock
} from "lucide-react";

export default function Services() {
  const { t, language } = useLanguage();
  const [, setLocation] = useLocation();

  useEffect(() => {
    document.title = `${t("services.title")} - TPC Chemicals`;
  }, [t]);

  const services = [
    {
      icon: <Ship className="h-8 w-8" />,
      title: t("services.importExport"),
      description: language === "vi"
        ? "Dịch vụ xuất nhập khẩu hóa chất chuyên nghiệp với quy trình đảm bảo an toàn và hiệu quả"
        : "Professional chemical import/export services with safety-assured and efficient processes",
      features: [
        language === "vi" ? "Hỗ trợ thông quan hải quan" : "Customs clearance assistance",
        language === "vi" ? "Xử lý tài liệu" : "Documentation handling", 
        language === "vi" ? "Tuân thủ quy định" : "Regulatory compliance",
        language === "vi" ? "Mạng lưới vận chuyển toàn cầu" : "Global shipping networks"
      ],
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: <Truck className="h-8 w-8" />,
      title: t("services.logistics"),
      description: language === "vi"
        ? "Hệ thống vận chuyển và lưu kho chuyên dụng cho hóa chất với tiêu chuẩn an toàn cao"
        : "Specialized transportation and warehousing system for chemicals with high safety standards",
      features: [
        language === "vi" ? "Vận chuyển chuyên dụng" : "Specialized transportation",
        language === "vi" ? "Kho bãi đạt chuẩn" : "Standard-compliant warehouses",
        language === "vi" ? "Bao bì an toàn" : "Safe packaging",
        language === "vi" ? "Theo dõi real-time" : "Real-time tracking"
      ],
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      icon: <Cog className="h-8 w-8" />,
      title: t("services.technicalSupport"),
      description: language === "vi"
        ? "Tư vấn kỹ thuật chuyên sâu và hỗ trợ ứng dụng sản phẩm từ đội ngũ chuyên gia"
        : "In-depth technical consulting and product application support from expert team",
      features: [
        language === "vi" ? "Tối ưu hóa quy trình" : "Process optimization",
        language === "vi" ? "Phát triển ứng dụng" : "Application development",
        language === "vi" ? "Đánh giá an toàn" : "Safety assessments",
        language === "vi" ? "Chương trình đào tạo" : "Training programs"
      ],
      color: "text-tpc-yellow",
      bgColor: "bg-tpc-yellow/10",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: t("services.qualityAssurance"),
      description: language === "vi"
        ? "Kiểm tra chất lượng nghiêm ngặt và cung cấp chứng nhận COA cho mọi sản phẩm"
        : "Rigorous quality testing and COA certification for all products",
      features: [
        language === "vi" ? "Phân tích thành phần hóa học" : "Chemical composition analysis",
        language === "vi" ? "Xác minh độ tinh khiết" : "Purity verification",
        language === "vi" ? "Kiểm tra ô nhiễm" : "Contamination testing",
        language === "vi" ? "Chứng chỉ phân tích" : "Certificate of analysis"
      ],
      color: "text-tpc-cyan",
      bgColor: "bg-tpc-cyan/10",
    },
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: t("services.customSolutions"),
      description: language === "vi"
        ? "Phát triển và cung cấp giải pháp hóa chất tùy chỉnh theo yêu cầu cụ thể"
        : "Develop and provide custom chemical solutions according to specific requirements",
      features: [
        language === "vi" ? "Công thức tùy chỉnh" : "Custom formulations",
        language === "vi" ? "Gắn nhãn riêng" : "Private labeling",
        language === "vi" ? "Hợp chất chuyên dụng" : "Specialty compounds",
        language === "vi" ? "Sản xuất theo lô" : "Batch manufacturing"
      ],
      color: "text-purple-600",
      bgColor: "bg-purple-600/10",
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: t("services.marketIntelligence"),
      description: language === "vi"
        ? "Cung cấp thông tin thị trường và xu hướng giá để hỗ trợ quyết định kinh doanh"
        : "Provide market information and price trends to support business decisions",
      features: [
        language === "vi" ? "Phân tích thị trường" : "Market analysis",
        language === "vi" ? "Dự báo xu hướng" : "Trend forecasting",
        language === "vi" ? "Báo cáo giá" : "Price reporting",
        language === "vi" ? "Thông tin đối thủ" : "Competitive intelligence"
      ],
      color: "text-green-600",
      bgColor: "bg-green-600/10",
    },
  ];

  const processSteps = [
    {
      number: "1",
      title: language === "vi" ? "Tư vấn" : "Consultation",
      description: language === "vi" ? "Hiểu yêu cầu của bạn" : "Understand your requirements",
      icon: <Users className="h-6 w-6" />,
    },
    {
      number: "2", 
      title: language === "vi" ? "Thiết kế giải pháp" : "Solution Design",
      description: language === "vi" ? "Phát triển giải pháp phù hợp" : "Develop tailored solutions",
      icon: <Lightbulb className="h-6 w-6" />,
    },
    {
      number: "3",
      title: language === "vi" ? "Triển khai" : "Implementation", 
      description: language === "vi" ? "Thực hiện giải pháp" : "Execute the solution",
      icon: <Cog className="h-6 w-6" />,
    },
    {
      number: "4",
      title: language === "vi" ? "Hỗ trợ liên tục" : "Ongoing Support",
      description: language === "vi" ? "Hỗ trợ liên tục" : "Continuous assistance",
      icon: <Clock className="h-6 w-6" />,
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="hero-gradient text-primary-foreground section-padding">
        <div className="max-w-7xl mx-auto container-padding text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            {t("services.title")}
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed animate-slide-up">
            {t("services.subtitle")}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="border-border hover:border-primary transition-all duration-300 hover:shadow-lg group"
                data-testid={`service-${index}`}
              >
                <CardContent className="p-8">
                  <div className={`w-16 h-16 ${service.bgColor} rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <div className={service.color}>
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <CheckCircle className={`h-4 w-4 ${service.color} flex-shrink-0`} />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="section-padding bg-secondary">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              {language === "vi" ? "Quy trình dịch vụ" : "Our Service Process"}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {language === "vi" 
                ? "Các bước đơn giản, hiệu quả để cung cấp cho bạn các giải pháp hóa chất bạn cần"
                : "Simple, efficient steps to get you the chemical solutions you need"
              }
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center" data-testid={`process-step-${index}`}>
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto text-primary-foreground text-xl font-bold shadow-lg">
                    {step.number}
                  </div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <div className="text-primary">
                        {step.icon}
                      </div>
                    </div>
                  </div>
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  {step.title}
                </h4>
                <p className="text-muted-foreground text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto container-padding">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-12 text-center">
              <Globe className="h-16 w-16 mx-auto mb-6 opacity-80" />
              <h3 className="text-3xl font-bold mb-4">
                {language === "vi" 
                  ? "Sẵn sàng bắt đầu dự án của bạn?"
                  : "Ready to start your project?"
                }
              </h3>
              <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
                {language === "vi"
                  ? "Liên hệ với chúng tôi ngay hôm nay để thảo luận về nhu cầu hóa chất của bạn và khám phá cách chúng tôi có thể hỗ trợ"
                  : "Contact us today to discuss your chemical needs and discover how we can help"
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  variant="secondary"
                  onClick={() => setLocation("/contact")}
                  data-testid="services-contact-us"
                >
                  {language === "vi" ? "Liên hệ ngay" : "Contact Us Now"}
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                  data-testid="services-view-products"
                  onClick={() => setLocation("/products")}
                >
                  {language === "vi" ? "Xem sản phẩm" : "View Products"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
