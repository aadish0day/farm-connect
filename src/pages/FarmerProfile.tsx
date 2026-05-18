import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase, Profile, Product, Review } from '../lib/supabase';
import { User, MapPin, Star, Calendar, MessageSquare, Package, Phone } from 'lucide-react';

export default function FarmerProfile() {
  const { id } = useParams();
  const [farmer, setFarmer] = useState<Profile | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFarmerData();
  }, [id]);

  const fetchFarmerData = async () => {
    // In our static mock, we'll just show the same farmer for any ID
    const { data: profileData } = await supabase.from('profiles').select('*').eq('id', id).single();
    const { data: productData } = await supabase.from('products').select('*').eq('farmer_id', id);
    const { data: reviewData } = await supabase.from('reviews').select('*').eq('farmer_id', id);

    if (profileData) setFarmer(profileData);
    if (productData) setProducts(productData);
    if (reviewData) setReviews(reviewData);
    setLoading(false);
  };

  if (loading) return <div className="p-8 text-center">Loading Profile...</div>;
  if (!farmer) return <div className="p-8 text-center text-red-500">Farmer not found.</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-5xl">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8"
        >
          <div className="h-32 bg-gradient-to-r from-green-500 to-emerald-600"></div>
          <div className="px-8 pb-8">
            <div className="relative flex flex-col md:flex-row items-center md:items-end gap-6 -mt-12">
              <div className="w-32 h-32 bg-white rounded-2xl shadow-lg border-4 border-white flex items-center justify-center text-green-600 overflow-hidden">
                <User className="w-16 h-16" />
              </div>
              <div className="flex-1 text-center md:text-left mb-2">
                <h1 className="text-3xl font-bold text-gray-800">{farmer.full_name}</h1>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-2 text-gray-600">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{farmer.address}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">Joined {farmer.joined_date}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <Link to="/messages" className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition-colors flex items-center gap-2 shadow-md">
                  <MessageSquare className="w-4 h-4" />
                  Contact
                </Link>
              </div>
            </div>
            
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-gray-100">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-800">{farmer.rating}</p>
                <div className="flex justify-center text-yellow-400 my-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3 h-3 ${i < Math.floor(farmer.rating || 0) ? 'fill-current' : 'text-gray-300'}`} />
                  ))}
                </div>
                <p className="text-xs text-gray-500 uppercase">Average Rating</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-800">{farmer.total_reviews}</p>
                <p className="text-xs text-gray-500 uppercase mt-1">Total Reviews</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-800">{products.length}</p>
                <p className="text-xs text-gray-500 uppercase mt-1">Active Listings</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-800">100%</p>
                <p className="text-xs text-gray-500 uppercase mt-1">Response Rate</p>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-lg font-bold text-gray-800 mb-3">About the Farmer</h2>
              <p className="text-gray-600 leading-relaxed">{farmer.bio}</p>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Active Listings */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Package className="w-6 h-6 text-green-600" />
              Active Listings
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {products.map((product) => (
                <Link to="/products" key={product.id}>
                  <motion.div 
                    whileHover={{ y: -5 }}
                    className="bg-white p-6 rounded-xl shadow-md border border-gray-100"
                  >
                    <h3 className="font-bold text-gray-800 mb-1">{product.name}</h3>
                    <p className="text-xs text-gray-500 mb-4">{product.category}</p>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wider">Price</p>
                        <p className="text-lg font-bold text-green-600">₹{product.base_price}/{product.unit}</p>
                      </div>
                      <span className="text-xs px-2 py-1 bg-green-50 text-green-700 rounded-md font-medium">Available</span>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>

          {/* Reviews Sidebar */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Star className="w-6 h-6 text-yellow-400" />
              Latest Reviews
            </h2>
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-bold text-gray-800 text-sm">{review.buyer_name}</p>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-2 h-2 ${i < review.rating ? 'fill-current' : 'text-gray-200'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 text-xs italic leading-relaxed">"{review.comment}"</p>
                  <p className="text-[10px] text-gray-400 mt-2">{new Date(review.created_at).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
