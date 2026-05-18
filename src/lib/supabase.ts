// Static mock data and types
export type Profile = {
  id: string;
  email: string;
  full_name: string;
  role: 'farmer' | 'buyer';
  phone?: string;
  address?: string;
  bio?: string;
  rating?: number;
  total_reviews?: number;
  joined_date?: string;
  created_at: string;
  updated_at: string;
};

export type Product = {
  id: string;
  farmer_id: string;
  name: string;
  category: 'Vegetables' | 'Fruits' | 'Grains' | 'Dairy' | 'Other';
  description?: string;
  quantity: number;
  unit: string;
  base_price: number;
  minimum_price: number;
  status: 'available' | 'sold' | 'unavailable';
  created_at: string;
  updated_at: string;
};

export type Offer = {
  id: string;
  product_id: string;
  buyer_id: string;
  farmer_id: string;
  offer_price: number;
  quantity: number;
  status: 'pending' | 'accepted' | 'rejected' | 'countered';
  counter_price?: number;
  message?: string;
  response_message?: string;
  created_at: string;
  updated_at: string;
};

export type Message = {
  id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  created_at: string;
};

export type Review = {
  id: string;
  farmer_id: string;
  buyer_id: string;
  buyer_name: string;
  rating: number;
  comment: string;
  created_at: string;
};

export type Order = {
  id: string;
  buyer_id: string;
  farmer_id: string;
  product_name: string;
  total_price: number;
  status: 'placed' | 'confirmed' | 'shipped' | 'delivered';
  created_at: string;
};

const MOCK_PROFILE: Profile = {
  id: '1',
  email: 'demo@example.com',
  full_name: 'Demo Farmer',
  role: 'farmer',
  phone: '123-456-7890',
  address: 'Green Farm, Punjab',
  bio: 'Dedicated to organic farming for over 15 years. Specializing in tomatoes and seasonal vegetables.',
  rating: 4.8,
  total_reviews: 124,
  joined_date: 'March 2024',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

const MOCK_BUYER: Profile = {
  id: '2',
  email: 'buyer@example.com',
  full_name: 'Demo Buyer',
  role: 'buyer',
  phone: '987-654-3210',
  address: 'City Market, Delhi',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

// Mock data
export const MOCK_PRODUCTS: any[] = [
  {
    id: '1',
    farmer_id: '1',
    name: 'Organic Tomatoes',
    category: 'Vegetables',
    description: 'Fresh organic tomatoes from the valley.',
    quantity: 100,
    unit: 'kg',
    base_price: 50,
    minimum_price: 40,
    status: 'available',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    farmer: MOCK_PROFILE
  },
  {
    id: '2',
    farmer_id: '1',
    name: 'Sweet Potatoes',
    category: 'Vegetables',
    description: 'Naturally grown sweet potatoes.',
    quantity: 200,
    unit: 'kg',
    base_price: 30,
    minimum_price: 25,
    status: 'available',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    farmer: MOCK_PROFILE
  },
  {
    id: '3',
    farmer_id: '1',
    name: 'Premium Basmati Rice',
    category: 'Grains',
    description: 'Long grain aromatic basmati rice.',
    quantity: 50,
    unit: 'quintal',
    base_price: 4500,
    minimum_price: 4200,
    status: 'available',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    farmer: MOCK_PROFILE
  },
  {
    id: '4',
    farmer_id: '1',
    name: 'Fresh Apples',
    category: 'Fruits',
    description: 'Crisp and sweet farm-fresh apples.',
    quantity: 500,
    unit: 'kg',
    base_price: 120,
    minimum_price: 100,
    status: 'available',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    farmer: MOCK_PROFILE
  }
];

export const MOCK_OFFERS: any[] = [
  {
    id: '1',
    product_id: '1',
    buyer_id: '2',
    farmer_id: '1',
    offer_price: 45,
    quantity: 50,
    status: 'pending',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    product: MOCK_PRODUCTS[0],
    buyer: MOCK_BUYER
  }
];

export const MOCK_MESSAGES: Message[] = [
  {
    id: '1',
    sender_id: '2',
    receiver_id: '1',
    content: 'Hello! I am interested in your Organic Tomatoes. Is the price negotiable for bulk orders?',
    created_at: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: '2',
    sender_id: '1',
    receiver_id: '2',
    content: 'Yes, for orders over 50kg, I can offer a 10% discount.',
    created_at: new Date(Date.now() - 1800000).toISOString(),
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: '1',
    farmer_id: '1',
    buyer_id: '2',
    buyer_name: 'John Doe',
    rating: 5,
    comment: 'Great quality produce and very professional negotiation!',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: '2',
    farmer_id: '1',
    buyer_id: '3',
    buyer_name: 'Jane Smith',
    rating: 4,
    comment: 'Tomatoes were very fresh. Delivery was slightly delayed but worth the wait.',
    created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    buyer_id: '2',
    farmer_id: '1',
    product_name: 'Organic Tomatoes',
    total_price: 2250,
    status: 'shipped',
    created_at: new Date(Date.now() - 86400000).toISOString(),
  }
];

// Helper to create a promise-like chain
const createMockChain = (data: any) => {
  const chain = {
    eq: () => createMockChain(data),
    order: () => createMockChain(data),
    single: () => createMockChain(data[0] || null),
    maybeSingle: () => createMockChain(data[0] || null),
    select: () => createMockChain(data),
    update: () => createMockChain(data),
    insert: (newData: any) => {
      if (Array.isArray(data)) data.push(newData);
      return createMockChain(newData);
    },
    delete: () => createMockChain(data),
    // Make it thenable so 'await' works
    then: (resolve: any) => resolve({ data, error: null }),
    catch: (reject: any) => reject({ data: null, error: 'Mock error' }),
  };
  return chain as any;
};

export const supabase = {
  from: (table: string) => {
    let data = table === 'products' ? MOCK_PRODUCTS : 
               table === 'offers' ? MOCK_OFFERS : 
               table === 'messages' ? MOCK_MESSAGES : 
               table === 'reviews' ? MOCK_REVIEWS : 
               table === 'orders' ? MOCK_ORDERS : [];
    if (table === 'profiles') data = [MOCK_PROFILE, MOCK_BUYER];
    return createMockChain(data);
  },
  auth: {
    getSession: async () => ({ data: { session: null }, error: null }),
    getUser: async () => ({ data: { user: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    signUp: async () => ({ data: { user: { id: '1' } }, error: null }),
    signInWithPassword: async () => ({ data: { user: { id: '1' } }, error: null }),
    signOut: async () => ({ error: null }),
  }
} as any;
