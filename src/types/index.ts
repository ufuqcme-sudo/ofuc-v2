export interface Package {
  id: string;
  name: string;
  description: string;
  hours: number;
  price: number;
  features: string[];
  isCustom?: boolean;
}

export interface Order {
  id: string;
  packageId: string;
  packageName: string;
  customerName: string;
  email: string;
  phone: string;
  healthAuthorityNumber: string;
  specialization: string;
  hours: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar?: string;
  image?: string; // صورة توثيقية للشهادة
  createdAt: string;
}

export interface AdminSettings {
  hourlyRate: number;
  whatsappNumber: string;
}
