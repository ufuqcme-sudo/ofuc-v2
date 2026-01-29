import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ArrowLeft, Award, Users, Heart, TrendingUp, X, ZoomIn } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export function Testimonials() {
  const { testimonials } = useApp();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const stats = [
    { value: '4.9', label: 'متوسط التقييم', icon: Star, color: 'from-yellow-400 to-orange-400' },
    { value: '500+', label: 'متدرب راضي', icon: Users, color: 'from-teal-400 to-emerald-400' },
    { value: '98%', label: 'نسبة الرضا', icon: Heart, color: 'from-rose-400 to-pink-400' },
    { value: '100%', label: 'يوصون بنا', icon: TrendingUp, color: 'from-indigo-400 to-violet-400' },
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
      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-4 right-4 p-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={24} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={selectedImage}
              alt="صورة التوثيق"
              className="max-w-full max-h-[90vh] rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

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
            <Heart size={16} className="text-rose-400 fill-rose-400" />
            قصص نجاح ملهمة
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            آراء المتدربين
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-teal-100 text-lg md:text-xl max-w-2xl mx-auto"
          >
            اكتشف تجارب المتدربين السابقين مع منصة أُفُق ورأيهم في برامجنا التدريبية
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white -mt-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-100"
              >
                <div className={`w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <stat.icon size={24} className="text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-black text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-teal-50 text-teal-600 rounded-full text-sm font-medium mb-4">
              تجارب حقيقية موثقة
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ماذا يقولون عنا؟
            </h2>
          </motion.div>

          {/* Featured Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {testimonials.slice(0, 2).map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-teal-500 to-emerald-600 rounded-3xl overflow-hidden text-white relative"
              >
                {/* صورة التوثيق */}
                {testimonial.image && (
                  <div 
                    className="relative h-56 cursor-pointer group"
                    onClick={() => setSelectedImage(testimonial.image!)}
                  >
                    <img 
                      src={testimonial.image} 
                      alt={`توثيق ${testimonial.name}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-teal-600 via-transparent to-transparent" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <ZoomIn size={32} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                )}
                
                <div className="p-8 md:p-10 relative">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                  
                  <div className="relative">
                    <Quote size={48} className="text-white/20 mb-4" />
                    
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={20}
                          className={`${
                            i < testimonial.rating
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-white/30'
                          }`}
                        />
                      ))}
                    </div>

                    <p className="text-lg md:text-xl leading-relaxed mb-8 text-teal-50">
                      "{testimonial.content}"
                    </p>

                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl font-bold">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-lg">{testimonial.name}</p>
                        <p className="text-teal-100">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Regular Grid */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {testimonials.slice(2).map((testimonial) => (
              <motion.div
                key={testimonial.id}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border border-gray-100 overflow-hidden"
              >
                {/* صورة التوثيق */}
                {testimonial.image && (
                  <div 
                    className="relative h-40 cursor-pointer group"
                    onClick={() => setSelectedImage(testimonial.image!)}
                  >
                    <img 
                      src={testimonial.image} 
                      alt={`توثيق ${testimonial.name}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <ZoomIn size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={`${
                          i < testimonial.rating
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-gray-200'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="relative mb-6">
                    <Quote className="absolute -top-1 -right-1 text-gray-100" size={32} />
                    <p className="text-gray-600 leading-relaxed relative z-10 text-sm line-clamp-4">
                      "{testimonial.content}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Video Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-purple-50 text-purple-600 rounded-full text-sm font-medium mb-4">
              شهادات متميزة
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              إنجازات متدربينا
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              متدربون حققوا نجاحات مهنية بعد إتمام برامجنا التدريبية
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'د. ريم العتيبي',
                role: 'استشارية طب أطفال',
                achievement: 'حصلت على ترقية بعد 3 أشهر من إتمام التدريب',
                stat: '150%',
                statLabel: 'زيادة في الراتب',
              },
              {
                name: 'أ. فيصل الدوسري',
                role: 'مدير تمريض',
                achievement: 'أصبح مدرباً معتمداً في مجاله',
                stat: '25+',
                statLabel: 'متدرب تحت إشرافه',
              },
              {
                name: 'د. مها الشمري',
                role: 'صيدلانية سريرية',
                achievement: 'افتتحت عيادتها الخاصة للاستشارات',
                stat: '100+',
                statLabel: 'مريض شهرياً',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border border-gray-100 hover:shadow-xl transition-all"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-2xl flex items-center justify-center text-white text-xl font-bold">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.role}</p>
                  </div>
                </div>

                <p className="text-gray-600 mb-6">{item.achievement}</p>

                <div className="bg-gradient-to-l from-teal-50 to-emerald-50 rounded-xl p-4 text-center">
                  <p className="text-3xl font-black text-teal-600">{item.stat}</p>
                  <p className="text-sm text-gray-500">{item.statLabel}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-bl from-teal-600 via-teal-700 to-emerald-800 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div 
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-3xl mb-8"
            >
              <Award size={40} />
            </motion.div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              انضم لعائلة أُفُق اليوم
            </h2>
            <p className="text-teal-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
              كن جزءاً من مجتمع المتدربين الناجحين وابدأ رحلتك نحو التميز المهني
            </p>
            
            <Link to="/booking">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-white text-teal-700 rounded-2xl font-bold text-lg shadow-xl hover:bg-teal-50 transition-colors"
              >
                احجز الآن
                <ArrowLeft size={22} />
              </motion.button>
            </Link>

            <div className="flex flex-wrap justify-center gap-8 mt-12">
              {[
                { value: '500+', label: 'متدرب ناجح' },
                { value: '50+', label: 'دورة تدريبية' },
                { value: '98%', label: 'نسبة رضا' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="text-teal-200 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
