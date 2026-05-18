import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { Sprout, Menu, X, LogOut, Languages, Bell, ShoppingCart, MessageSquare, ShoppingBag, Map as MapIcon } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { user, profile, signOut } = useAuth();
  const { t, toggleLanguage, language } = useLanguage();
  const { cart } = useCart();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // Mock notifications
  const notifications = [
    { id: 1, text: 'New offer on Organic Tomatoes!', time: '2 mins ago', unread: true },
    { id: 2, text: 'Demo Buyer accepted your counter offer.', time: '1 hour ago', unread: false },
    { id: 3, text: 'Weather Alert: Rain expected tomorrow.', time: '3 hours ago', unread: false }
  ];

  const unreadCount = notifications.filter(n => n.unread).length;
  const cartItemCount = cart.length;

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-green-600">
            <Sprout className="w-8 h-8" />
            <span>{t('appName')}</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className="text-gray-700 hover:text-green-600 transition-colors font-medium"
            >
              {t('home')}
            </Link>
            <Link
              to="/products"
              className="text-gray-700 hover:text-green-600 transition-colors font-medium"
            >
              {t('products')}
            </Link>

            <Link
              to="/map"
              className="text-gray-700 hover:text-green-600 transition-colors font-medium flex items-center gap-1"
            >
              <MapIcon className="w-4 h-4" />
              Nearby Map
            </Link>

            {user && (
              <Link
                to="/messages"
                className="text-gray-700 hover:text-green-600 transition-colors font-medium flex items-center gap-1"
              >
                <MessageSquare className="w-4 h-4" />
                Messages
              </Link>
            )}

            {user && (
              <Link
                to="/orders"
                className="text-gray-700 hover:text-green-600 transition-colors font-medium flex items-center gap-1"
              >
                <ShoppingBag className="w-4 h-4" />
                Orders
              </Link>
            )}

            {user && profile && (
              <Link
                to={profile.role === 'farmer' ? '/farmer-dashboard' : '/buyer-dashboard'}
                className="text-gray-700 hover:text-green-600 transition-colors font-medium"
              >
                {t('dashboard')}
              </Link>
            )}

            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-2 text-gray-700 hover:text-green-600 transition-colors font-medium"
              title="Toggle Language"
            >
              <Languages className="w-5 h-5" />
              <span className="text-sm">{language === 'en' ? 'EN' : 'हि'}</span>
            </button>

            {user ? (
              <div className="flex items-center gap-4">
                {/* Shopping Cart (Buyers Only) */}
                {profile?.role === 'buyer' && (
                  <Link
                    to="/cart"
                    className="relative p-2 text-gray-600 hover:text-green-600 transition-colors"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    {cartItemCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-green-600 text-white text-xs font-bold rounded-full">
                        {cartItemCount}
                      </span>
                    )}
                  </Link>
                )}

                {/* Notifications Dropdown */}
                <div className="relative">
                  <button 
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="relative p-2 text-gray-600 hover:text-green-600 transition-colors focus:outline-none"
                  >
                    <Bell className="w-5 h-5" />
                    {unreadCount > 0 && (
                      <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                    )}
                  </button>

                  <AnimatePresence>
                    {showNotifications && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                      >
                        <div className="p-3 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                          <span className="font-semibold text-gray-700">Notifications</span>
                          <span className="text-xs text-green-600 cursor-pointer hover:underline">Mark all read</span>
                        </div>
                        <div className="max-h-64 overflow-y-auto">
                          {notifications.map(notif => (
                            <div key={notif.id} className={`p-3 border-b border-gray-50 hover:bg-gray-50 cursor-pointer ${notif.unread ? 'bg-green-50/30' : ''}`}>
                              <p className={`text-sm ${notif.unread ? 'text-gray-800 font-medium' : 'text-gray-600'}`}>{notif.text}</p>
                              <span className="text-xs text-gray-400 mt-1 block">{notif.time}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <span className="text-gray-600 text-sm">
                  {profile?.full_name} ({t(profile?.role || '')})
                </span>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSignOut}
                  className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  {t('logout')}
                </motion.button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link
                  to="/login"
                  className="text-green-600 hover:text-green-700 transition-colors font-medium"
                >
                  {t('login')}
                </Link>
                <Link
                  to="/signup"
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  {t('signup')}
                </Link>
              </div>
            )}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-green-600 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 space-y-4 border-t border-gray-200"
          >
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-gray-700 hover:text-green-600 transition-colors font-medium"
            >
              {t('home')}
            </Link>
            <Link
              to="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-gray-700 hover:text-green-600 transition-colors font-medium"
            >
              {t('products')}
            </Link>

            <Link
              to="/map"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-gray-700 hover:text-green-600 transition-colors font-medium"
            >
              Nearby Map
            </Link>

            {user && (
              <Link
                to="/messages"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-gray-700 hover:text-green-600 transition-colors font-medium"
              >
                Messages
              </Link>
            )}

            {user && (
              <Link
                to="/orders"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-gray-700 hover:text-green-600 transition-colors font-medium"
              >
                Orders
              </Link>
            )}

            {user && profile && (
              <Link
                to={profile.role === 'farmer' ? '/farmer-dashboard' : '/buyer-dashboard'}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-gray-700 hover:text-green-600 transition-colors font-medium"
              >
                {t('dashboard')}
              </Link>
            )}

            <button
              onClick={() => {
                toggleLanguage();
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 text-gray-700 hover:text-green-600 transition-colors font-medium"
            >
              <Languages className="w-5 h-5" />
              <span>{language === 'en' ? 'Switch to Hindi' : 'अंग्रेजी में बदलें'}</span>
            </button>

            {user ? (
              <div className="space-y-2 pt-2 border-t border-gray-200">
                {profile?.role === 'buyer' && (
                  <Link
                    to="/cart"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 py-2"
                  >
                    <ShoppingCart className="w-5 h-5 text-gray-600" />
                    <span className="text-gray-700 font-medium">Cart ({cartItemCount})</span>
                  </Link>
                )}
                <div className="flex items-center gap-2 py-2">
                  <Bell className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700 font-medium">Notifications ({unreadCount})</span>
                </div>
                <p className="text-gray-600 text-sm">
                  {profile?.full_name} ({t(profile?.role || '')})
                </p>
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors w-full justify-center"
                >
                  <LogOut className="w-4 h-4" />
                  {t('logout')}
                </button>
              </div>
            ) : (
              <div className="space-y-2 pt-2 border-t border-gray-200">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-center text-green-600 hover:text-green-700 transition-colors font-medium"
                >
                  {t('login')}
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-center bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  {t('signup')}
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </nav>
  );
}
