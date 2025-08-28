import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { insertQuoteRequestSchema } from "@shared/schema";
import type { Product } from "@shared/schema";
import { Send } from "lucide-react";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProduct?: Product | null;
}

const formSchema = insertQuoteRequestSchema.extend({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  company: z.string().min(1, "Company is required"),
});

type FormData = z.infer<typeof formSchema>;

export default function QuoteModal({ isOpen, onClose, selectedProduct }: QuoteModalProps) {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      phone: "",
      productCategory: selectedProduct?.category || "",
      productName: selectedProduct ? (language === "vi" ? selectedProduct.nameVi : selectedProduct.name) : "",
      quantity: "",
      deliveryTime: "",
      specialRequirements: "",
    },
  });

  const createQuoteRequest = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await apiRequest("POST", "/api/quote-requests", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: language === "vi" ? "Thành công!" : "Success!",
        description: language === "vi" 
          ? "Yêu cầu báo giá đã được gửi. Chúng tôi sẽ liên hệ với bạn sớm nhất."
          : "Quote request sent successfully. We will contact you soon.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/quote-requests"] });
      form.reset();
      onClose();
    },
    onError: (error) => {
      toast({
        title: language === "vi" ? "Lỗi!" : "Error!",
        description: language === "vi" 
          ? "Có lỗi xảy ra khi gửi yêu cầu. Vui lòng thử lại."
          : "An error occurred while sending the request. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    createQuoteRequest.mutate(data);
  };

  const productCategories = [
    { value: "industrial", label: language === "vi" ? "Hóa chất công nghiệp" : "Industrial Chemicals" },
    { value: "food", label: language === "vi" ? "Phụ gia thực phẩm" : "Food Additives" },
    { value: "pharmaceutical", label: language === "vi" ? "Dược phẩm" : "Pharmaceuticals" },
    { value: "cosmetics", label: language === "vi" ? "Mỹ phẩm" : "Cosmetics" },
    { value: "agricultural", label: language === "vi" ? "Nông nghiệp" : "Agricultural" },
    { value: "specialty", label: language === "vi" ? "Hóa chất đặc biệt" : "Specialty Chemicals" },
  ];

  const deliveryOptions = [
    { value: "asap", label: language === "vi" ? "Càng sớm càng tốt" : "As soon as possible" },
    { value: "1week", label: language === "vi" ? "Trong 1 tuần" : "Within 1 week" },
    { value: "2weeks", label: language === "vi" ? "Trong 2 tuần" : "Within 2 weeks" },
    { value: "1month", label: language === "vi" ? "Trong 1 tháng" : "Within 1 month" },
    { value: "flexible", label: language === "vi" ? "Linh hoạt" : "Flexible" },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            {language === "vi" ? "Yêu cầu báo giá" : "Request Quote"}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                      <Input {...field} data-testid="quote-first-name" />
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
                      <Input {...field} data-testid="quote-last-name" />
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
                      <Input type="email" {...field} data-testid="quote-email" />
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
                      {language === "vi" ? "Điện thoại" : "Phone"}
                    </FormLabel>
                    <FormControl>
                      <Input type="tel" {...field} data-testid="quote-phone" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {language === "vi" ? "Công ty" : "Company"} *
                  </FormLabel>
                  <FormControl>
                    <Input {...field} data-testid="quote-company" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="productCategory"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {language === "vi" ? "Danh mục sản phẩm" : "Product Category"} *
                  </FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="quote-category">
                        <SelectValue placeholder={language === "vi" ? "Chọn danh mục" : "Select category"} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {productCategories.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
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
              name="productName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {language === "vi" ? "Tên sản phẩm cụ thể" : "Specific Product Name"}
                  </FormLabel>
                  <FormControl>
                    <Input 
                      {...field} 
                      placeholder={language === "vi" ? "VD: Sodium Chloride, Citric Acid..." : "e.g. Sodium Chloride, Citric Acid..."}
                      data-testid="quote-product-name"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {language === "vi" ? "Số lượng yêu cầu" : "Required Quantity"}
                    </FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        placeholder={language === "vi" ? "VD: 1000 kg, 5 tấn..." : "e.g. 1000 kg, 5 tons..."}
                        data-testid="quote-quantity"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="deliveryTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {language === "vi" ? "Thời gian giao hàng" : "Delivery Time"}
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="quote-delivery-time">
                          <SelectValue placeholder={language === "vi" ? "Chọn thời gian" : "Select delivery time"} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {deliveryOptions.map((option) => (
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
            </div>

            <FormField
              control={form.control}
              name="specialRequirements"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {language === "vi" ? "Yêu cầu đặc biệt" : "Special Requirements"}
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      rows={4}
                      placeholder={language === "vi" 
                        ? "Mô tả các yêu cầu về chất lượng, bao bì, vận chuyển..."
                        : "Describe quality, packaging, shipping requirements..."
                      }
                      data-testid="quote-requirements"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end space-x-4">
              <Button type="button" variant="outline" onClick={onClose} data-testid="quote-cancel">
                {language === "vi" ? "Hủy" : "Cancel"}
              </Button>
              <Button 
                type="submit" 
                disabled={createQuoteRequest.isPending}
                data-testid="quote-submit"
              >
                {createQuoteRequest.isPending ? (
                  language === "vi" ? "Đang gửi..." : "Sending..."
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    {language === "vi" ? "Gửi yêu cầu" : "Send Request"}
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
