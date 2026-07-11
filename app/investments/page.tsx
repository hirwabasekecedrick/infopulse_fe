'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import InvestmentCard from '@/components/investment-card';
import InvestmentFilters, { type FilterState } from '@/components/investment-filters';

const MOCK_INVESTMENTS = [
  {
    id: '1',
    title: 'Green Valley Residential Complex',
    category: 'Real Estate',
    summary: 'A premium 200-unit residential development in the heart of the city. Sustainable design with solar panels, green spaces, and modern amenities. Strong projected returns for early investors.',
    minInvestment: 50000,
    maxInvestment: 500000,
    location: 'Kigali',
    status: 'Open' as const,
    roi: '18-24%',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop',
    featured: true,
  },
  {
    id: '2',
    title: 'AgriTech Smart Farming Platform',
    category: 'Technology',
    summary: 'AI-powered precision agriculture platform helping farmers optimize crop yields. Currently operating in 5 countries with 10,000+ active users and growing 30% month-over-month.',
    minInvestment: 25000,
    maxInvestment: 250000,
    location: 'Nairobi',
    status: 'Open' as const,
    roi: '25-35%',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&h=400&fit=crop',
    featured: true,
  },
  {
    id: '3',
    title: 'Solar Energy Farm Expansion',
    category: 'Energy',
    summary: 'Expanding existing 5MW solar farm to 20MW capacity. Long-term power purchase agreements already secured with national utility. Stable, inflation-hedged returns.',
    minInvestment: 100000,
    maxInvestment: 1000000,
    location: 'Arusha',
    status: 'Closing Soon' as const,
    roi: '12-16%',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&h=400&fit=crop',
  },
  {
    id: '4',
    title: 'Organic Coffee Export Business',
    category: 'Agriculture',
    summary: 'Fair-trade certified organic coffee farm with direct European buyer relationships. 500 hectares of prime arabica growing land with expansion potential.',
    minInvestment: 30000,
    maxInvestment: 200000,
    location: 'Kampala',
    status: 'Open' as const,
    roi: '20-30%',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&h=400&fit=crop',
  },
  {
    id: '5',
    title: 'Digital Health Clinic Chain',
    category: 'Healthcare',
    summary: 'Network of tech-enabled walk-in clinics providing affordable healthcare. 12 locations operational, seeking Series A to expand to 50 locations across East Africa.',
    minInvestment: 75000,
    maxInvestment: 750000,
    location: 'Dar es Salaam',
    status: 'Open' as const,
    roi: '22-28%',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&h=400&fit=crop',
  },
  {
    id: '6',
    title: 'TechHub Co-Working Spaces',
    category: 'Real Estate',
    summary: 'Premium co-working and innovation spaces in growing tech ecosystems. Membership model with 85% occupancy rate and corporate partnerships.',
    minInvestment: 40000,
    maxInvestment: 300000,
    location: 'Kigali',
    status: 'Open' as const,
    roi: '15-20%',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop',
  },
  {
    id: '7',
    title: 'EduTech Learning Platform',
    category: 'Education',
    summary: 'Online learning platform serving 50,000+ students across Africa. Gamified curriculum aligned with national education standards. Seeking growth capital for content expansion.',
    minInvestment: 20000,
    maxInvestment: 150000,
    location: 'Lagos',
    status: 'Open' as const,
    roi: '30-40%',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop',
  },
  {
    id: '8',
    title: 'Boutique Eco-Resort',
    category: 'Tourism',
    summary: 'Luxury 30-room eco-resort on pristine lakefront property. Already generating revenue with 4.8-star TripAdvisor rating. Expanding with conference facilities.',
    minInvestment: 150000,
    maxInvestment: 800000,
    location: 'Zanzibar',
    status: 'Closing Soon' as const,
    roi: '14-18%',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop',
  },
  {
    id: '9',
    title: 'Micro-Finance Digital Wallet',
    category: 'Finance',
    summary: 'Mobile-first financial services platform targeting unbanked populations. 200,000+ active users, processing $5M monthly in transactions with strong unit economics.',
    minInvestment: 50000,
    maxInvestment: 400000,
    location: 'Nairobi',
    status: 'Open' as const,
    roi: '25-35%',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
  },
  {
    id: '10',
    title: 'Smart Manufacturing Plant',
    category: 'Manufacturing',
    summary: 'IoT-enabled consumer goods manufacturing facility. Automated production lines with 40% cost advantage. Supplying major regional retail chains.',
    minInvestment: 200000,
    maxInvestment: 1500000,
    location: 'Addis Ababa',
    status: 'Coming Soon' as const,
    roi: '16-22%',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop',
  },
  {
    id: '11',
    title: 'Fashion Retail Chain Expansion',
    category: 'Retail',
    summary: 'Fast-growing African fashion brand with 8 retail outlets. Plans to open 20 more locations. Strong social media following and celebrity endorsements.',
    minInvestment: 35000,
    maxInvestment: 250000,
    location: 'Accra',
    status: 'Open' as const,
    roi: '20-28%',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop',
  },
  {
    id: '12',
    title: 'Water Purification Initiative',
    category: 'Technology',
    summary: 'Solar-powered water purification units serving rural communities. Social impact investment with government subsidy backing and CSR partnerships.',
    minInvestment: 15000,
    maxInvestment: 100000,
    location: 'Mombasa',
    status: 'Coming Soon' as const,
    roi: '8-12%',
    image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=600&h=400&fit=crop',
  },
];

