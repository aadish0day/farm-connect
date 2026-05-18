import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { supabase, Product, Profile } from '../lib/supabase';
import { Package, Search, Filter, ArrowUpDown, ShoppingCart } from 'lucide-react';

export default function Products() {
  const { user, profile } = useAuth();
  const { t } = useLanguage();
  const [products, setProducts] = useState<(Product & { farmer: Profile })[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Advanced Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest'); // 'newest', 'price-low', 'price-high'

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*, farmer:profiles!products_farmer_id_fkey(*)')
      .eq('status', 'available')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching products:', error);
    } else {
      setProducts(data || []);
    }
    setLoading(false);
  };

  const categories = ['all', 'Vegetables', 'Fruits', 'Grains', 'Dairy', 'Other'];

  const filteredProducts = products
    .filter((product) => {
      // Search match
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = product.name.toLowerCase().includes(searchLower) || 
                            (product.description && product.description.toLowerCase().includes(searchLower));
      
      // Category match
      const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.base_price - b.base_price;
      if (sortBy === 'price-high') return b.base_price - a.base_price;
      // 'newest' default
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4 flex items-center gap-3">
            <Package className="w-10 h-10 text-green-600" />
            {t('products')}
          </h1>

          {!user && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-blue-100 border border-blue-300 text-blue-800 p-4 rounded-lg mb-6"
            >
              <p>
                {t('login')} or {t('signup')} to make offers on products.{' '}
                <Link to="/login" className="font-semibold underline">
                  {t('login')}
                </Link>{' '}
                |{' '}
                <Link to="/signup" className="font-semibold underline">
                  {t('signup')}
                </Link>
              </p>
            </motion.div>
          )}

          {/* Search and Filters Bar */}
          <div className="bg-white p-4 rounded-xl shadow-md flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products by name or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            
            <div className="flex gap-4 md:w-auto w-full">
              <div className="relative flex-1 md:w-48">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 appearance-none bg-white outline-none cursor-pointer"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>
                      {cat === 'all' ? 'All Categories' : cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative flex-1 md:w-48">
                <ArrowUpDown className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 appearance-none bg-white outline-none cursor-pointer"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

        </motion.div>

        {loading ? (
          <p className="text-gray-600">Loading...</p>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm">
            <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
            <button 
              onClick={() => { setSearchQuery(''); setCategoryFilter('all'); }}
              className="mt-4 text-green-600 font-semibold hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} t={t} user={user} profile={profile} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ProductCard({
  product,
  index,
  t,
  user,
  profile,
}: {
  product: Product & { farmer: Profile };
  index: number;
  t: (key: string) => string;
  user: any;
  profile: any;
}) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all flex flex-col h-full"
    >
      <div className="mb-4 flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
          <span className="text-xs font-semibold px-2 py-1 bg-green-100 text-green-800 rounded-full">
            {product.category || 'Other'}
          </span>
        </div>
        <p className="text-gray-600 text-sm mb-3">{product.description}</p>
        <div className="border-t border-gray-200 pt-3">
          <p className="text-sm text-gray-600 font-medium">{t('farmerContact')}:</p>
          <Link 
            to={`/farmer/${product.farmer_id}`}
            className="text-sm text-green-600 font-bold hover:underline block mb-1"
          >
            {product.farmer.full_name}
          </Link>
          {product.farmer.phone && (
            <p className="text-sm text-gray-600">📞 {product.farmer.phone}</p>
          )}
          {product.farmer.address && (
            <p className="text-sm text-gray-600">📍 {product.farmer.address}</p>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-50 p-3 rounded-lg">
          <p className="text-xs text-gray-600 mb-1">{t('quantity')}</p>
          <p className="font-bold text-gray-800">{product.quantity} {product.unit}</p>
        </div>
        <div className="bg-green-50 p-3 rounded-lg">
          <p className="text-xs text-gray-600 mb-1">{t('basePrice')}</p>
          <p className="font-bold text-green-600">₹{product.base_price}</p>
          <p className="text-xs text-gray-600">{t('perUnit')}</p>
        </div>
      </div>
      
      <div className="mt-auto">
        {user && profile?.role === 'buyer' && (
          <div className="flex gap-2">
            <Link
              to="/buyer-dashboard"
              className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-center text-sm"
            >
              {t('makeOffer')}
            </Link>
            <button
              onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-colors font-semibold text-sm ${
                added ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              {added ? 'Added!' : 'Add to Cart'}
            </button>
          </div>
        )}
        {!user && (
          <Link
            to="/login"
            className="block w-full bg-gray-400 text-white px-4 py-3 rounded-lg hover:bg-gray-500 transition-colors font-semibold text-center"
          >
            {t('login')} to offer or buy
          </Link>
        )}
      </div>
    </motion.div>
  );
}
