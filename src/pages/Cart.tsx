import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { ShoppingCart, Trash2, ArrowRight } from 'lucide-react';

export default function Cart() {
  const { cart, removeFromCart, clearCart, cartTotal } = useCart();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleCheckout = () => {
    alert('Checkout successful! (Demo)');
    clearCart();
    navigate('/buyer-dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4 flex items-center gap-3">
            <ShoppingCart className="w-10 h-10 text-green-600" />
            Your Cart
          </h1>
        </motion.div>

        {cart.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl shadow-sm">
            <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-6">Looks like you haven't added any products yet.</p>
            <Link 
              to="/products"
              className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
            >
              Browse Products
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="space-y-6 mb-8">
              {cart.map((item, index) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col md:flex-row justify-between items-center pb-6 border-b border-gray-100 last:border-0 last:pb-0"
                >
                  <div className="flex-1 mb-4 md:mb-0">
                    <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                    <p className="text-gray-500 text-sm">₹{item.base_price} per {item.unit}</p>
                  </div>
                  
                  <div className="flex items-center gap-8">
                    <div className="text-center">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Quantity</p>
                      <p className="font-semibold text-gray-800">{item.cartQuantity} {item.unit}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Total</p>
                      <p className="font-bold text-green-600">₹{item.base_price * item.cartQuantity}</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Remove from Cart"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <p className="text-gray-500 text-sm mb-1">Order Total</p>
                <p className="text-3xl font-bold text-gray-800">₹{cartTotal}</p>
              </div>
              <div className="flex gap-4 w-full md:w-auto">
                <button 
                  onClick={clearCart}
                  className="flex-1 md:flex-none px-6 py-3 text-gray-600 hover:bg-gray-200 bg-gray-100 rounded-lg font-semibold transition-colors"
                >
                  Clear Cart
                </button>
                <button 
                  onClick={handleCheckout}
                  className="flex-1 md:flex-none bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 font-semibold shadow-md transition-colors"
                >
                  Checkout Now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