export default function InvestmentsPage() {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: 'All',
    status: 'All',
    minBudget: '',
    maxBudget: '',
  });

  const filteredInvestments = useMemo(() => {
    return MOCK_INVESTMENTS.filter(inv => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (!inv.title.toLowerCase().includes(q) && !inv.summary.toLowerCase().includes(q) && !inv.location.toLowerCase().includes(q)) {
          return false;
        }
      }
      if (filters.category !== 'All' && inv.category !== filters.category) return false;
      if (filters.status !== 'All' && inv.status !== filters.status) return false;
      if (filters.minBudget && inv.maxInvestment < Number(filters.minBudget)) return false;
      if (filters.maxBudget && inv.minInvestment > Number(filters.maxBudget)) return false;
      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
              <svg className="w-4.5 h-4.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-bold text-lg text-gray-900">InfoPulse</span>
          </Link>
          <nav className="flex items-center gap-2">
            <Link href="/" className="text-sm font-medium text-gray-500 hover:text-green-600 px-3 py-2 rounded-lg hover:bg-green-50 transition-colors">
              Home
            </Link>
            <Link href="/poster/dashboard" className="text-sm font-medium text-gray-500 hover:text-green-600 px-3 py-2 rounded-lg hover:bg-green-50 transition-colors">
              Post
            </Link>
            <Link href="/business" className="text-sm font-medium text-gray-500 hover:text-green-600 px-3 py-2 rounded-lg hover:bg-green-50 transition-colors">
              Business
            </Link>
            <Link href="/auth" className="text-sm font-semibold bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition-colors shadow-sm shadow-green-200">
              Sign In
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-green-50 to-gray-50 border-b border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
              Investment Opportunities
            </h1>
            <p className="text-gray-500 text-lg mb-8">
              Discover high-potential investments across Africa. Filter by category, budget, and location to find your perfect opportunity.
            </p>
            <div className="flex items-center justify-center gap-4 text-sm">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-green-200">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                <span className="font-semibold text-gray-700">{MOCK_INVESTMENTS.filter(i => i.status === 'Open').length} Open</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-amber-200">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <span className="font-semibold text-gray-700">{MOCK_INVESTMENTS.filter(i => i.status === 'Closing Soon').length} Closing Soon</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200">
                <span className="w-2 h-2 rounded-full bg-gray-400" />
                <span className="font-semibold text-gray-700">{MOCK_INVESTMENTS.filter(i => i.status === 'Coming Soon').length} Coming Soon</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-8">
          <InvestmentFilters
            filters={filters}
            onFilterChange={setFilters}
            resultCount={filteredInvestments.length}
          />

          <div className="flex-1 min-w-0">
            {filteredInvestments.length === 0 ? (
              <div className="text-center py-20 bg-white border border-green-100 rounded-2xl">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">No investments found</h3>
                <p className="text-sm text-gray-400 mb-4">Try adjusting your filters or search terms</p>
                <button
                  onClick={() => setFilters({ search: '', category: 'All', status: 'All', minBudget: '', maxBudget: '' })}
                  className="px-5 py-2 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredInvestments.map((investment) => (
                  <InvestmentCard key={investment.id} investment={investment} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
