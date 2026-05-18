import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase, Order } from '../lib/supabase';
import { Package, Truck, CheckCircle, Clock, ArrowRight, ShoppingBag } from 'lucide-react';

export default function Orders() {
  const { profile } = useAuth();
  const { t } = useLanguage();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, [profile]);

  const fetchOrders = async () => {
    if (!profile) return;
    const { data } = await supabase
      .from('orders')
      .select('*')
      .eq(profile.role === 'farmer' ? 'farmer_id' : 'buyer_id', profile.id)
      .order('created_at', { ascending: false });
    
    if (data) setOrders(data);
    setLoading(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'placed': return <Clock className="w-5 h-5 text-blue-500" />;
      case 'confirmed': return <Package className="w-5 h-5 text-orange-500" />;
      case 'shipped': return <Truck className="w-5 h-5 text-purple-500" />;
      case 'delivered': return <CheckCircle className="w-5 h-5 text-green-500" />;
      default: return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusStep = (status: string) => {
    const steps = ['placed', 'confirmed', 'shipped', 'delivered'];
    return steps.indexOf(status);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center gap-3">
            <ShoppingBag className="w-10 h-10 text-green-600" />
            My Orders
          </h1>
          <p className="text-gray-600">Track and manage your marketplace purchases.</p>
        </motion.div>

        {loading ? (
          <div className="text-center py-12">Loading Orders...</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
            <Package className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-700">No orders found</h2>
            <p className="text-gray-500 mt-2">You haven't made any purchases yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
              >
                <div className="p-6">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <div>
                      <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Order ID</p>
                      <p className="font-mono font-bold text-gray-800">{order.id}</p>
                    </div>
                    <div className="text-right md:text-left">
                      <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Date</p>
                      <p className="text-gray-800 font-medium">{new Date(order.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Total</p>
                      <p className="text-xl font-bold text-green-600">₹{order.total_price}</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 mb-6">
                    <div className="flex items-center gap-3 mb-4">
                      {getStatusIcon(order.status)}
                      <h3 className="text-lg font-bold text-gray-800 capitalize">Status: {order.status}</h3>
                    </div>
                    
                    {/* Visual Status Bar */}
                    <div className="relative pt-2">
                      <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 rounded-full"></div>
                      <div 
                        className="absolute top-1/2 left-0 h-1 bg-green-500 -translate-y-1/2 rounded-full transition-all duration-1000"
                        style={{ width: `${(getStatusStep(order.status) / 3) * 100}%` }}
                      ></div>
                      <div className="relative flex justify-between">
                        {['Placed', 'Confirmed', 'Shipped', 'Delivered'].map((step, i) => (
                          <div key={step} className="flex flex-col items-center">
                            <div className={`w-4 h-4 rounded-full border-4 border-white shadow-sm z-10 ${i <= getStatusStep(order.status) ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                            <span className={`text-[10px] mt-2 font-bold uppercase ${i <= getStatusStep(order.status) ? 'text-green-600' : 'text-gray-400'}`}>{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center border-t border-gray-100 pt-6">
                    <div className="flex items-center gap-4 text-gray-700">
                      <Package className="w-5 h-5 text-gray-400" />
                      <span className="font-medium">{order.product_name}</span>
                    </div>
                    <button className="text-green-600 font-bold flex items-center gap-1 hover:underline text-sm">
                      View Details
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
