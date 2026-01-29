import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Target,
  Eye,
  Award,
  Users,
  Heart,
  Lightbulb,
  Shield,
  Sparkles,
  ArrowLeft,
  CheckCircle,
  GraduationCap,
  Globe,
  TrendingUp,
  Star,
} from 'lucide-react';

export function About() {
  const values = [
    {
      icon: Award,
      title: 'الجودة',
      description: 'نلتزم بأعلى معايير الجودة في جميع برامجنا التدريبية',
      color: 'from-amber-500 to-orange-500',
    },
    {
      icon: Users,
      title: 'التعاون',
      description: 'نؤمن بقوة العمل الجماعي وتبادل الخبرات',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Lightbulb,
      title: 'الابتكار',
      description: 'نسعى دائماً لتقديم حلول تدريبية مبتكرة ومتطورة',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Heart,
      title: 'الشغف',
      description: 'شغفنا بالتعليم يدفعنا لتقديم أفضل تجربة تدريبية',
      color: 'from-rose-500 to-red-500',
    },
    {
      icon: Shield,
      title: 'المصداقية',
      description: 'نبني علاقات ثقة طويلة الأمد مع متدربينا',
      color: 'from-teal-500 to-emerald-500',
    },
    {
      icon: TrendingUp,
      title: 'التطوير',
      description: 'نستثمر في تطوير مستمر لمحتوانا ومدربينا',
      color: 'from-indigo-500 to-violet-500',
    },
  ];

  const team = [
    {
      name: 'د. أحمد الراشد',
      role: 'المؤسس والرئيس التنفيذي',
      bio: 'خبرة +20 سنة في التدريب الصحي',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face',
    },
    {
      name: 'د. سارة المالكي',
      role: 'مديرة البرامج التدريبية',
      bio: 'دكتوراه في التعليم الطبي',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face',
    },
    {
      name: 'أ. محمد الحربي',
      role: 'مدير تطوير المحتوى',
      bio: 'خبير في التعلم الإلكتروني',
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face',
    },
    {
      name: 'د. نورة العتيبي',
      role: 'رئيسة قسم الجودة',
      bio: 'متخصصة في ضمان الجودة',
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop&crop=face',
    },
  ];

  const milestones = [
    { year: '2020', title: 'تأسيس المنصة', description: 'انطلاق منصة أُفُق برؤية واضحة' },
    { year: '2021', title: '1000 متدرب', description: 'وصول عدد المتدربين إلى 1000' },
    { year: '2022', title: 'الاعتماد الدولي', description: 'حصول المنصة على اعتماد دولي' },
    { year: '2023', title: 'توسع إقليمي', description: 'التوسع في دول الخليج العربي' },
    { year: '2024', title: '+5000 متدرب', description: 'تجاوز 5000 متدرب ناجح' },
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

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.span
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6"
              >
                <Sparkles size={16} className="text-yellow-400" />
                تعرف علينا
              </motion.span>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                من نحن
              </h1>

              <p className="text-lg md:text-xl text-teal-100 leading-relaxed mb-8">
                أُفُق هي منصة تدريب صحي رائدة في المملكة العربية السعودية، تأسست
                برؤية واضحة لتمكين الممارسين الصحيين من تطوير مهاراتهم والارتقاء
                بمستوى الرعاية الصحية في المنطقة.
              </p>

              <div className="flex flex-wrap gap-6">
                {[
                  { icon: Users, value: '+5000', label: 'متدرب' },
                  { icon: Award, value: '+50', label: 'دورة' },
                  { icon: Star, value: '4.9', label: 'تقييم' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="text-center"
                  >
                    <stat.icon size={24} className="mx-auto mb-2 text-teal-300" />
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-teal-200">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                  <img
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop"
                    alt="فريق أُفُق"
                    className="w-full rounded-2xl"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-3xl p-10"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-teal-200">
                <Eye className="text-white" size={28} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">رؤيتنا</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                أن نكون المنصة الرائدة والأولى في تدريب الممارسين الصحيين في
                المنطقة العربية، ونساهم في رفع جودة الرعاية الصحية من خلال تأهيل
                كوادر صحية متميزة وفق أعلى المعايير العالمية.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-10"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-amber-200">
                <Target className="text-white" size={28} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">رسالتنا</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                تقديم برامج تدريبية صحية متخصصة وعالية الجودة، تجمع بين المعرفة
                النظرية والتطبيق العملي، مع توفير بيئة تعليمية مرنة ومحفزة تمكن
                المتدربين من تحقيق أهدافهم المهنية.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-teal-50 text-teal-600 rounded-full text-sm font-medium mb-4">
              قيمنا
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              القيم التي نؤمن بها
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              قيمنا هي أساس كل ما نقوم به وتوجه جميع قراراتنا
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
                >
                  <value.icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-purple-50 text-purple-600 rounded-full text-sm font-medium mb-4">
              رحلتنا
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              محطات بارزة
            </h2>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute right-1/2 transform translate-x-1/2 h-full w-1 bg-gradient-to-b from-teal-500 via-emerald-500 to-teal-500 hidden md:block" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div
                    className={`flex-1 ${index % 2 === 0 ? 'text-left' : 'text-right'}`}
                  >
                    <div
                      className={`bg-white rounded-2xl p-6 shadow-lg border border-gray-100 ${
                        index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                      }`}
                    >
                      <span className="text-4xl font-black text-teal-600">
                        {milestone.year}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900 mt-2">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-600 mt-2">{milestone.description}</p>
                    </div>
                  </div>

                  <div className="hidden md:flex w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-full items-center justify-center shadow-lg shadow-teal-200 z-10">
                    <CheckCircle size={24} className="text-white" />
                  </div>

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium mb-4">
              فريقنا
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              تعرف على فريق القيادة
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              نخبة من الخبراء والمتخصصين في مجالات التدريب والتعليم الصحي
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {team.map((member) => (
              <motion.div
                key={member.name}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-teal-600 text-sm font-medium mb-2">
                    {member.role}
                  </p>
                  <p className="text-gray-500 text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-bl from-teal-600 via-teal-700 to-emerald-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { icon: Users, value: '5,000+', label: 'متدرب ناجح' },
              { icon: GraduationCap, value: '50+', label: 'دورة تدريبية' },
              { icon: Award, value: '15+', label: 'شهادة معتمدة' },
              { icon: Globe, value: '10+', label: 'دولة' },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon size={28} />
                </div>
                <p className="text-4xl md:text-5xl font-black mb-2">{stat.value}</p>
                <p className="text-teal-100">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              انضم لمجتمع أُفُق اليوم
            </h2>
            <p className="text-gray-600 text-lg mb-10 max-w-2xl mx-auto">
              ابدأ رحلتك التدريبية معنا واستفد من خبرة أفضل المدربين في المجال
              الصحي
            </p>
            <Link to="/booking">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-l from-teal-500 to-emerald-500 text-white rounded-2xl font-bold text-lg shadow-xl shadow-teal-200 hover:from-teal-600 hover:to-emerald-600 transition-all"
              >
                ابدأ الآن
                <ArrowLeft size={22} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
