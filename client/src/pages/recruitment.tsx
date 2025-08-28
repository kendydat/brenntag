import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/use-language";
import { apiRequest } from "@/lib/queryClient";
import { insertJobApplicationSchema } from "@shared/schema";
import {
  GraduationCap,
  Users,
  TrendingUp,
  Heart,
  MapPin,
  Clock,
  Send,
  Building
} from "lucide-react";

const applicationFormSchema = insertJobApplicationSchema.extend({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone is required"),
});

type ApplicationFormData = z.infer<typeof applicationFormSchema>;

export default function Recruitment() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);

  useEffect(() => {
    document.title = `${t("nav.recruitment")} - TPC Chemicals`;
  }, [t]);

  const form = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationFormSchema),
    defaultValues: {
      position: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      experience: "",
      education: "",
      coverLetter: "",
      resumeUrl: "",
    },
  });

  const createJobApplication = useMutation({
    mutationFn: async (data: ApplicationFormData) => {
      const response = await apiRequest("POST", "/api/job-applications", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: language === "vi" ? "Thành công!" : "Success!",
        description: language === "vi" 
          ? "Đơn ứng tuyển đã được gửi thành công. Chúng tôi sẽ liên hệ với bạn sớm."
          : "Job application submitted successfully. We will contact you soon.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/job-applications"] });
      form.reset();
      setIsApplicationModalOpen(false);
    },
    onError: (error) => {
      toast({
        title: language === "vi" ? "Lỗi!" : "Error!",
        description: language === "vi" 
          ? "Có lỗi xảy ra khi gửi đơn ứng tuyển. Vui lòng thử lại."
          : "An error occurred while submitting the application. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ApplicationFormData) => {
    createJobApplication.mutate(data);
  };

  const benefits = [
    {
      icon: <GraduationCap className="h-8 w-8" />,
      title: language === "vi" ? "Phát triển chuyên môn" : "Professional Development",
      description: language === "vi" 
        ? "Chương trình đào tạo liên tục và cơ hội học hỏi từ các chuyên gia hàng đầu"
        : "Continuous training programs and learning opportunities from leading experts",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: language === "vi" ? "Môi trường làm việc" : "Work Environment",
      description: language === "vi"
        ? "Văn hóa doanh nghiệp tích cực, đội ngũ đồng nghiệp thân thiện và hỗ trợ"
        : "Positive corporate culture with friendly and supportive colleagues",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: language === "vi" ? "Thăng tiến rõ ràng" : "Clear Advancement",
      description: language === "vi"
        ? "Lộ trình sự nghiệp minh bạch với nhiều cơ hội thăng tiến và phát triển"
        : "Transparent career path with many advancement and development opportunities",
      color: "text-tpc-cyan",
      bgColor: "bg-tpc-cyan/10",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: language === "vi" ? "Cân bằng cuộc sống" : "Work-Life Balance",
      description: language === "vi"
        ? "Lịch trình linh hoạt và quyền lợi toàn diện"
        : "Flexible schedules and comprehensive benefits",
      color: "text-tpc-yellow",
      bgColor: "bg-tpc-yellow/10",
    },
  ];

  const jobOpenings = [
    {
      id: "export-specialist",
      title: language === "vi" ? "Chuyên viên Xuất nhập khẩu" : "Export Specialist",
      department: language === "vi" ? "Phòng Thương mại" : "Commercial Department",
      type: language === "vi" ? "Toàn thời gian" : "Full-time",
      location: language === "vi" ? "TP. Hồ Chí Minh" : "Ho Chi Minh City",
      description: language === "vi"
        ? "Xử lý các thủ tục xuất nhập khẩu hóa chất, liên hệ với khách hàng và đối tác quốc tế"
        : "Handle chemical import/export procedures, liaise with international customers and partners",
      requirements: [
        language === "vi" ? "Tốt nghiệp đại học ngành Thương mại Quốc tế hoặc tương đương" : "University degree in International Trade or equivalent",
        language === "vi" ? "Ít nhất 2 năm kinh nghiệm xuất nhập khẩu" : "Minimum 2 years import/export experience",
        language === "vi" ? "Tiếng Anh thành thạo" : "Fluent English proficiency",
        language === "vi" ? "Kỹ năng giao tiếp và đàm phán tốt" : "Good communication and negotiation skills"
      ],
    },
    {
      id: "chemical-engineer",
      title: language === "vi" ? "Kỹ sư Hóa học" : "Chemical Engineer",
      department: language === "vi" ? "Phòng Kỹ thuật" : "Technical Department",
      type: language === "vi" ? "Toàn thời gian" : "Full-time",
      location: language === "vi" ? "TP. Hồ Chí Minh" : "Ho Chi Minh City", 
      description: language === "vi"
        ? "Hỗ trợ kỹ thuật khách hàng, phát triển ứng dụng sản phẩm và giải pháp hóa chất"
        : "Provide technical customer support, develop product applications and chemical solutions",
      requirements: [
        language === "vi" ? "Bằng cử nhân Kỹ thuật Hóa học" : "Bachelor's degree in Chemical Engineering",
        language === "vi" ? "3+ năm kinh nghiệm trong ngành hóa chất" : "3+ years experience in chemical industry",
        language === "vi" ? "Hiểu biết về quy trình sản xuất và ứng dụng hóa chất" : "Understanding of chemical production processes and applications",
        language === "vi" ? "Kỹ năng giải quyết vấn đề và phân tích" : "Problem-solving and analytical skills"
      ],
    },
    {
      id: "sales-executive",
      title: language === "vi" ? "Nhân viên Kinh doanh" : "Sales Executive",
      department: language === "vi" ? "Phòng Kinh doanh" : "Sales Department",
      type: language === "vi" ? "Toàn thời gian" : "Full-time",
      location: language === "vi" ? "Hà Nội" : "Hanoi",
      description: language === "vi"
        ? "Phát triển khách hàng mới, chăm sóc khách hàng hiện tại và thực hiện kế hoạch bán hàng"
        : "Develop new customers, maintain existing customers and execute sales plans",
      requirements: [
        language === "vi" ? "Tốt nghiệp đại học các ngành liên quan" : "University degree in related fields",
        language === "vi" ? "Kinh nghiệm bán hàng B2B ít nhất 1 năm" : "Minimum 1 year B2B sales experience",
        language === "vi" ? "Kỹ năng giao tiếp và thuyết trình tốt" : "Good communication and presentation skills",
        language === "vi" ? "Có thể đi công tác thường xuyên" : "Able to travel frequently"
      ],
    },
    {
      id: "quality-manager",
      title: language === "vi" ? "Quản lý Chất lượng" : "Quality Manager",
      department: language === "vi" ? "Phòng QA/QC" : "QA/QC Department",
      type: language === "vi" ? "Toàn thời gian" : "Full-time",
      location: language === "vi" ? "TP. Hồ Chí Minh" : "Ho Chi Minh City",
      description: language === "vi"
        ? "Kiểm soát chất lượng sản phẩm, xây dựng quy trình QA/QC và đảm bảo tuân thủ tiêu chuẩn"
        : "Control product quality, establish QA/QC processes and ensure standard compliance",
      requirements: [
        language === "vi" ? "Bằng cử nhân Hóa học hoặc ngành liên quan" : "Bachelor's degree in Chemistry or related field",
        language === "vi" ? "5+ năm kinh nghiệm QA/QC" : "5+ years QA/QC experience",
        language === "vi" ? "Hiểu biết về tiêu chuẩn ISO và GMP" : "Knowledge of ISO and GMP standards",
        language === "vi" ? "Kỹ năng lãnh đạo và quản lý đội nhóm" : "Leadership and team management skills"
      ],
    },
  ];

  const handleApplyForJob = (jobId: string, jobTitle: string) => {
    setSelectedJob(jobId);
    form.setValue("position", jobTitle);
    setIsApplicationModalOpen(true);
  };

  const applicationProcess = [
    {
      step: "1",
      title: language === "vi" ? "Ứng tuyển trực tuyến" : "Apply Online",
      description: language === "vi" ? "Nộp đơn ứng tuyển" : "Submit your application",
    },
    {
      step: "2",
      title: language === "vi" ? "Xem xét sơ bộ" : "Initial Review",
      description: language === "vi" ? "Sàng lọc hồ sơ" : "Resume screening",
    },
    {
      step: "3",
      title: language === "vi" ? "Phỏng vấn" : "Interview",
      description: language === "vi" ? "Phù hợp kỹ thuật & văn hóa" : "Technical & cultural fit",
    },
    {
      step: "4", 
      title: language === "vi" ? "Chào mừng" : "Welcome Aboard",
      description: language === "vi" ? "Định hướng & đào tạo" : "Onboarding & training",
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="hero-gradient text-primary-foreground section-padding">
        <div className="max-w-7xl mx-auto container-padding text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            {language === "vi" ? "Cơ hội nghề nghiệp" : "Career Opportunities"}
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed animate-slide-up">
            {language === "vi"
              ? "Gia nhập đội ngũ chuyên gia hóa chất hàng đầu và phát triển sự nghiệp cùng TPC Chemicals"
              : "Join our leading chemical expert team and build your career with TPC Chemicals"
            }
          </p>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              {language === "vi" ? "Tại sao làm việc với chúng tôi?" : "Why Work With Us?"}
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <div className="grid md:grid-cols-2 gap-6">
                {benefits.map((benefit, index) => (
                  <Card key={index} className="border-border hover:border-primary transition-colors" data-testid={`benefit-${index}`}>
                    <CardContent className="p-6 text-center">
                      <div className={`w-16 h-16 ${benefit.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                        <div className={benefit.color}>
                          {benefit.icon}
                        </div>
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">
                        {benefit.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {benefit.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&h=600&fit=crop"
                alt="Modern office environment"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section className="section-padding bg-secondary">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              {language === "vi" ? "Vị trí đang tuyển dụng" : "Current Openings"}
            </h2>
          </div>

          <div className="space-y-6">
            {jobOpenings.map((job, index) => (
              <Card key={job.id} className="border-border hover:border-primary transition-colors" data-testid={`job-${job.id}`}>
                <CardContent className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-4 mb-4">
                        <h3 className="text-2xl font-semibold text-foreground">
                          {job.title}
                        </h3>
                        <Badge variant="secondary" className="text-primary">
                          {job.type}
                        </Badge>
                        <div className="flex items-center space-x-2 text-muted-foreground">
                          <Building className="h-4 w-4" />
                          <span className="text-sm">{job.department}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span className="text-sm">{job.location}</span>
                        </div>
                      </div>
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {job.description}
                      </p>
                      <div className="mb-4">
                        <h4 className="font-medium text-foreground mb-2">
                          {language === "vi" ? "Yêu cầu:" : "Requirements:"}
                        </h4>
                        <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                          {job.requirements.map((req, idx) => (
                            <li key={idx}>{req}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="lg:ml-6">
                      <Button
                        size="lg"
                        onClick={() => handleApplyForJob(job.id, job.title)}
                        data-testid={`apply-${job.id}`}
                      >
                        {language === "vi" ? "Ứng tuyển" : "Apply Now"}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="section-padding bg-background">
        <div className="max-w-7xl mx-auto container-padding">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-12">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-6">
                  {language === "vi" ? "Quy trình ứng tuyển" : "Application Process"}
                </h2>
                <p className="text-xl text-primary-foreground/90">
                  {language === "vi" ? "Các bước đơn giản để tham gia đội ngũ" : "Simple steps to join our team"}
                </p>
              </div>

              <div className="grid md:grid-cols-4 gap-8">
                {applicationProcess.map((step, index) => (
                  <div key={index} className="text-center" data-testid={`process-${index}`}>
                    <div className="w-16 h-16 bg-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-primary text-xl font-bold">
                      {step.step}
                    </div>
                    <h4 className="text-lg font-semibold mb-2">
                      {step.title}
                    </h4>
                    <p className="text-primary-foreground/80 text-sm">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Job Application Modal */}
      <Dialog open={isApplicationModalOpen} onOpenChange={setIsApplicationModalOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {language === "vi" ? "Ứng tuyển vị trí" : "Apply for Position"}
            </DialogTitle>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="bg-secondary p-4 rounded-lg mb-6">
                <h3 className="font-semibold text-foreground">
                  {form.watch("position")}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        {language === "vi" ? "Tên" : "First Name"} *
                      </FormLabel>
                      <FormControl>
                        <Input {...field} data-testid="application-first-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        {language === "vi" ? "Họ" : "Last Name"} *
                      </FormLabel>
                      <FormControl>
                        <Input {...field} data-testid="application-last-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email *</FormLabel>
                      <FormControl>
                        <Input type="email" {...field} data-testid="application-email" />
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
                      <FormLabel>
                        {language === "vi" ? "Điện thoại" : "Phone"} *
                      </FormLabel>
                      <FormControl>
                        <Input type="tel" {...field} data-testid="application-phone" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="experience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {language === "vi" ? "Kinh nghiệm làm việc" : "Work Experience"}
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        rows={3}
                        placeholder={language === "vi" 
                          ? "Mô tả kinh nghiệm làm việc của bạn..."
                          : "Describe your work experience..."
                        }
                        data-testid="application-experience"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="education"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {language === "vi" ? "Học vấn" : "Education"}
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        rows={2}
                        placeholder={language === "vi" 
                          ? "Mô tả trình độ học vấn của bạn..."
                          : "Describe your educational background..."
                        }
                        data-testid="application-education"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="coverLetter"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {language === "vi" ? "Thư xin việc" : "Cover Letter"}
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        rows={4}
                        placeholder={language === "vi"
                          ? "Tại sao bạn muốn làm việc tại TPC Chemicals?..."
                          : "Why do you want to work at TPC Chemicals?..."
                        }
                        data-testid="application-cover-letter"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex justify-end space-x-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsApplicationModalOpen(false)}
                  data-testid="application-cancel"
                >
                  {language === "vi" ? "Hủy" : "Cancel"}
                </Button>
                <Button 
                  type="submit" 
                  disabled={createJobApplication.isPending}
                  data-testid="application-submit"
                >
                  {createJobApplication.isPending ? (
                    language === "vi" ? "Đang gửi..." : "Sending..."
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      {language === "vi" ? "Gửi đơn ứng tuyển" : "Submit Application"}
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
