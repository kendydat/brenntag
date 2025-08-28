import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/hooks/use-language";
import QuoteModal from "@/components/modals/quote-modal";
import ProductDetailModal from "@/components/modals/product-detail-modal";
import { Quote, Eye } from "lucide-react";
import type { Product } from "@shared/schema";

interface ProductGridProps {
  filter: string;
}

export default function ProductGrid({ filter }: ProductGridProps) {
  const { t, language } = useLanguage();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["/api/products", filter],
    enabled: true,
  });

  const filteredProducts = products.filter((product: Product) => {
    if (filter === "all") return true;
    return product.name.toUpperCase().startsWith(filter);
  });

  const categories = [
    {
      id: "industrial",
      name: language === "vi" ? "Hóa chất công nghiệp" : "Industrial Chemicals",
      description: language === "vi" 
        ? "Axit, bazơ, dung môi và các hợp chất công nghiệp chuyên dụng"
        : "Acids, bases, solvents and specialized industrial compounds",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400",
      productCount: "150+",
    },
    {
      id: "food",
      name: language === "vi" ? "Phụ gia thực phẩm" : "Food Additives",
      description: language === "vi"
        ? "Chất bảo quản, chất tạo màu, chất tạo ngọt và enzyme thực phẩm"
        : "Preservatives, colorants, sweeteners and food enzymes",
      image: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=400",
      productCount: "80+",
    },
    {
      id: "pharmaceutical",
      name: language === "vi" ? "Dược phẩm" : "Pharmaceuticals",
      description: language === "vi"
        ? "API, tá dược và nguyên liệu dược phẩm chất lượng cao"
        : "APIs, excipients and high-quality pharmaceutical raw materials",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400",
      productCount: "120+",
    },
    {
      id: "cosmetics",
      name: language === "vi" ? "Mỹ phẩm" : "Cosmetics",
      description: language === "vi"
        ? "Nguyên liệu mỹ phẩm, chất hoạt động và phụ gia chuyên dụng"
        : "Cosmetic ingredients, active substances and specialized additives",
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400",
      productCount: "90+",
    },
    {
      id: "agricultural",
      name: language === "vi" ? "Nông nghiệp" : "Agricultural",
      description: language === "vi"
        ? "Thuốc bảo vệ thực vật, phân bón và chất kích thích sinh trưởng"
        : "Plant protection chemicals, fertilizers and growth stimulants",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400",
      productCount: "70+",
    },
    {
      id: "specialty",
      name: language === "vi" ? "Hóa chất đặc biệt" : "Specialty Chemicals",
      description: language === "vi"
        ? "Hợp chất chuyên dụng, chất xúc tác và hóa chất hiệu suất cao"
        : "Specialized compounds, catalysts and high-performance chemicals",
      image: "https://images.unsplash.com/photo-1532187643603-ba119ca4109e?w=400",
      productCount: "60+",
    },
  ];

  const handleRequestQuote = (product?: Product) => {
    if (product) {
      setSelectedProduct(product);
    }
    setIsQuoteModalOpen(true);
  };

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsDetailModalOpen(true);
  };

  if (isLoading) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-card border border-border rounded-lg overflow-hidden">
            <Skeleton className="h-48 w-full" />
            <div className="p-6">
              <Skeleton className="h-6 w-3/4 mb-3" />
              <Skeleton className="h-4 w-full mb-4" />
              <div className="flex justify-between items-center">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-10 w-24" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category) => (
          <div
            key={category.id}
            className="product-card bg-card border border-border rounded-lg overflow-hidden shadow-lg cursor-pointer"
            onClick={() => handleViewDetails(filteredProducts[0])}
            data-testid={`product-category-${category.id}`}
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {category.name}
              </h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {category.description}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">
                  {category.productCount} {language === "vi" ? "sản phẩm" : "products"}
                </span>
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleViewDetails(filteredProducts[0]);
                    }}
                    data-testid={`view-details-${category.id}`}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    {language === "vi" ? "Xem" : "View"}
                  </Button>
                  <Button
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRequestQuote();
                    }}
                    data-testid={`request-quote-${category.id}`}
                  >
                    <Quote className="h-4 w-4 mr-1" />
                    {language === "vi" ? "Báo giá" : "Quote"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        selectedProduct={selectedProduct}
      />

      <ProductDetailModal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        product={selectedProduct}
      />
    </>
  );
}
