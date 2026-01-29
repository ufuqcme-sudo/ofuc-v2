import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Award,
  Users,
  Clock,
  BookOpen,
  Video,
  MessageCircle,
  CheckCircle,
  ArrowLeft,
  Sparkles,
  HeartPulse,
  Stethoscope,
  Pill,
  Brain,
  Microscope,
  Activity,
  Star,
  Shield,
  Zap,
} from 'lucide-react';

export function Services() {
  const mainServices = [
    {
      icon: GraduationCap,
      title: 'الدورات التدريبية',
      description:
        'برامج تدريبية شاملة تغطي جميع التخصصات الصحية مع شهادات معتمدة',
      features: [
        'محتوى محدث باستمرار',
        'مدربين معتمدين دولياً',
        'شهادات إتمام معتمدة',
        'تطبيقات عملية',
      ],
      color: 'from-teal-500 to-emerald-500',
      bgColor: 'from-teal-50 to-emerald-50',
    },
    {
      icon: Video,
      title: 'ورش العمل التفاعلية',
      description:
        'جلسات تدريبية تفاعلية مباشرة مع خبراء في مختلف المجالات الصحية',
      features: [
        'تفاعل مباشر مع المدربين',
        'مجموعات صغيرة',
        'نقاشات وحالات عملية',
        'تسجيلات للمراجعة',
      ],
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50',
    },
    {
      icon: Users,
      title: 'الإرشاد المهني',
      description:
        'جلسات إرشادية فردية مع خبراء لتطوير مسارك المهني في القطاع الصحي',
      features: [
        'جلسات فردية',
        'خطة تطوير شخصية',
        'متابعة مستمرة',
        'نصائح من خبراء',
      ],
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-50 to-pink-50',
    },
    {
      icon: BookOpen,
      title: 'المكتبة التعليمية',
      description:
        'مجموعة واسعة من المواد التعليمية والمراجع العلمية المتخصصة',
      features: [
        'كتب إلكترونية',
        'مقالات علمية',
        'فيديوهات تعليمية',
        'اختبارات تقييمية',
      ],
      color: 'from-amber-500 to-orange-500',
      bgColor: 'from-amber-50 to-orange-50',
    },
  ];

  const specializations = [
    { icon: Stethoscope, name: 'طب عام', courses: 15 },
    { icon: HeartPulse, name: 'طب القلب', courses: 8 },
    { icon: Brain, name: 'طب الأعصاب', courses: 6 },
    { icon: Pill, name: 'الصيدلة', courses: 12 },
    { icon: Microscope, name: 'المختبرات', courses: 10 },
    { icon: Activity, name: 'التمريض', courses: 20 },
  ];

  const benefits = [
    {
      icon: Clock,
      title: 'تعلم في أي وقت',
      description: 'الوصول للمحتوى 24/7 من أي مكان',
    },
    {
      icon: Award,
      title: 'شهادات معتمدة',
      description: 'شهادات معترف بها محلياً ودولياً',
    },
    {
      icon: MessageCircle,
      title: 'دعم مستمر',
      description: 'فريق دعم فني متاح على مدار الساعة',
    },
    {
      icon: Shield,
      title: 'ضمان الجودة',
      description: 'محتوى مراجع ومحدث باستمرار',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-bl from-teal-600 via-teal-700 to-emerald-800 text-white py-24 md:py-32 overflow-hidden">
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
            خدماتنا المتميزة
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            خدمات تدريبية متكاملة
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-teal-100 max-w-3xl mx-auto"
          >
            نقدم مجموعة شاملة من الخدمات التدريبية المصممة خصيصاً لتلبية
            احتياجات الممارسين الصحيين في جميع التخصصات
          </motion.p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {mainServices.map((service) => (
              <motion.div
                key={service.title}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className={`bg-gradient-to-br ${service.bgColor} rounded-3xl p-8 md:p-10 border border-gray-100 hover:shadow-xl transition-all duration-300`}
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
                >
                  <service.icon className="text-white" size={28} />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-gray-700"
                    >
                      <CheckCircle size={18} className="text-teal-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium mb-4">
              التخصصات
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              تخصصات متنوعة
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              نغطي جميع التخصصات الصحية الرئيسية بدورات متخصصة ومحتوى عالي الجودة
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          >
            {specializations.map((spec) => (
              <motion.div
                key={spec.name}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-teal-200">
                  <spec.icon className="text-white" size={24} />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{spec.name}</h3>
                <p className="text-sm text-teal-600">{spec.courses} دورة</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-gradient-to-bl from-teal-600 via-teal-700 to-emerald-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              لماذا تختار خدماتنا؟
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {benefits.map((benefit) => (
              <motion.div
                key={benefit.title}
                variants={itemVariants}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <benefit.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-teal-100">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-amber-50 text-amber-600 rounded-full text-sm font-medium mb-4">
              الأسعار
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              باقات تناسب الجميع
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              نقدم باقات متنوعة بأسعار تنافسية لتناسب جميع الاحتياجات والميزانيات
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'الأساسية',
                price: '500',
                hours: 10,
                popular: false,
                features: ['10 ساعات تدريبية', 'شهادة إتمام', 'دعم بالواتساب'],
              },
              {
                name: 'المتقدمة',
                price: '1,100',
                hours: 25,
                popular: true,
                features: [
                  '25 ساعة تدريبية',
                  'شهادة معتمدة',
                  'دعم 24/7',
                  'ورش تفاعلية',
                ],
              },
              {
                name: 'الاحترافية',
                price: '2,000',
                hours: 50,
                popular: false,
                features: [
                  '50 ساعة تدريبية',
                  'شهادة دولية',
                  'إرشاد فردي',
                  'وصول مدى الحياة',
                ],
              },
            ].map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className={`relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 ${
                  pkg.popular
                    ? 'ring-2 ring-teal-500 md:scale-105'
                    : 'border border-gray-100'
                }`}
              >
                {pkg.popular && (
                  <div className="bg-gradient-to-l from-teal-500 to-emerald-500 text-white text-center py-2 text-sm font-medium flex items-center justify-center gap-2">
                    <Star size={16} className="fill-current" />
                    الأكثر طلباً
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {pkg.name}
                  </h3>
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-4xl font-black text-teal-600">
                      {pkg.price}
                    </span>
                    <span className="text-gray-400">ريال</span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-600 mb-6 bg-gray-50 rounded-xl p-3">
                    <Clock size={18} className="text-teal-500" />
                    <span className="font-medium">{pkg.hours} ساعة</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-gray-600"
                      >
                        <CheckCircle
                          size={18}
                          className="text-teal-500 flex-shrink-0"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to="/booking">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full py-4 rounded-xl font-semibold transition-all ${
                        pkg.popular
                          ? 'bg-gradient-to-l from-teal-500 to-emerald-500 text-white shadow-lg shadow-teal-200'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      اختر هذه الباقة
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/booking">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 text-teal-600 font-medium hover:text-teal-700"
              >
                <Zap size={18} />
                أو أنشئ باقتك المخصصة
                <ArrowLeft size={18} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              هل أنت مستعد للبدء؟
            </h2>
            <p className="text-gray-600 text-lg mb-10 max-w-2xl mx-auto">
              تواصل معنا اليوم لمعرفة المزيد عن خدماتنا وكيف يمكننا مساعدتك في
              تحقيق أهدافك المهنية
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-l from-teal-500 to-emerald-500 text-white rounded-2xl font-bold text-lg shadow-xl shadow-teal-200 hover:from-teal-600 hover:to-emerald-600 transition-all"
                >
                  احجز الآن
                  <ArrowLeft size={22} />
                </motion.button>
              </Link>

              <a href="https://wa.me/966501234567" target="_blank" rel="noreferrer">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-3 px-10 py-5 bg-white text-gray-700 rounded-2xl font-bold text-lg border-2 border-gray-200 hover:border-teal-500 hover:text-teal-600 transition-all"
                >
                  <MessageCircle size={22} />
                  تواصل معنا
                </motion.button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
