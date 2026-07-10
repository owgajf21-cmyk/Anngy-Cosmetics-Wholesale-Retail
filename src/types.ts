export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  image: string;
  gallery: string[];
  videoUrl?: string;
  rating: number;
  reviewsCount: number;
  description: string;
  ingredients: string;
  benefits: string[];
  howToUse: string;
  price: number; // Retail Price
  wholesalePrice: number; // Wholesale Price
  retailPrice: number; // Same as price
  discount: number; // Discount percentage (e.g. 10 for 10% off)
  stock: number;
  availability: "In Stock" | "Low Stock" | "Out of Stock";
  tags: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  readTime: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  isWholesalePriceApplied: boolean;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  isVerified: boolean;
  avatar?: string;
  type: "retail" | "business";
}

export interface WholesaleQuoteRequest {
  id: string;
  businessName: string;
  contactPerson: string;
  phone: string;
  email: string;
  location: string;
  businessType: string;
  productsInterested: string[];
  expectedVolume: string;
  message?: string;
  status: "Pending" | "Reviewed" | "Contacted";
  date: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  companyName?: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
  loyaltyPoints: number;
  tier: "Bronze" | "Silver" | "Gold" | "Platinum";
}

export interface Order {
  id: string;
  date: string;
  items: {
    productId: string;
    productName: string;
    image: string;
    quantity: number;
    pricePaid: number;
  }[];
  totalAmount: number;
  status: "Processing" | "Shipped" | "Delivered" | "Cancelled";
  paymentMethod: string;
  trackingNumber?: string;
}
