# ByteLabs — Logistics OS

ByteLabs is a modern, responsive, and robust Logistics Operating System. It provides a full B2B/B2C SaaS experience for freight forwarders and PO Box services.

## Tech Stack
- **Frontend Framework:** React + Vite
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Charts:** Recharts
- **Database / Auth:** Supabase (PostgreSQL)

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- A Supabase Project

### Installation

1. Clone this repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Create a `.env` file in the root directory and add your Supabase credentials.
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Key Modules
- **Operations & Profit**: Real-time KPI dashboard, dynamic execution breakdown, shipment tracking stepper.
- **Quotes**: Interactive quoting engine with margin validation.
- **Documents**: Automated document generation (HBL, AWB, Delivery Orders) directly integrated with operations.
- **Invoices**: Seamless billing cycles from finalized operations.

## Security Practices
- Environment variables (`.env`) are strictly ignored in git via `.gitignore`.
- Database access is secured via **Supabase Row Level Security (RLS)** to protect client data.
- User data isolated by `company_id` for multi-tenant SaaS architecture.

## Deployment
This project is fully ready for deployment on platforms like **Vercel** or **Netlify**. Ensure that you input your `.env` variables into the project settings on your hosting platform before deploying.
