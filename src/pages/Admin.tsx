import { useState, useRef } from 'react';
import { Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';
import { Package, Testimonial, Order } from '@/types';
import {
  Settings,
  Package as PackageIcon,
  FileText,
  Save,
  Plus,
  Trash2,
  Edit2,
  X,
  DollarSign,
  Phone,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Search,
  MessageSquare,
  Star,
  Upload,
  Image as ImageIcon,
  User,
} from 'lucide-react';

type Tab = 'overview' | 'orders' | 'packages' | 'testimonials' | 'settings';

export function Admin() {
  const { 
    isAdmin, 
    adminSettings, 
    setAdminSettings, 
    packages, 
    setPackages, 
    orders, 
    updateOrderStatus,
    testimonials,
    addTestimonial,
    updateTestimonial,
    deleteTestimonial,
  } = useApp();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [editingPackage, setEditingPackage] = useState<Package | null>(null);
  const [isAddingPackage, setIsAddingPackage] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [isAddingTestimonial, setIsAddingTestimonial] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }

  const tabs = [
    { id: 'overview' as Tab, label: 'نظرة عامة', icon: TrendingUp },
    { id: 'orders' as Tab, label: 'الطلبات', icon: FileText, badge: orders.length },
    { id: 'packages' as Tab, label: 'الباقات', icon: PackageIcon },
    { id: 'testimonials' as Tab, label: 'آراء المتدربين', icon: MessageSquare, badge: testimonials.length },
    { id: 'settings' as Tab, label: 'الإعدادات', icon: Settings },
  ];

  const handleSaveSettings = () => {
    setSaveMessage('تم حفظ الإعدادات بنجاح');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleDeletePackage = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذه الباقة؟')) {
      setPackages(packages.filter((p) => p.id !== id));
    }
  };

  const handleSavePackage = (pkg: Package) => {
    if (editingPackage) {
      setPackages(packages.map((p) => (p.id === pkg.id ? pkg : p)));
      setEditingPackage(null);
    } else {
      setPackages([...packages, { ...pkg, id: Date.now().toString() }]);
      setIsAddingPackage(false);
    }
    setSaveMessage('تم حفظ الباقة بنجاح');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleDeleteTestimonial = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا التقييم؟')) {
      deleteTestimonial(id);
      setSaveMessage('تم حذف التقييم بنجاح');
      setTimeout(() => setSaveMessage(''), 3000);
    }
  };

  const handleSaveTestimonial = (testimonial: Testimonial) => {
    if (editingTestimonial) {
      updateTestimonial(testimonial);
      setEditingTestimonial(null);
    } else {
      addTestimonial({ ...testimonial, id: Date.now().toString(), createdAt: new Date().toISOString() });
      setIsAddingTestimonial(false);
    }
    setSaveMessage('تم حفظ التقييم بنجاح');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: 'bg-amber-100 text-amber-700 border-amber-200',
      confirmed: 'bg-blue-100 text-blue-700 border-blue-200',
      completed: 'bg-green-100 text-green-700 border-green-200',
      cancelled: 'bg-red-100 text-red-700 border-red-200',
    };
    const labels: Record<string, string> = {
      pending: 'قيد الانتظار',
      confirmed: 'مؤكد',
      completed: 'مكتمل',
      cancelled: 'ملغي',
    };
    return (
      <span className={`px-3 py-1.5 rounded-full text-xs font-medium border ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const filteredOrders = orders.filter(order => 
    order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.packageName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const completedOrders = orders.filter(o => o.status === 'completed').length;
  void completedOrders; // استخدام المتغير لتجنب تحذير TypeScript

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">لوحة التحكم</h1>
          <p className="text-gray-600">مرحباً بك في لوحة إدارة منصة أُفُق</p>
        </motion.div>

        {/* Success Message */}
        <AnimatePresence>
          {saveMessage && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3 text-green-700"
            >
              <CheckCircle size={20} />
              <span className="font-medium">{saveMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tabs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex gap-2 mb-8 overflow-x-auto pb-2"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-gradient-to-l from-teal-500 to-emerald-500 text-white shadow-lg shadow-teal-200'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  activeTab === tab.id ? 'bg-white/20' : 'bg-teal-100 text-teal-700'
                }`}>
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </motion.div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[
                { 
                  label: 'إجمالي الإيرادات', 
                  value: `${totalRevenue.toLocaleString()} ريال`, 
                  icon: DollarSign, 
                  color: 'from-green-500 to-emerald-500',
                  bg: 'bg-green-50'
                },
                { 
                  label: 'إجمالي الطلبات', 
                  value: orders.length, 
                  icon: FileText, 
                  color: 'from-blue-500 to-cyan-500',
                  bg: 'bg-blue-50'
                },
                { 
                  label: 'طلبات معلقة', 
                  value: pendingOrders, 
                  icon: Clock, 
                  color: 'from-amber-500 to-orange-500',
                  bg: 'bg-amber-50'
                },
                { 
                  label: 'آراء المتدربين', 
                  value: testimonials.length, 
                  icon: MessageSquare, 
                  color: 'from-purple-500 to-pink-500',
                  bg: 'bg-purple-50'
                },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                      <stat.icon size={24} className="text-white" />
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                  <p className="text-gray-500 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900">أحدث الطلبات</h2>
                <button 
                  onClick={() => setActiveTab('orders')}
                  className="text-teal-600 hover:text-teal-700 text-sm font-medium"
                >
                  عرض الكل
                </button>
              </div>
              
              {orders.length === 0 ? (
                <div className="p-12 text-center">
                  <AlertCircle className="mx-auto text-gray-300 mb-4" size={48} />
                  <p className="text-gray-500">لا توجد طلبات حتى الآن</p>
                </div>
              ) : (
                <div className="divide-y">
                  {orders.slice(0, 5).map((order) => (
                    <div key={order.id} className="p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                            {order.customerName.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{order.customerName}</p>
                            <p className="text-sm text-gray-500">{order.packageName}</p>
                          </div>
                        </div>
                        <div className="text-left">
                          <p className="font-bold text-teal-600">{order.totalPrice} ريال</p>
                          {getStatusBadge(order.status)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <h2 className="text-xl font-bold text-gray-900">
                    الطلبات ({orders.length})
                  </h2>
                  <div className="flex gap-3">
                    <div className="relative flex-1 md:w-64">
                      <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        type="text"
                        placeholder="بحث..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pr-10 pl-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              {filteredOrders.length === 0 ? (
                <div className="p-12 text-center">
                  <AlertCircle className="mx-auto text-gray-300 mb-4" size={48} />
                  <p className="text-gray-500">
                    {searchQuery ? 'لا توجد نتائج مطابقة' : 'لا توجد طلبات حتى الآن'}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">العميل</th>
                        <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">الباقة</th>
                        <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">الساعات</th>
                        <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">السعر</th>
                        <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">الحالة</th>
                        <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">التاريخ</th>
                        <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">إجراءات</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {filteredOrders.map((order) => (
                        <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                                {order.customerName.charAt(0)}
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">{order.customerName}</p>
                                <p className="text-sm text-gray-500">{order.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-600">{order.packageName}</td>
                          <td className="px-6 py-4 text-gray-600">{order.hours} ساعة</td>
                          <td className="px-6 py-4">
                            <span className="font-bold text-teal-600">{order.totalPrice} ريال</span>
                          </td>
                          <td className="px-6 py-4">{getStatusBadge(order.status)}</td>
                          <td className="px-6 py-4 text-gray-500 text-sm">
                            {new Date(order.createdAt).toLocaleDateString('ar-SA')}
                          </td>
                          <td className="px-6 py-4">
                            <select
                              value={order.status}
                              onChange={(e) => updateOrderStatus(order.id, e.target.value as Order['status'])}
                              className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                            >
                              <option value="pending">قيد الانتظار</option>
                              <option value="confirmed">مؤكد</option>
                              <option value="completed">مكتمل</option>
                              <option value="cancelled">ملغي</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Packages Tab */}
        {activeTab === 'packages' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">إدارة الباقات</h2>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsAddingPackage(true)}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-l from-teal-500 to-emerald-500 text-white rounded-xl font-medium shadow-lg shadow-teal-200 hover:from-teal-600 hover:to-emerald-600"
              >
                <Plus size={18} />
                إضافة باقة
              </motion.button>
            </div>

            <AnimatePresence>
              {(isAddingPackage || editingPackage) && (
                <PackageForm
                  pkg={editingPackage}
                  onSave={handleSavePackage}
                  onCancel={() => {
                    setEditingPackage(null);
                    setIsAddingPackage(false);
                  }}
                />
              )}
            </AnimatePresence>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg, index) => (
                <motion.div 
                  key={pkg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-1">{pkg.name}</h3>
                        <p className="text-gray-500 text-sm">{pkg.description}</p>
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={() => setEditingPackage(pkg)}
                          className="p-2 text-gray-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDeletePackage(pkg.id)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 text-gray-600 mb-4 bg-gray-50 rounded-xl p-3">
                      <Clock size={18} className="text-teal-500" />
                      <span className="font-medium">{pkg.hours} ساعة</span>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-black text-teal-600">{pkg.price}</span>
                      <span className="text-gray-400">ريال</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Testimonials Tab */}
        {activeTab === 'testimonials' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">إدارة آراء المتدربين</h2>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsAddingTestimonial(true)}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-l from-teal-500 to-emerald-500 text-white rounded-xl font-medium shadow-lg shadow-teal-200 hover:from-teal-600 hover:to-emerald-600"
              >
                <Plus size={18} />
                إضافة تقييم جديد
              </motion.button>
            </div>

            <AnimatePresence>
              {(isAddingTestimonial || editingTestimonial) && (
                <TestimonialForm
                  testimonial={editingTestimonial}
                  onSave={handleSaveTestimonial}
                  onCancel={() => {
                    setEditingTestimonial(null);
                    setIsAddingTestimonial(false);
                  }}
                />
              )}
            </AnimatePresence>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map((testimonial, index) => (
                <motion.div 
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {/* صورة التوثيق */}
                  {testimonial.image && (
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={testimonial.image} 
                        alt={`توثيق ${testimonial.name}`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    </div>
                  )}
                  
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                          {testimonial.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900">{testimonial.name}</h3>
                          <p className="text-sm text-gray-500">{testimonial.role}</p>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={() => setEditingTestimonial(testimonial)}
                          className="p-2 text-gray-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteTestimonial(testimonial.id)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    {/* التقييم بالنجوم */}
                    <div className="flex gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                        />
                      ))}
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                      {testimonial.content}
                    </p>

                    <p className="text-xs text-gray-400 mt-4">
                      {new Date(testimonial.createdAt).toLocaleDateString('ar-SA')}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-2xl"
          >
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">إعدادات المنصة</h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    سعر الساعة التدريبية (ريال)
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="number"
                      value={adminSettings.hourlyRate}
                      onChange={(e) =>
                        setAdminSettings({ ...adminSettings, hourlyRate: Number(e.target.value) })
                      }
                      className="w-full pr-12 pl-4 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    هذا السعر يُستخدم لحساب تكلفة الباقات المخصصة
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    رقم الواتساب (بدون +)
                  </label>
                  <div className="relative">
                    <Phone className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      value={adminSettings.whatsappNumber}
                      onChange={(e) =>
                        setAdminSettings({ ...adminSettings, whatsappNumber: e.target.value })
                      }
                      className="w-full pr-12 pl-4 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      placeholder="966501234567"
                      dir="ltr"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    مثال: 966501234567 - سيتم إرسال الطلبات لهذا الرقم
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSaveSettings}
                  className="flex items-center justify-center gap-2 w-full py-4 bg-gradient-to-l from-teal-500 to-emerald-500 text-white rounded-xl font-semibold shadow-lg shadow-teal-200 hover:from-teal-600 hover:to-emerald-600 transition-all"
                >
                  <Save size={20} />
                  حفظ الإعدادات
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// Package Form Component
interface PackageFormProps {
  pkg: Package | null;
  onSave: (pkg: Package) => void;
  onCancel: () => void;
}

function PackageForm({ pkg, onSave, onCancel }: PackageFormProps) {
  const [formData, setFormData] = useState<Omit<Package, 'id'>>({
    name: pkg?.name || '',
    description: pkg?.description || '',
    hours: pkg?.hours || 10,
    price: pkg?.price || 500,
    features: pkg?.features || [''],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: pkg?.id || '',
      ...formData,
      features: formData.features.filter((f) => f.trim()),
    });
  };

  const addFeature = () => {
    setFormData({ ...formData, features: [...formData.features, ''] });
  };

  const removeFeature = (index: number) => {
    setFormData({
      ...formData,
      features: formData.features.filter((_, i) => i !== index),
    });
  };

  const updateFeature = (index: number, value: string) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData({ ...formData, features: newFeatures });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-900">
          {pkg ? 'تعديل الباقة' : 'إضافة باقة جديدة'}
        </h3>
        <button onClick={onCancel} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg">
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">اسم الباقة</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              placeholder="مثال: الباقة الذهبية"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">الوصف</label>
            <input
              type="text"
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              placeholder="وصف مختصر للباقة"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">عدد الساعات</label>
            <div className="relative">
              <Clock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="number"
                required
                min="1"
                value={formData.hours}
                onChange={(e) => setFormData({ ...formData, hours: Number(e.target.value) })}
                className="w-full pr-12 pl-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">السعر (ريال)</label>
            <div className="relative">
              <DollarSign className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="number"
                required
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                className="w-full pr-12 pl-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">المميزات</label>
          {formData.features.map((feature, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                value={feature}
                onChange={(e) => updateFeature(index, e.target.value)}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                placeholder="أضف ميزة..."
              />
              <button
                type="button"
                onClick={() => removeFeature(index)}
                className="p-2.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addFeature}
            className="text-teal-600 hover:text-teal-700 text-sm font-medium flex items-center gap-1 mt-2"
          >
            <Plus size={16} />
            إضافة ميزة
          </button>
        </div>

        <div className="flex gap-3 pt-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="flex-1 py-3.5 bg-gradient-to-l from-teal-500 to-emerald-500 text-white rounded-xl font-semibold shadow-lg shadow-teal-200"
          >
            حفظ الباقة
          </motion.button>
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3.5 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
          >
            إلغاء
          </button>
        </div>
      </form>
    </motion.div>
  );
}

// Testimonial Form Component
interface TestimonialFormProps {
  testimonial: Testimonial | null;
  onSave: (testimonial: Testimonial) => void;
  onCancel: () => void;
}

function TestimonialForm({ testimonial, onSave, onCancel }: TestimonialFormProps) {
  const [formData, setFormData] = useState({
    name: testimonial?.name || '',
    role: testimonial?.role || '',
    content: testimonial?.content || '',
    rating: testimonial?.rating || 5,
    image: testimonial?.image || '',
  });
  const [imagePreview, setImagePreview] = useState<string>(testimonial?.image || '');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: testimonial?.id || '',
      ...formData,
      createdAt: testimonial?.createdAt || new Date().toISOString(),
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // تحويل الصورة إلى Base64
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setFormData({ ...formData, image: base64String });
        setImagePreview(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUrlChange = (url: string) => {
    setFormData({ ...formData, image: url });
    setImagePreview(url);
  };

  const removeImage = () => {
    setFormData({ ...formData, image: '' });
    setImagePreview('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-900">
          {testimonial ? 'تعديل التقييم' : 'إضافة تقييم جديد'}
        </h3>
        <button onClick={onCancel} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg">
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <User size={16} className="inline ml-1" />
              اسم المتدرب
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              placeholder="مثال: د. أحمد محمد"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">المنصب / الوظيفة</label>
            <input
              type="text"
              required
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              placeholder="مثال: طبيب أسنان - مستشفى الملك فهد"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">التقييم</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setFormData({ ...formData, rating: star })}
                className="p-1 hover:scale-110 transition-transform"
              >
                <Star
                  size={28}
                  className={star <= formData.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">رأي المتدرب</label>
          <textarea
            required
            rows={4}
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
            placeholder="اكتب رأي المتدرب هنا..."
          />
        </div>

        {/* قسم رفع الصورة */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <ImageIcon size={16} className="inline ml-1" />
            صورة التوثيق (اختياري)
          </label>
          
          {imagePreview ? (
            <div className="relative rounded-xl overflow-hidden border border-gray-200">
              <img 
                src={imagePreview} 
                alt="معاينة" 
                className="w-full h-48 object-cover"
              />
              <button
                type="button"
                onClick={removeImage}
                className="absolute top-2 left-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ) : (
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-teal-500 transition-colors">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label 
                htmlFor="image-upload"
                className="cursor-pointer"
              >
                <Upload size={40} className="mx-auto text-gray-400 mb-3" />
                <p className="text-gray-600 mb-2">اضغط لرفع صورة أو اسحب الملف هنا</p>
                <p className="text-xs text-gray-400">PNG, JPG, JPEG حتى 5MB</p>
              </label>
            </div>
          )}
          
          {/* خيار إدخال رابط الصورة */}
          <div className="mt-3">
            <p className="text-sm text-gray-500 mb-2">أو أدخل رابط الصورة:</p>
            <input
              type="url"
              value={formData.image.startsWith('data:') ? '' : formData.image}
              onChange={(e) => handleImageUrlChange(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
              placeholder="https://example.com/image.jpg"
              dir="ltr"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="flex-1 py-3.5 bg-gradient-to-l from-teal-500 to-emerald-500 text-white rounded-xl font-semibold shadow-lg shadow-teal-200"
          >
            حفظ التقييم
          </motion.button>
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3.5 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
          >
            إلغاء
          </button>
        </div>
      </form>
    </motion.div>
  );
}
