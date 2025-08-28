import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/hooks/use-language";
import { Shield, Eye, Award, Users, MapPin, Phone, Mail } from "lucide-react";

export default function About() {
  const { t, language } = useLanguage();

  useEffect(() => {
    document.title = `${t("about.title")} - TPC Chemicals`;
  }, [t]);

  const values = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: language === "vi" ? "An toàn tuyệt đối" : "Absolute Safety",
      description: language === "vi" 
        ? "Tuân thủ nghiêm ngặt các quy định về an toàn và bảo vệ môi trường"
        : "Strict compliance with safety and environmental protection regulations",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: language === "vi" ? "Chất lượng hàng đầu" : "Top Quality",
      description: language === "vi"
        ? "Cam kết cung cấp sản phẩm chất lượng cao với giá cạnh tranh"
        : "Committed to providing high quality products at competitive prices",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      icon: <Eye className="h-8 w-8" />,
      title: language === "vi" ? "Tầm nhìn toàn cầu" : "Global Vision",
      description: language === "vi"
        ? "Mạng lưới đối tác và khách hàng trải dài khắp 50 quốc gia"
        : "Partner and customer network spanning across 50 countries",
      color: "text-tpc-cyan",
      bgColor: "bg-tpc-cyan/10",
    },
  ];

  const teamMembers = [
    {
      name: language === "vi" ? "Nguyễn Văn A" : "John Smith",
      position: language === "vi" ? "Tổng Giám Đốc" : "Chief Executive Officer",
      description: language === "vi" 
        ? "Hơn 20 năm lãnh đạo ngành hóa chất"
        : "20+ years in chemical industry leadership",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    },
    {
      name: language === "vi" ? "Trần Thị B" : "Sarah Johnson", 
      position: language === "vi" ? "Giám Đốc Công Nghệ" : "Chief Technology Officer",
      description: language === "vi"
        ? "Tiến sĩ Kỹ thuật Hóa học, Chuyên gia đổi mới"
        : "PhD in Chemical Engineering, Innovation expert",
      image: "https://images.unsplash.com/photo-1494790108755-2616c999e9ac?w=300&h=300&fit=crop&crop=face",
    },
    {
      name: language === "vi" ? "Lê Văn C" : "Michael Chen",
      position: language === "vi" ? "Giám Đốc Điều Hành" : "Chief Operations Officer", 
      description: language === "vi"
        ? "Chuyên gia logistics và chuỗi cung ứng toàn cầu"
        : "Global logistics and supply chain expert",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    },
  ];

  const offices = [
    {
      city: language === "vi" ? "Hà Nội" : "Hanoi",
      address: language === "vi" 
        ? "456 Phố Hóa chất, Quận Cầu Giấy, Hà Nội"
        : "456 Chemical Street, Cau Giay District, Hanoi",
      phone: "+84 24 9876 5432",
    },
    {
      city: language === "vi" ? "Đà Nẵng" : "Da Nang",
      address: language === "vi"
        ? "789 Đường Công nghiệp, Quận Hải Châu, Đà Nẵng"
        : "789 Industrial Road, Hai Chau District, Da Nang",
      phone: "+84 236 5432 1098",
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="hero-gradient text-primary-foreground section-padding">
        <div className="max-w-7xl mx-auto container-padding text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            {t("about.title")}
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed animate-slide-up">
            {t("about.subtitle")}
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="animate-slide-up">
              <img
                src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&h=600&fit=crop"
                alt="Chemical laboratory"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                {language === "vi" ? "Cam kết chất lượng và an toàn" : "Commitment to Quality and Safety"}
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {language === "vi"
                  ? "Được thành lập năm 2008, TPC Chemicals đã trở thành nhà cung cấp hàng đầu các sản phẩm và giải pháp hóa chất chất lượng cao cho các ngành công nghiệp trên toàn thế giới. Cam kết về sự xuất sắc và đổi mới đã làm cho chúng tôi trở thành đối tác đáng tin cậy cho các doanh nghiệp trong nhiều lĩnh vực khác nhau."
                  : "Founded in 2008, TPC Chemicals has become a leading provider of high-quality chemical products and solutions for industries worldwide. Our commitment to excellence and innovation has made us a trusted partner for businesses across various sectors."
                }
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="text-center p-4 bg-secondary rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-2">15+</div>
                  <div className="text-muted-foreground">{t("about.experience")}</div>
                </div>
                <div className="text-center p-4 bg-secondary rounded-lg">
                  <div className="text-3xl font-bold text-accent mb-2">500+</div>
                  <div className="text-muted-foreground">{t("about.products")}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-secondary">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <Card className="border-border">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {t("about.mission")}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {t("about.missionText")}
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                  <Eye className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {t("about.vision")}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {t("about.visionText")}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Company Values */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              {language === "vi" ? "Giá trị cốt lõi" : "Core Values"}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center border-border hover:border-primary transition-colors">
                <CardContent className="p-8">
                  <div className={`w-16 h-16 ${value.bgColor} rounded-full flex items-center justify-center mx-auto mb-6`}>
                    <div className={value.color}>
                      {value.icon}
                    </div>
                  </div>
                  <h4 className="text-xl font-semibold text-foreground mb-3">
                    {value.title}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              {language === "vi" ? "Đội ngũ lãnh đạo" : "Leadership Team"}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {language === "vi"
                ? "Gặp gỡ các chuyên gia giàu kinh nghiệm đang thúc đẩy TPC Chemicals phát triển"
                : "Meet the experienced professionals driving TPC Chemicals forward"
              }
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center border-border hover:shadow-lg transition-shadow" data-testid={`team-member-${index}`}>
                <CardContent className="p-8">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium mb-4">
                    {member.position}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Offices Section */}
      <section className="section-padding bg-secondary">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              {language === "vi" ? "Văn phòng khu vực" : "Regional Offices"}
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Head Office */}
            <Card className="border-border">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">
                  {language === "vi" ? "Trụ sở chính" : "Head Office"}
                </h4>
                <p className="text-muted-foreground text-sm mb-3">
                  {language === "vi"
                    ? "123 Khu Công nghiệp Hóa chất, Quận 7, TP. Hồ Chí Minh, Việt Nam"
                    : "123 Chemical Industrial Park, District 7, Ho Chi Minh City, Vietnam"
                  }
                </p>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                  <Phone className="h-4 w-4" />
                  <span>+84 28 1234 5678</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span>info@tpcchemicals.com</span>
                </div>
              </CardContent>
            </Card>

            {/* Regional Offices */}
            {offices.map((office, index) => (
              <Card key={index} className="border-border" data-testid={`office-${office.city.toLowerCase()}`}>
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                    <MapPin className="h-6 w-6 text-accent" />
                  </div>
                  <h5 className="font-medium text-foreground mb-2">
                    {office.city} {language === "vi" ? "Chi nhánh" : "Branch"}
                  </h5>
                  <p className="text-muted-foreground text-sm mb-3">
                    {office.address}
                  </p>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>{office.phone}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
