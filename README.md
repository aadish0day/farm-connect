# Farm Connect

Farm Connect is a modern web application designed to bridge the gap between farmers and buyers. It provides a direct marketplace where farmers can list their produce and buyers can negotiate offers, ensuring fair pricing and transparent transactions.

## 🚀 Features

- **Direct Marketplace:** Farmers can list products with details like quantity, unit, and pricing.
- **Offer Negotiation:** A robust system for buyers to make offers and farmers to accept, reject, or counter-offer.
- **Role-Based Dashboards:** Specialized views for both Farmers (management) and Buyers (discovery/purchasing).
- **Real-time Messaging:** Direct communication channel between parties.
- **Interactive Map:** Locate farms and products geographically.
- **Multilingual Support:** Reach a wider audience with language localization.
- **Secure Authentication:** Integrated with Supabase Auth for safe user management.

## 🛠 Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Styling:** Tailwind CSS, Framer Motion (animations), Lucide React (icons)
- **Backend/Database:** Supabase (PostgreSQL, Auth, RLS)
- **State Management:** React Context API
- **Charts:** Recharts for data visualization in dashboards

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- A Supabase account and project

## ⚙️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/aadish0day/farm-connect.git
   cd farm-connect
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Configuration:**
   Create a `.env` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Database Setup:**
   Apply the migration found in `supabase/migrations/` to your Supabase project's SQL editor to set up the necessary tables and RLS policies.

5. **Start the development server:**
   ```bash
   npm run dev
   ```

## 🐳 Docker Support

You can also run the application using Docker:

```bash
docker-compose up --build
```

## 📄 License

This project is private and for internal use.

---

Built with ❤️ to support the farming community.
