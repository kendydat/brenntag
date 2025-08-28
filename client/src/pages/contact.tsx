import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/use-language";
import { apiRequest } from "@/lib/queryClient";
import { insertContactMessageSchema } from "@shared/schema";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Facebook,
  Linkedin,
  Youtube,
  Twitter,
  Building
} from "lucide-react";

const contactFormSchema = insertContactMessageSchema.extend({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  useEffect(() => {
    document.title = `${t("contact.title")} - TPC Chemicals`;
  }, [t]);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const createContactMessage = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contact-messages", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: language === "vi" ? "Thành công!" : "Success!",
        description: language === "vi" 
          ? "Tin nhắn đã được gửi thành công. Chúng tôi sẽ phản hồi trong vòng 24 giờ."
          : "Message sent successfully. We will respond within 24 hours.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/contact-messages"] });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: language === "vi" ? "Lỗi!" : "Error!",
        description: language === "vi" 
          ? "Có lỗi xảy ra khi gửi tin nhắn. Vui lòng thử lại."
          : "An error occurred while sending the message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    createContactMessage.mutate(data);
  };

  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: t("contact.officeAddress"),
      content: language === "vi" 
        ? "123 Khu Công nghiệp Hóa chất, Quận 7, TP. Hồ Chí Minh, Việt Nam"
        : "123 Chemical Industrial Park, District 7, Ho Chi Minh City, Vietnam",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: t("contact.phoneNumbers"),
      content: ["+84 28 1234 5678", "+84 28 8765 4321"],
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: t("contact.emailAddresses"),
      content: ["info@tpcchemicals.com", "sales@tpcchemicals.com"],
      color: "text-tpc-cyan",
      bgColor: "bg-tpc-cyan/10",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: t("contact.businessHours"),
      content: [
        t("contact.mondayFriday"),
        t("contact.saturday")
      ],
      color: "text-tpc-yellow",
      bgColor: "bg-tpc-yellow/10",
    },
  ];

  const offices = [
    {
      name: language === "vi" ? "Chi nhánh Hà Nội" : "Hanoi Branch",
      address: language === "vi" 
        ? "456 Phố Hóa chất, Quận Cầu Giấy, Hà Nội"
        : "456 Chemical Street, Cau Giay District, Hanoi",
      phone: "+84 24 9876 5432",
    },
    {
      name: language === "vi" ? "Chi nhánh Đà Nẵng" : "Da Nang Branch",
      address: language === "vi"
        ? "789 Đường Công nghiệp, Quận Hải Châu, Đà Nẵng"
        : "789 Industrial Road, Hai Chau District, Da Nang",
      phone: "+84 236 5432 1098",
    },
  ];

  const subjectOptions = [
    { value: "general", label: t("contact.generalInquiry") },
    { value: "quote", label: t("common.requestQuote") },
    { value: "technical", label: t("contact.technicalSupportInq") },
    { value: "partnership", label: t("contact.partnership") },
    { value: "other", label: t("contact.other") },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="hero-gradient text-primary-foreground section-padding">
        <div className="max-w-7xl mx-auto container-padding text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            {t("contact.title")}
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed animate-slide-up">
            {t("contact.subtitle")}
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8">
                {language === "vi" ? "Thông tin liên hệ" : "Contact Information"}
              </h2>
              
              <div className="space-y-6 mb-8">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4" data-testid={`contact-info-${index}`}>
                    <div className={`w-12 h-12 ${info.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <div className={info.color}>
                        {info.icon}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">
                        {info.title}
                      </h4>
                      {Array.isArray(info.content) ? (
                        <div className="space-y-1">
                          {info.content.map((item, idx) => (
                            <p key={idx} className="text-muted-foreground">
                              {item}
                            </p>
                          ))}
                        </div>
                      ) : (
                        <p className="text-muted-foreground">
                          {info.content}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Regional Offices */}
              <Card className="bg-secondary border-border mb-8">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    {language === "vi" ? "Văn phòng khu vực" : "Regional Offices"}
                  </h3>
                  <div className="space-y-4">
                    {offices.map((office, index) => (
                      <div key={index} data-testid={`regional-office-${index}`}>
                        <div className="flex items-start space-x-3">
                          <Building className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <div>
                            <h5 className="font-medium text-foreground">
                              {office.name}
                            </h5>
                            <p className="text-muted-foreground text-sm">
                              {office.address}
                            </p>
                            <p className="text-muted-foreground text-sm">
                              {office.phone}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Social Media */}
              <div>
                <h4 className="font-semibold text-foreground mb-4">
                  {language === "vi" ? "Kết nối với chúng tôi" : "Connect With Us"}
                </h4>
                <div className="flex space-x-4">
                  <Button variant="outline" size="icon" className="hover:bg-primary hover:text-primary-foreground" data-testid="social-facebook">
                    <Facebook className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="icon" className="hover:bg-accent hover:text-accent-foreground" data-testid="social-linkedin">
                    <Linkedin className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="icon" className="hover:bg-tpc-yellow hover:text-white" data-testid="social-youtube">
                    <Youtube className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="icon" className="hover:bg-tpc-cyan hover:text-white" data-testid="social-twitter">
                    <Twitter className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="border-border">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  {t("contact.sendMessage")}
                </h3>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              {t("common.name")} *
                            </FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="contact-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t("common.company")}</FormLabel>
                            <FormControl>
                              <Input {...field} data-testid="contact-company" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t("common.email")} *</FormLabel>
                            <FormControl>
                              <Input type="email" {...field} data-testid="contact-email" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t("common.phone")}</FormLabel>
                            <FormControl>
                              <Input type="tel" {...field} data-testid="contact-phone" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("contact.subject")} *</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="contact-subject">
                                <SelectValue placeholder={language === "vi" ? "Chọn chủ đề" : "Select subject"} />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {subjectOptions.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                  {option.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("common.message")} *</FormLabel>
                          <FormControl>
                            <Textarea
                              {...field}
                              rows={5}
                              placeholder={language === "vi" 
                                ? "Vui lòng mô tả chi tiết yêu cầu của bạn..."
                                : "Please describe your inquiry in detail..."
                              }
                              className="resize-none"
                              data-testid="contact-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full" 
                      size="lg"
                      disabled={createContactMessage.isPending}
                      data-testid="contact-submit"
                    >
                      {createContactMessage.isPending ? (
                        language === "vi" ? "Đang gửi..." : "Sending..."
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          {language === "vi" ? "Gửi tin nhắn" : "Send Message"}
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding bg-secondary">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              {language === "vi" ? "Vị trí văn phòng" : "Office Location"}
            </h2>
          </div>
          
          <Card className="border-border overflow-hidden">
            <div className="h-96 bg-muted flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  {language === "vi" 
                    ? "Bản đồ tương tác sẽ được tích hợp tại đây"
                    : "Interactive map will be integrated here"
                  }
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
