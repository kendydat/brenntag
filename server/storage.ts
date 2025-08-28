import { type User, type InsertUser, type QuoteRequest, type InsertQuoteRequest, type ContactMessage, type InsertContactMessage, type JobApplication, type InsertJobApplication, type Product, type InsertProduct } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Quote request methods
  createQuoteRequest(quoteRequest: InsertQuoteRequest): Promise<QuoteRequest>;
  getQuoteRequests(): Promise<QuoteRequest[]>;
  
  // Contact message methods
  createContactMessage(contactMessage: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
  
  // Job application methods
  createJobApplication(jobApplication: InsertJobApplication): Promise<JobApplication>;
  getJobApplications(): Promise<JobApplication[]>;
  
  // Product methods
  createProduct(product: InsertProduct): Promise<Product>;
  getProducts(): Promise<Product[]>;
  getProductsByCategory(category: string): Promise<Product[]>;
  getProductsByFirstLetter(letter: string): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private quoteRequests: Map<string, QuoteRequest>;
  private contactMessages: Map<string, ContactMessage>;
  private jobApplications: Map<string, JobApplication>;
  private products: Map<string, Product>;

  constructor() {
    this.users = new Map();
    this.quoteRequests = new Map();
    this.contactMessages = new Map();
    this.jobApplications = new Map();
    this.products = new Map();
    
    // Initialize with sample products
    this.initializeProducts();
  }

  private initializeProducts() {
    const sampleProducts: InsertProduct[] = [
      {
        name: "Acetic Acid",
        nameVi: "Axit Axetic",
        category: "industrial",
        description: "High-purity acetic acid for industrial applications",
        descriptionVi: "Axit axetic tinh khiết cao cho ứng dụng công nghiệp",
        specifications: "Purity: ≥99.8%, Appearance: Clear colorless liquid",
        specificationsVi: "Độ tinh khiết: ≥99.8%, Ngoại quan: Chất lỏng trong suốt không màu",
        applications: "Chemical synthesis, Food preservation, Textile industry",
        applicationsVi: "Tổng hợp hóa học, Bảo quản thực phẩm, Công nghiệp dệt may",
        features: "High purity, Stable quality, Competitive price",
        featuresVi: "Độ tinh khiết cao, Chất lượng ổn định, Giá cạnh tranh",
        casNumber: "64-19-7",
        molecularFormula: "C₂H₄O₂",
        molecularWeight: "60.05 g/mol",
        purity: "≥99.8%",
        origin: "Germany",
        packaging: "1000L IBC, 200L drum",
        imageUrl: "https://images.unsplash.com/photo-1532187643603-ba119ca4109e?w=400",
        isActive: true,
      },
      {
        name: "Citric Acid",
        nameVi: "Axit Citric",
        category: "food",
        description: "Food grade citric acid for beverage and food industry",
        descriptionVi: "Axit citric cấp thực phẩm cho ngành đồ uống và thực phẩm",
        specifications: "Purity: ≥99.5%, Mesh: 8-40, pH: 1.8-2.1",
        specificationsVi: "Độ tinh khiết: ≥99.5%, Mesh: 8-40, pH: 1.8-2.1",
        applications: "Beverages, Food preservation, Pharmaceutical",
        applicationsVi: "Đồ uống, Bảo quản thực phẩm, Dược phẩm",
        features: "Food grade, Natural preservative, Excellent solubility",
        featuresVi: "Cấp thực phẩm, Chất bảo quản tự nhiên, Độ tan tuyệt vời",
        casNumber: "77-92-9",
        molecularFormula: "C₆H₈O₇",
        molecularWeight: "192.12 g/mol",
        purity: "≥99.5%",
        origin: "China",
        packaging: "25kg bag, 500kg big bag",
        imageUrl: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=400",
        isActive: true,
      },
      {
        name: "Sodium Chloride",
        nameVi: "Natri Clorua",
        category: "industrial",
        description: "Industrial grade sodium chloride for chemical processing",
        descriptionVi: "Natri clorua cấp công nghiệp cho xử lý hóa học",
        specifications: "Purity: ≥99%, NaCl content: ≥99%, Moisture: ≤0.1%",
        specificationsVi: "Độ tinh khiết: ≥99%, Hàm lượng NaCl: ≥99%, Độ ẩm: ≤0.1%",
        applications: "Chemical processing, Water treatment, De-icing",
        applicationsVi: "Xử lý hóa học, Xử lý nước, Chống đóng băng",
        features: "High purity, Low moisture, Consistent quality",
        featuresVi: "Độ tinh khiết cao, Độ ẩm thấp, Chất lượng nhất quán",
        casNumber: "7647-14-5",
        molecularFormula: "NaCl",
        molecularWeight: "58.44 g/mol",
        purity: "≥99%",
        origin: "Vietnam",
        packaging: "50kg bag, 1000kg big bag",
        imageUrl: "https://images.unsplash.com/photo-1532187643603-ba119ca4109e?w=400",
        isActive: true,
      },
    ];

    sampleProducts.forEach(product => {
      const id = randomUUID();
      const productWithId: Product = {
        ...product,
        id,
        createdAt: new Date(),
      };
      this.products.set(id, productWithId);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createQuoteRequest(quoteRequest: InsertQuoteRequest): Promise<QuoteRequest> {
    const id = randomUUID();
    const request: QuoteRequest = {
      ...quoteRequest,
      id,
      createdAt: new Date(),
    };
    this.quoteRequests.set(id, request);
    return request;
  }

  async getQuoteRequests(): Promise<QuoteRequest[]> {
    return Array.from(this.quoteRequests.values());
  }

  async createContactMessage(contactMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = {
      ...contactMessage,
      id,
      createdAt: new Date(),
    };
    this.contactMessages.set(id, message);
    return message;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values());
  }

  async createJobApplication(jobApplication: InsertJobApplication): Promise<JobApplication> {
    const id = randomUUID();
    const application: JobApplication = {
      ...jobApplication,
      id,
      createdAt: new Date(),
    };
    this.jobApplications.set(id, application);
    return application;
  }

  async getJobApplications(): Promise<JobApplication[]> {
    return Array.from(this.jobApplications.values());
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const newProduct: Product = {
      ...product,
      id,
      createdAt: new Date(),
    };
    this.products.set(id, newProduct);
    return newProduct;
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.isActive);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      p => p.isActive && p.category === category
    );
  }

  async getProductsByFirstLetter(letter: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      p => p.isActive && p.name.toUpperCase().startsWith(letter.toUpperCase())
    );
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const product = this.products.get(id);
    return product?.isActive ? product : undefined;
  }

  async updateProduct(id: string, productUpdate: Partial<InsertProduct>): Promise<Product | undefined> {
    const existing = this.products.get(id);
    if (!existing) return undefined;

    const updated: Product = {
      ...existing,
      ...productUpdate,
    };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    const existing = this.products.get(id);
    if (!existing) return false;

    const updated: Product = {
      ...existing,
      isActive: false,
    };
    this.products.set(id, updated);
    return true;
  }
}

export const storage = new MemStorage();
