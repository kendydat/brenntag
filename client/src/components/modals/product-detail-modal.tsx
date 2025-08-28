import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/hooks/use-language";
import { Quote, Package, FileText, Globe } from "lucide-react";
import type { Product } from "@shared/schema";

interface ProductDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  onRequestQuote?: (product: Product) => void;
}

export default function ProductDetailModal({ 
  isOpen, 
  onClose, 
  product,
  onRequestQuote 
}: ProductDetailModalProps) {
  const { t, language } = useLanguage();

  if (!product) return null;

  const productName = language === "vi" ? product.nameVi : product.name;
  const description = language === "vi" ? product.descriptionVi : product.description;
  const specifications = language === "vi" ? product.specificationsVi : product.specifications;
  const applications = language === "vi" ? product.applicationsVi : product.applications;
  const features = language === "vi" ? product.featuresVi : product.features;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            {productName}
          </DialogTitle>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Product Image and Basic Info */}
          <div>
            <div className="w-full h-64 bg-muted rounded-lg mb-6 flex items-center justify-center overflow-hidden">
              {product.imageUrl ? (
                <img 
                  src={product.imageUrl} 
                  alt={productName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Package className="h-16 w-16 text-muted-foreground" />
              )}
            </div>
            
            <div className="space-y-4">
              <div className="bg-secondary p-4 rounded-lg">
                <h4 className="font-semibold text-foreground mb-3">
                  {language === "vi" ? "Thông tin cơ bản" : "Basic Information"}
                </h4>
                <div className="space-y-2 text-sm">
                  {product.casNumber && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">CAS Number:</span>
                      <span className="font-medium">{product.casNumber}</span>
                    </div>
                  )}
                  {product.molecularFormula && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {language === "vi" ? "Công thức phân tử:" : "Molecular Formula:"}
                      </span>
                      <span className="font-medium">{product.molecularFormula}</span>
                    </div>
                  )}
                  {product.molecularWeight && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {language === "vi" ? "Khối lượng phân tử:" : "Molecular Weight:"}
                      </span>
                      <span className="font-medium">{product.molecularWeight}</span>
                    </div>
                  )}
                  {product.purity && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {language === "vi" ? "Độ tinh khiết:" : "Purity:"}
                      </span>
                      <span className="font-medium">{product.purity}</span>
                    </div>
                  )}
                  {product.origin && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        {language === "vi" ? "Xuất xứ:" : "Origin:"}
                      </span>
                      <span className="font-medium">{product.origin}</span>
                    </div>
                  )}
                </div>
              </div>

              {features && (
                <div className="bg-secondary p-4 rounded-lg">
                  <h4 className="font-semibold text-foreground mb-3">
                    {language === "vi" ? "Tính năng chính" : "Key Features"}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {features.split(',').map((feature, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {feature.trim()}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-3">
                <FileText className="h-5 w-5 inline mr-2" />
                {language === "vi" ? "Mô tả sản phẩm" : "Product Description"}
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                {description}
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-foreground mb-3">
                {language === "vi" ? "Thông số kỹ thuật" : "Specifications"}
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                {specifications}
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-foreground mb-3">
                <Globe className="h-5 w-5 inline mr-2" />
                {language === "vi" ? "Ứng dụng" : "Applications"}
              </h4>
              <div className="space-y-2">
                {applications.split(',').map((app, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{app.trim()}</span>
                  </div>
                ))}
              </div>
            </div>

            {product.packaging && (
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-3">
                  <Package className="h-5 w-5 inline mr-2" />
                  {language === "vi" ? "Đóng gói" : "Packaging"}
                </h4>
                <p className="text-muted-foreground">{product.packaging}</p>
              </div>
            )}

            <div className="flex space-x-4 pt-4">
              <Button 
                className="flex-1"
                onClick={() => onRequestQuote?.(product)}
                data-testid="product-detail-quote"
              >
                <Quote className="h-4 w-4 mr-2" />
                {language === "vi" ? "Yêu cầu báo giá" : "Request Quote"}
              </Button>
              <Button 
                variant="outline" 
                className="flex-1"
                data-testid="product-detail-contact"
              >
                {language === "vi" ? "Tư vấn kỹ thuật" : "Technical Consultation"}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
