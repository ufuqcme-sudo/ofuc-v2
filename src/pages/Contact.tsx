import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Clock,
  CheckCircle,
  Sparkles,
  Instagram,
  Twitter,
  Linkedin,
  ArrowLeft,
} from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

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
    if (!formData.message.trim()) {
      newErrors.message = 'الرسالة مطلوبة';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Create WhatsApp message
    const message = `مرحباً، أنا ${formData.name}

📧 البريد: ${formData.email}
📱 الجوال: ${formData.phone || 'غير محدد'}
📌 الموضوع: ${formData.subject || 'استفسار عام'}

💬 الرسالة:
${formData.message}`;

    const whatsappUrl = `https://wa.me/966501234567?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');

    setIsSubmitted(true);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'اتصل بنا',
      value: '+966 50 123 4567',
      link: 'tel:+966501234567',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Mail,
      title: 'البريد الإلكتروني',
      value: 'info@ufuq.sa',
      link: 'mailto:info@ufuq.sa',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: MessageCircle,
      title: 'واتساب',
      value: '+966 50 123 4567',
      link: 'https://wa.me/966501234567',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: MapPin,
      title: 'العنوان',
      value: 'الرياض، المملكة العربية السعودية',
      link: '#',
      color: 'from-amber-500 to-orange-500',
    },
  ];

  const faqs = [
    {
      q: 'كيف يمكنني التسجيل في الدورات؟',
      a: 'يمكنك التسجيل من خلال صفحة الحجز واختيار الباقة المناسبة لك',
    },
    {
      q: 'هل الشهادات معتمدة؟',
      a: 'نعم، جميع شهاداتنا معتمدة من جهات رسمية محلية ودولية',
    },
    {
      q: 'ما هي مدة صلاحية الوصول للدورات؟',
      a: 'تختلف حسب الباقة، من 3 أشهر للأساسية وحتى وصول مدى الحياة للاحترافية',
    },
    {
      q: 'هل يوجد ضمان استرداد؟',
      a: 'نعم، نقدم ضمان استرداد كامل خلال 7 أيام من التسجيل',
    },
  ];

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
            <CheckCircle className="text-white" size={48} />
          </motion.div>

          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            تم إرسال رسالتك! 🎉
          </h2>

          <p className="text-gray-600 mb-8 leading-relaxed">
            شكراً لتواصلك معنا. سيتم فتح الواتساب لإرسال رسالتك مباشرة. سنرد عليك
            في أقرب وقت ممكن.
          </p>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setIsSubmitted(false);
              setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: '',
              });
            }}
            className="w-full py-4 bg-gradient-to-l from-teal-500 to-emerald-500 text-white rounded-xl font-semibold shadow-lg shadow-teal-200 hover:from-teal-600 hover:to-emerald-600 transition-all"
          >
            إرسال رسالة أخرى
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-bl from-teal-600 via-teal-700 to-emerald-800 text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6"
          >
            <Sparkles size={16} className="text-yellow-400" />
            نحن هنا لمساعدتك
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            تواصل معنا
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-teal-100 max-w-2xl mx-auto"
          >
            فريقنا جاهز للإجابة على جميع استفساراتك ومساعدتك في رحلتك التدريبية
          </motion.p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-white -mt-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.a
                key={info.title}
                href={info.link}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all text-center group"
              >
                <div
                  className={`w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
                >
                  <info.icon size={24} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{info.title}</h3>
                <p className="text-gray-600 text-sm" dir="ltr">
                  {info.value}
                </p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-3xl shadow-lg p-8 md:p-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  أرسل لنا رسالة
                </h2>
                <p className="text-gray-600 mb-8">
                  املأ النموذج وسنرد عليك في أقرب وقت
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        الاسم الكامل *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className={`w-full px-4 py-3.5 border rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all ${
                          errors.name
                            ? 'border-red-300 bg-red-50'
                            : 'border-gray-200'
                        }`}
                        placeholder="اسمك الكامل"
                      />
                      {errors.name && (
                        <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        البريد الإلكتروني *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className={`w-full px-4 py-3.5 border rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all ${
                          errors.email
                            ? 'border-red-300 bg-red-50'
                            : 'border-gray-200'
                        }`}
                        placeholder="example@email.com"
                        dir="ltr"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        رقم الجوال
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-4 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="رقم الجوال (اختياري)"
                        dir="ltr"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        الموضوع
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                        className="w-full px-4 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent appearance-none bg-white"
                      >
                        <option value="">اختر الموضوع</option>
                        <option value="استفسار عام">استفسار عام</option>
                        <option value="الدورات التدريبية">الدورات التدريبية</option>
                        <option value="الشهادات">الشهادات</option>
                        <option value="الدعم الفني">الدعم الفني</option>
                        <option value="شراكات">شراكات وتعاون</option>
                        <option value="أخرى">أخرى</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      رسالتك *
                    </label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className={`w-full px-4 py-3.5 border rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none transition-all ${
                        errors.message
                          ? 'border-red-300 bg-red-50'
                          : 'border-gray-200'
                      }`}
                      placeholder="اكتب رسالتك هنا..."
                    />
                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-4 bg-gradient-to-l from-teal-500 to-emerald-500 text-white rounded-xl font-semibold shadow-lg shadow-teal-200 hover:from-teal-600 hover:to-emerald-600 transition-all flex items-center justify-center gap-3"
                  >
                    <Send size={20} />
                    إرسال عبر الواتساب
                  </motion.button>
                </form>
              </div>
            </motion.div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Working Hours */}
              <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-3xl p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Clock size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">ساعات العمل</h3>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center py-3 border-b border-teal-100">
                    <span className="text-gray-600">الأحد - الخميس</span>
                    <span className="font-semibold text-gray-900">
                      9:00 ص - 6:00 م
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-teal-100">
                    <span className="text-gray-600">الجمعة</span>
                    <span className="font-semibold text-gray-900">مغلق</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-gray-600">السبت</span>
                    <span className="font-semibold text-gray-900">
                      10:00 ص - 2:00 م
                    </span>
                  </div>
                </div>

                <p className="text-sm text-teal-600 mt-4">
                  * الدعم الفني عبر الواتساب متاح 24/7
                </p>
              </div>

              {/* Social Media */}
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  تابعنا على
                </h3>

                <div className="flex gap-4">
                  {[
                    { icon: Twitter, label: 'تويتر', color: 'bg-sky-500' },
                    { icon: Instagram, label: 'انستغرام', color: 'bg-pink-500' },
                    { icon: Linkedin, label: 'لينكدإن', color: 'bg-blue-600' },
                    { icon: MessageCircle, label: 'واتساب', color: 'bg-green-500' },
                  ].map((social) => (
                    <motion.a
                      key={social.label}
                      href="#"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-12 h-12 ${social.color} rounded-xl flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-shadow`}
                      title={social.label}
                    >
                      <social.icon size={22} />
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Quick Link */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  تحتاج مساعدة فورية؟
                </h3>
                <p className="text-gray-600 mb-6">
                  تواصل معنا مباشرة عبر الواتساب للحصول على رد سريع
                </p>
                <a
                  href="https://wa.me/966501234567"
                  target="_blank"
                  rel="noreferrer"
                >
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-gradient-to-l from-green-500 to-emerald-500 text-white rounded-xl font-semibold shadow-lg flex items-center justify-center gap-3"
                  >
                    <MessageCircle size={20} />
                    تواصل عبر الواتساب
                    <ArrowLeft size={18} />
                  </motion.button>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-purple-50 text-purple-600 rounded-full text-sm font-medium mb-4">
              أسئلة شائعة
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              الأسئلة الأكثر شيوعاً
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl p-6 hover:bg-gray-100 transition-colors"
              >
                <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
