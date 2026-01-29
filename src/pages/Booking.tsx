import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { Package, Order } from '@/types';
import { 
  Check, 
  Clock, 
  MessageCircle, 
  ChevronRight,
  Minus,
  Plus,
  User,
  Mail,
  Phone,
  Briefcase,
  Sparkles,
  Star,
  Shield,
  Award,
  ArrowLeft,
  CheckCircle,
  Zap
} from 'lucide-react';

export function Booking() {
  const { packages, adminSettings, addOrder } = useApp();
  const [activeTab, setActiveTab] = useState<'packages' | 'custom'>('packages');
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [customHours, setCustomHours] = useState(10);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    healthAuthorityNumber: '',
    specialization: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const customPrice = customHours * adminSettings.hourlyRate;

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'الاسم مطلوب';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'البريد الإلكتروني مطلوب';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'البريد الإلكتروني غير صحيح';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'رقم الجوال مطلوب';
    } else if (!/^\d{10,15}$/.test(formData.phone.replace(/[\s\-+]/g, ''))) {
      newErrors.phone = 'رقم الجوال غير صحيح (يجب أن يكون من 10 إلى 15 رقم)';
    }
    if (!formData.healthAuthorityNumber.trim()) {
      newErrors.healthAuthorityNumber = 'رقم الهيئة مطلوب';
    }
    if (!formData.specialization) {
      newErrors.specialization = 'التخصص مطلوب';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePackageSelect = (pkg: Package) => {
    setSelectedPackage(pkg);
    setStep(2);
  };

  const handleCustomSelect = () => {
    setSelectedPackage({
      id: 'custom',
      name: 'باقة مخصصة',
      description: `${customHours} ساعة تدريبية`,
      hours: customHours,
      price: customPrice,
      features: [
        `${customHours} ساعة تدريبية`,
        'شهادة إتمام معتمدة',
        'دعم فني عبر الواتساب',
        'مواد تعليمية PDF',
        'اختبار تقييمي',
      ],
      isCustom: true,
    });
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm() || !selectedPackage) return;

    const order: Order = {
      id: Date.now().toString(),
      packageId: selectedPackage.id,
      packageName: selectedPackage.name,
      customerName: formData.name,
      email: formData.email,
      phone: formData.phone,
      healthAuthorityNumber: formData.healthAuthorityNumber,
      specialization: formData.specialization,
      hours: selectedPackage.hours,
      totalPrice: selectedPackage.price,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    addOrder(order);

    const message = `🌟 *طلب حجز جديد - منصة أُفُق*

📦 *الباقة:* ${selectedPackage.name}
⏰ *عدد الساعات:* ${selectedPackage.hours} ساعة
💰 *السعر الإجمالي:* ${selectedPackage.price} ريال

👤 *الاسم:* ${formData.name}
📧 *البريد:* ${formData.email}
📱 *الجوال:* ${formData.phone}
🏛️ *رقم الهيئة:* ${formData.healthAuthorityNumber}
🏥 *التخصص:* ${formData.specialization}

📅 *تاريخ الطلب:* ${new Date().toLocaleDateString('ar-SA')}
🔢 *رقم الطلب:* #${order.id}`;

    const whatsappUrl = `https://wa.me/${adminSettings.whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    setIsSubmitted(true);
    window.open(whatsappUrl, '_blank');
  };

  const resetBooking = () => {
    setSelectedPackage(null);
    setStep(1);
    setFormData({ name: '', email: '', phone: '', healthAuthorityNumber: '', specialization: '' });
    setIsSubmitted(false);
    setErrors({});
  };

  // Success Page
  if (isSubmitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-xl p-8 md:p-12 max-w-lg w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="w-24 h-24 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-teal-200"
          >
            <Check className="text-white" size={48} />
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-bold text-gray-900 mb-4"
          >
            تم إرسال طلبك بنجاح! 🎉
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-gray-600 mb-8 leading-relaxed"
          >
            شكراً لك! تم تسجيل طلبك وإرساله عبر الواتساب. 
            سيتواصل معك فريقنا خلال 24 ساعة لتأكيد الحجز وبدء رحلتك التدريبية.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-l from-teal-50 to-emerald-50 rounded-2xl p-6 mb-8"
          >
            <h3 className="font-semibold text-gray-900 mb-4">ملخص طلبك</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">الباقة:</span>
                <span className="font-medium">{selectedPackage?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">عدد الساعات:</span>
                <span className="font-medium">{selectedPackage?.hours} ساعة</span>
              </div>
              <div className="flex justify-between text-lg pt-2 border-t mt-2">
                <span className="font-semibold">الإجمالي:</span>
                <span className="font-bold text-teal-600">{selectedPackage?.price} ريال</span>
              </div>
            </div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={resetBooking}
            className="w-full py-4 bg-gradient-to-l from-teal-500 to-emerald-500 text-white rounded-xl font-semibold shadow-lg shadow-teal-200 hover:from-teal-600 hover:to-emerald-600 transition-all"
          >
            حجز جديد
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 text-teal-600 rounded-full text-sm font-medium mb-4">
            <Sparkles size={16} />
            ابدأ رحلتك التدريبية
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            احجز باقتك التدريبية
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            اختر من باقاتنا الجاهزة أو أنشئ باقتك المخصصة حسب احتياجاتك وميزانيتك
          </p>
        </motion.div>

        {/* Progress Steps */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center justify-center gap-4 mb-12"
        >
          {[
            { num: 1, label: 'اختر الباقة' },
            { num: 2, label: 'بياناتك' },
          ].map((s, i) => (
            <div key={s.num} className="flex items-center gap-3">
              <motion.div
                animate={{ 
                  scale: step >= s.num ? 1 : 0.9,
                  backgroundColor: step >= s.num ? '#0d9488' : '#e5e7eb'
                }}
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-colors ${
                  step >= s.num ? 'text-white' : 'text-gray-500'
                }`}
              >
                {step > s.num ? <Check size={20} /> : s.num}
              </motion.div>
              <span className={`text-sm font-medium hidden sm:block ${step >= s.num ? 'text-teal-600' : 'text-gray-400'}`}>
                {s.label}
              </span>
              {i < 1 && (
                <div className={`w-16 h-1 rounded-full mx-2 transition-colors ${
                  step > 1 ? 'bg-teal-500' : 'bg-gray-200'
                }`} />
              )}
            </div>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              {/* Tabs */}
              <div className="flex justify-center gap-3 mb-10">
                {[
                  { id: 'packages' as const, label: 'الباقات الجاهزة', icon: Award },
                  { id: 'custom' as const, label: 'باقة مخصصة', icon: Zap },
                ].map((tab) => (
                  <motion.button
                    key={tab.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-l from-teal-500 to-emerald-500 text-white shadow-lg shadow-teal-200'
                        : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                    }`}
                  >
                    <tab.icon size={18} />
                    {tab.label}
                  </motion.button>
                ))}
              </div>

              {activeTab === 'packages' ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {packages.map((pkg, index) => (
                    <motion.div
                      key={pkg.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -8 }}
                      className={`relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 ${
                        index === 1 ? 'ring-2 ring-teal-500 md:scale-105 z-10' : 'border border-gray-100'
                      }`}
                    >
                      {index === 1 && (
                        <div className="bg-gradient-to-l from-teal-500 to-emerald-500 text-white text-center py-2.5 text-sm font-medium flex items-center justify-center gap-2">
                          <Star size={16} className="fill-current" />
                          الأكثر طلباً
                        </div>
                      )}
                      <div className="p-8">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                        <p className="text-gray-500 text-sm mb-6">{pkg.description}</p>
                        
                        <div className="flex items-baseline gap-2 mb-6">
                          <span className="text-5xl font-black text-teal-600">{pkg.price}</span>
                          <span className="text-gray-400 text-lg">ريال</span>
                        </div>

                        <div className="flex items-center gap-3 text-gray-600 mb-6 bg-gradient-to-l from-teal-50 to-emerald-50 rounded-xl p-4">
                          <Clock size={22} className="text-teal-500" />
                          <div>
                            <span className="font-bold text-lg">{pkg.hours}</span>
                            <span className="text-gray-500 mr-1">ساعة تدريبية</span>
                          </div>
                        </div>

                        <ul className="space-y-3 mb-8">
                          {pkg.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-3 text-sm text-gray-600">
                              <CheckCircle size={18} className="text-teal-500 flex-shrink-0 mt-0.5" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>

                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handlePackageSelect(pkg)}
                          className={`w-full py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                            index === 1
                              ? 'bg-gradient-to-l from-teal-500 to-emerald-500 text-white shadow-lg shadow-teal-200'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          اختر هذه الباقة
                          <ArrowLeft size={18} />
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="max-w-lg mx-auto"
                >
                  <div className="bg-white rounded-3xl shadow-sm p-8 md:p-10">
                    <div className="text-center mb-8">
                      <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-teal-200">
                        <Zap className="text-white" size={28} />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        أنشئ باقتك المخصصة
                      </h3>
                      <p className="text-gray-500">حدد عدد الساعات التي تناسب احتياجاتك</p>
                    </div>

                    <div className="mb-8">
                      <label className="block text-sm font-medium text-gray-700 mb-4 text-center">
                        عدد الساعات التدريبية
                      </label>
                      <div className="flex items-center justify-center gap-8">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setCustomHours(Math.max(1, customHours - 5))}
                          className="w-14 h-14 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                        >
                          <Minus size={24} />
                        </motion.button>
                        <div className="text-center">
                          <motion.span 
                            key={customHours}
                            initial={{ scale: 1.2, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-6xl font-black text-teal-600 block"
                          >
                            {customHours}
                          </motion.span>
                          <p className="text-gray-500 mt-1">ساعة</p>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setCustomHours(Math.min(100, customHours + 5))}
                          className="w-14 h-14 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                        >
                          <Plus size={24} />
                        </motion.button>
                      </div>
                    </div>

                    <input
                      type="range"
                      min="1"
                      max="100"
                      value={customHours}
                      onChange={(e) => setCustomHours(Number(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal-600 mb-8"
                    />

                    <div className="bg-gradient-to-l from-teal-50 to-emerald-50 rounded-2xl p-6 mb-8">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-gray-600">سعر الساعة:</span>
                        <span className="font-semibold">{adminSettings.hourlyRate} ريال</span>
                      </div>
                      <div className="flex justify-between items-center text-xl pt-3 border-t border-teal-100">
                        <span className="font-medium text-gray-900">الإجمالي:</span>
                        <motion.span 
                          key={customPrice}
                          initial={{ scale: 1.1 }}
                          animate={{ scale: 1 }}
                          className="text-3xl font-black text-teal-600"
                        >
                          {customPrice} ريال
                        </motion.span>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleCustomSelect}
                      className="w-full py-4 bg-gradient-to-l from-teal-500 to-emerald-500 text-white rounded-xl font-semibold shadow-lg shadow-teal-200 hover:from-teal-600 hover:to-emerald-600 transition-all flex items-center justify-center gap-2"
                    >
                      متابعة
                      <ArrowLeft size={18} />
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {/* Trust Badges */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap justify-center gap-8 mt-12"
              >
                {[
                  { icon: Shield, text: 'دفع آمن 100%' },
                  { icon: Award, text: 'شهادات معتمدة' },
                  { icon: CheckCircle, text: 'ضمان استرداد 7 أيام' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-500">
                    <item.icon size={18} className="text-teal-500" />
                    <span className="text-sm">{item.text}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-xl mx-auto"
            >
              <motion.button
                whileHover={{ x: 5 }}
                onClick={() => setStep(1)}
                className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6"
              >
                <ChevronRight size={20} />
                <span>العودة لاختيار الباقة</span>
              </motion.button>

              {selectedPackage && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-l from-teal-50 to-emerald-50 rounded-2xl p-5 mb-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-xl flex items-center justify-center">
                        <Award className="text-white" size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{selectedPackage.name}</p>
                        <p className="text-sm text-gray-600">{selectedPackage.hours} ساعة تدريبية</p>
                      </div>
                    </div>
                    <div className="text-left">
                      <p className="text-3xl font-black text-teal-600">{selectedPackage.price}</p>
                      <p className="text-sm text-gray-500">ريال</p>
                    </div>
                  </div>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-sm p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6">بياناتك الشخصية</h3>

                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الاسم الكامل
                    </label>
                    <div className="relative">
                      <User className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full pr-12 pl-4 py-3.5 border rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all ${
                          errors.name ? 'border-red-300 bg-red-50' : 'border-gray-200'
                        }`}
                        placeholder="أدخل اسمك الكامل"
                      />
                    </div>
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      البريد الإلكتروني
                    </label>
                    <div className="relative">
                      <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full pr-12 pl-4 py-3.5 border rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all ${
                          errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200'
                        }`}
                        placeholder="example@email.com"
                        dir="ltr"
                      />
                    </div>
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      رقم الجوال
                    </label>
                    <div className="relative">
                      <Phone className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`w-full pr-12 pl-4 py-3.5 border rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all ${
                          errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200'
                        }`}
                        placeholder="رقم الجوال"
                        dir="ltr"
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      رقم الهيئة الصحية
                    </label>
                    <div className="relative">
                      <Award className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="text"
                        value={formData.healthAuthorityNumber}
                        onChange={(e) => setFormData({ ...formData, healthAuthorityNumber: e.target.value })}
                        className={`w-full pr-12 pl-4 py-3.5 border rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all ${
                          errors.healthAuthorityNumber ? 'border-red-300 bg-red-50' : 'border-gray-200'
                        }`}
                        placeholder="أدخل رقم الهيئة الصحية"
                        dir="ltr"
                      />
                    </div>
                    {errors.healthAuthorityNumber && (
                      <p className="text-red-500 text-sm mt-1">{errors.healthAuthorityNumber}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      التخصص الصحي
                    </label>
                    <div className="relative">
                      <Briefcase className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                      <select
                        value={formData.specialization}
                        onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                        className={`w-full pr-12 pl-4 py-3.5 border rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all appearance-none bg-white cursor-pointer ${
                          errors.specialization ? 'border-red-300 bg-red-50' : 'border-gray-200'
                        }`}
                      >
                        <option value="">اختر تخصصك</option>
                        <option value="طب عام">طب عام</option>
                        <option value="طب أسنان">طب أسنان</option>
                        <option value="تمريض">تمريض</option>
                        <option value="صيدلة">صيدلة</option>
                        <option value="علاج طبيعي">علاج طبيعي</option>
                        <option value="تغذية">تغذية علاجية</option>
                        <option value="مختبرات">مختبرات طبية</option>
                        <option value="أشعة">أشعة تشخيصية</option>
                        <option value="طوارئ">طب الطوارئ</option>
                        <option value="أخرى">تخصص آخر</option>
                      </select>
                    </div>
                    {errors.specialization && (
                      <p className="text-red-500 text-sm mt-1">{errors.specialization}</p>
                    )}
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full mt-8 py-4 bg-gradient-to-l from-teal-500 to-emerald-500 text-white rounded-xl font-semibold shadow-lg shadow-teal-200 hover:from-teal-600 hover:to-emerald-600 transition-all flex items-center justify-center gap-3"
                >
                  <MessageCircle size={22} />
                  إرسال الطلب عبر الواتساب
                </motion.button>

                <p className="text-center text-gray-400 text-sm mt-4">
                  بالضغط على إرسال، أنت توافق على سياسة الخصوصية والشروط والأحكام
                </p>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
