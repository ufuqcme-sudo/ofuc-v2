import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Package, Order, Testimonial, AdminSettings } from '@/types';

interface AppContextType {
  packages: Package[];
  setPackages: React.Dispatch<React.SetStateAction<Package[]>>;
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  testimonials: Testimonial[];
  addTestimonial: (testimonial: Testimonial) => void;
  updateTestimonial: (testimonial: Testimonial) => void;
  deleteTestimonial: (id: string) => void;
  adminSettings: AdminSettings;
  setAdminSettings: React.Dispatch<React.SetStateAction<AdminSettings>>;
  isAdmin: boolean;
  login: (password: string) => boolean;
  logout: () => void;
}

const defaultPackages: Package[] = [
  {
    id: '1',
    name: 'الباقة الأساسية',
    description: 'مثالية للمبتدئين في المجال الصحي الراغبين في بناء أساس قوي',
    hours: 10,
    price: 500,
    features: [
      '10 ساعات تدريبية مكثفة',
      'شهادة إتمام معتمدة',
      'دعم فني عبر الواتساب',
      'مواد تعليمية PDF',
      'اختبار تقييمي شامل',
      'وصول لمدة 3 أشهر',
    ],
  },
  {
    id: '2',
    name: 'الباقة المتقدمة',
    description: 'للممارسين الصحيين المتوسطين الطامحين للتميز',
    hours: 25,
    price: 1100,
    features: [
      '25 ساعة تدريبية متقدمة',
      'شهادة معتمدة دولياً',
      'دعم مباشر 24/7',
      'ورش عمل تفاعلية أسبوعية',
      'مواد تعليمية شاملة',
      'جلسات إرشادية فردية',
      'وصول لمدة 6 أشهر',
      'مشاريع تطبيقية عملية',
    ],
  },
  {
    id: '3',
    name: 'الباقة الاحترافية',
    description: 'للمتخصصين والخبراء الساعين للقمة',
    hours: 50,
    price: 2000,
    features: [
      '50 ساعة تدريبية احترافية',
      'شهادة احترافية دولية معتمدة',
      'إرشاد شخصي 1:1 مع خبراء',
      'وصول مدى الحياة للمحتوى',
      'عضوية مجتمع الخريجين VIP',
      'أولوية في الدورات الجديدة',
      'شهادات تخصصية إضافية',
      'فرص تدريب وتوظيف',
      'حضور مؤتمرات وفعاليات حصرية',
    ],
  },
];

const defaultTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'د. سارة أحمد',
    role: 'طبيبة أسنان - مستشفى الملك فهد',
    content: 'تجربة رائعة ومميزة مع منصة أُفُق! المحتوى التدريبي عالي الجودة والمدربين محترفين جداً. استفدت كثيراً من الباقة الاحترافية وحصلت على شهادة عززت مسيرتي المهنية بشكل كبير.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=300&fit=crop',
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'أ. محمد خالد',
    role: 'ممرض أول - مركز الأمير سلطان',
    content: 'استفدت كثيراً من الباقة المتقدمة. المرونة في المواعيد ساعدتني على التعلم بجانب عملي. الدعم الفني كان ممتازاً والمحتوى شامل ومحدث.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=300&fit=crop',
    createdAt: '2024-01-20T14:30:00Z',
  },
  {
    id: '3',
    name: 'د. فاطمة العلي',
    role: 'صيدلانية إكلينيكية',
    content: 'الشهادة المعتمدة أضافت قيمة كبيرة لسيرتي الذاتية وساعدتني في الحصول على ترقية. المنهج منظم والتطبيقات العملية مفيدة جداً.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=300&fit=crop',
    createdAt: '2024-02-01T09:15:00Z',
  },
  {
    id: '4',
    name: 'د. عبدالله السعيد',
    role: 'طبيب باطنة - مدينة الملك عبدالعزيز الطبية',
    content: 'المنصة ممتازة والمحتوى متميز ومحدث. أفضل استثمار في تطويري المهني. ورش العمل التفاعلية كانت مفيدة جداً.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=300&fit=crop',
    createdAt: '2024-02-10T11:45:00Z',
  },
  {
    id: '5',
    name: 'أ. نورة المالكي',
    role: 'أخصائية تغذية علاجية',
    content: 'تجربة فريدة! الدعم الفني سريع والمدربين على أعلى مستوى من الاحترافية. أنصح بها لكل ممارس صحي يسعى للتطوير.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&h=300&fit=crop',
    createdAt: '2024-02-15T16:20:00Z',
  },
  {
    id: '6',
    name: 'د. خالد الراشد',
    role: 'أخصائي علاج طبيعي',
    content: 'منصة أُفُق غيرت نظرتي للتعلم الإلكتروني. المحتوى عملي ومفيد والشهادات معترف بها. تجربة أنصح بها بشدة.',
    rating: 4,
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=300&fit=crop',
    createdAt: '2024-02-20T13:00:00Z',
  },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [packages, setPackages] = useState<Package[]>(() => {
    const saved = localStorage.getItem('ufuq_packages');
    return saved ? JSON.parse(saved) : defaultPackages;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('ufuq_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const saved = localStorage.getItem('ufuq_testimonials');
    return saved ? JSON.parse(saved) : defaultTestimonials;
  });

  const [adminSettings, setAdminSettings] = useState<AdminSettings>(() => {
    const saved = localStorage.getItem('ufuq_admin_settings');
    return saved ? JSON.parse(saved) : { hourlyRate: 50, whatsappNumber: '966501234567' };
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('ufuq_admin_logged') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('ufuq_packages', JSON.stringify(packages));
  }, [packages]);

  useEffect(() => {
    localStorage.setItem('ufuq_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('ufuq_testimonials', JSON.stringify(testimonials));
  }, [testimonials]);

  useEffect(() => {
    localStorage.setItem('ufuq_admin_settings', JSON.stringify(adminSettings));
  }, [adminSettings]);

  const addOrder = (order: Order) => {
    setOrders((prev) => [...prev, order]);
  };

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === id ? { ...order, status } : order))
    );
  };

  const addTestimonial = (testimonial: Testimonial) => {
    setTestimonials((prev) => [...prev, testimonial]);
  };

  const updateTestimonial = (testimonial: Testimonial) => {
    setTestimonials((prev) =>
      prev.map((t) => (t.id === testimonial.id ? testimonial : t))
    );
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
  };

  const login = (password: string): boolean => {
    if (password === 'admin123') {
      setIsAdmin(true);
      localStorage.setItem('ufuq_admin_logged', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    localStorage.removeItem('ufuq_admin_logged');
  };

  return (
    <AppContext.Provider
      value={{
        packages,
        setPackages,
        orders,
        addOrder,
        updateOrderStatus,
        testimonials,
        addTestimonial,
        updateTestimonial,
        deleteTestimonial,
        adminSettings,
        setAdminSettings,
        isAdmin,
        login,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
