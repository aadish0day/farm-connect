import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, User, Package, Star, X, Info } from 'lucide-react';

// Mock farm locations
const FARMS = [
  { id: '1', name: 'Green Valley Farm', x: 25, y: 40, rating: 4.8, produce: 'Tomatoes, Peppers', farmer: 'Demo Farmer' },
  { id: 'f2', name: 'Sunshine Organic', x: 60, y: 25, rating: 4.5, produce: 'Apples, Peaches', farmer: 'Sarah Miller' },
  { id: 'f3', name: 'Highland Grains', x: 45, y: 70, rating: 4.9, produce: 'Wheat, Basmati', farmer: 'Raj Singh' },
  { id: 'f4', name: 'Riverdale Dairy', x: 75, y: 60, rating: 4.2, produce: 'Milk, Cheese', farmer: 'Amit Kumar' },
  { id: 'f5', name: 'Hillside Orchard', x: 15, y: 80, rating: 4.7, produce: 'Grapes, Berries', farmer: 'Priya Sharma' },
];

export default function FarmMap() {
  const [selectedFarm, setSelectedFarm] = useState<typeof FARMS[0] | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center gap-3">
            <MapPin className="w-10 h-10 text-green-600" />
            Nearby Farm Map
          </h1>
          <p className="text-gray-600">Discover and browse farmers in your region. Click on a pin to view details.</p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Map Container */}
          <div className="lg:col-span-3 relative aspect-video bg-blue-50 rounded-3xl shadow-inner border-4 border-white overflow-hidden group">
            {/* Stylized SVG Map Background */}
            <svg viewBox="0 0 100 100" className="w-full h-full opacity-30">
              <path d="M10,20 Q30,10 50,30 T90,20" fill="none" stroke="#16a34a" strokeWidth="0.5" />
              <path d="M0,50 Q20,60 40,40 T80,70" fill="none" stroke="#16a34a" strokeWidth="0.5" />
              <path d="M30,0 Q40,30 20,60 T50,100" fill="none" stroke="#16a34a" strokeWidth="0.5" />
              <rect x="0" y="0" width="100" height="100" fill="url(#grid)" />
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#cbd5e1" strokeWidth="0.1" />
                </pattern>
              </defs>
            </svg>

            {/* Farm Pins */}
            {FARMS.map((farm) => (
              <motion.button
                key={farm.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.2, zIndex: 10 }}
                onClick={() => setSelectedFarm(farm)}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${farm.x}%`, top: `${farm.y}%` }}
              >
                <div className={`p-2 rounded-full shadow-lg border-2 border-white transition-colors ${selectedFarm?.id === farm.id ? 'bg-green-600 text-white' : 'bg-white text-green-600'}`}>
                  <MapPin className="w-6 h-6" />
                </div>
                {/* Tooltip on hover */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">
                  {farm.name}
                </div>
              </motion.button>
            ))}

            {/* Map Legend */}
            <div className="absolute bottom-6 left-6 bg-white/80 backdrop-blur-sm p-3 rounded-xl text-xs text-gray-600 border border-white">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                <span>Active Farm</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-400 rounded-full opacity-40"></div>
                <span>Water Source</span>
              </div>
            </div>
          </div>

          {/* Sidebar Detail Card */}
          <div className="lg:col-span-1">
            <AnimatePresence mode="wait">
              {selectedFarm ? (
                <motion.div
                  key={selectedFarm.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-2xl shadow-xl p-6 border border-green-100"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h2 className="text-xl font-bold text-gray-800">{selectedFarm.name}</h2>
                    <button onClick={() => setSelectedFarm(null)} className="p-1 hover:bg-gray-100 rounded-full">
                      <X className="w-5 h-5 text-gray-400" />
                    </button>
                  </div>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <User className="w-4 h-4 text-green-500" />
                      <span>Farmer: <span className="font-bold text-gray-800">{selectedFarm.farmer}</span></span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <Package className="w-4 h-4 text-orange-500" />
                      <span>Produce: {selectedFarm.produce}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span>Rating: <span className="font-bold text-gray-800">{selectedFarm.rating}/5.0</span></span>
                    </div>
                  </div>

                  <Link
                    to={selectedFarm.id === '1' ? `/farmer/1` : '/products'}
                    className="block w-full bg-green-600 text-white text-center py-3 rounded-xl font-bold hover:bg-green-700 transition-colors shadow-md"
                  >
                    View Storefront
                  </Link>
                </motion.div>
              ) : (
                <div className="bg-white rounded-2xl shadow-lg p-8 border border-dashed border-gray-200 text-center flex flex-col items-center justify-center h-full">
                  <Info className="w-12 h-12 text-gray-200 mb-4" />
                  <p className="text-gray-400 text-sm italic">Select a farm pin on the map to see details and contact information.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
