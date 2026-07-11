'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import BusinessCard from '@/components/business-card';
import BusinessProfileForm from '@/components/business-profile-form';

const MOCK_BUSINESSES = [
  {
    id: '1',
    name: 'TechNova Solutions',
    tagline: 'Building the future of African tech, one solution at a time.',
    category: 'Technology',
    description: 'Full-stack software development company specializing in mobile apps, web platforms, and AI solutions for enterprises across Africa.',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=300&fit=crop',
    location: 'Kigali, Rwanda',
    phone: '+250 788 123 456',
    email: 'hello@technova.rw',
    website: 'https://technova.rw',
    rating: 4.8,
    reviewCount: 124,
    services: ['Mobile Development', 'Web Development', 'AI/ML Solutions', 'Cloud Infrastructure', 'UI/UX Design'],
    featured: true,
  },
  {
    id: '2',
    name: 'GreenLeaf Health',
    tagline: 'Affordable healthcare for everyone, everywhere.',
    category: 'Healthcare',
    description: 'Network of modern clinics providing quality healthcare with telemedicine capabilities. Serving over 50,000 patients annually.',
    logo: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&h=300&fit=crop',
    location: 'Nairobi, Kenya',
    phone: '+254 722 987 654',
    email: 'info@greenleafhealth.co.ke',
    website: 'https://greenleafhealth.co.ke',
    rating: 4.6,
    reviewCount: 89,
    services: ['General Practice', 'Telemedicine', 'Lab Services', 'Pharmacy', 'Maternal Care'],
    featured: true,
  },
  {
    id: '3',
    name: 'Savanna Finance',
    tagline: 'Smart money management for the modern African.',
    category: 'Finance',
    description: 'Digital-first financial services including savings, investments, and micro-loans. Serving 200,000+ users across East Africa.',
    logo: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1556742111-a301076d9d18?w=600&h=300&fit=crop',
    location: 'Dar es Salaam, Tanzania',
    phone: '+255 754 321 098',
    email: 'support@savannafinance.tz',
    website: 'https://savannafinance.tz',
    rating: 4.4,
    reviewCount: 67,
    services: ['Savings Accounts', 'Micro-Loans', 'Investment Plans', 'Mobile Payments', 'Insurance'],
  },
  {
    id: '4',
    name: 'BrightMinds Academy',
    tagline: 'Empowering the next generation through quality education.',
    category: 'Education',
    description: 'Premium K-12 school with international curriculum, modern facilities, and a focus on STEM education and leadership development.',
    logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c8f1?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=300&fit=crop',
    location: 'Kampala, Uganda',
    phone: '+256 772 456 789',
    email: 'admissions@brightminds.ac.ug',
    website: 'https://brightminds.ac.ug',
    rating: 4.9,
    reviewCount: 203,
    services: ['Primary Education', 'Secondary Education', 'STEM Programs', 'After-School Activities', 'Summer Camps'],
  },
  {
    id: '5',
    name: 'UrbanBite Restaurant',
    tagline: 'A taste of Africa in every bite.',
    category: 'Hospitality',
    description: 'Award-winning restaurant celebrating African cuisine with a modern twist. Farm-to-table dining experience with live entertainment.',
    logo: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=300&fit=crop',
    location: 'Accra, Ghana',
    phone: '+233 20 123 4567',
    email: 'reservations@urbanbite.gh',
    website: 'https://urbanbite.gh',
    rating: 4.7,
    reviewCount: 312,
    services: ['Fine Dining', 'Catering', 'Private Events', 'Cooking Classes', 'Delivery'],
  },
  {
    id: '6',
    name: 'AfroCraft Manufacturing',
    tagline: 'Quality African-made products for global markets.',
    category: 'Manufacturing',
    description: 'ISO-certified manufacturing facility producing consumer goods with sustainable practices. Exporting to 15+ countries.',
    logo: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=300&fit=crop',
    location: 'Lagos, Nigeria',
    phone: '+234 803 456 7890',
    email: 'info@afrocraft.ng',
    website: 'https://afrocraft.ng',
    rating: 4.3,
    reviewCount: 45,
    services: ['Consumer Goods', 'Packaging', 'Private Label', 'Quality Assurance', 'Export Logistics'],
  },
  {
    id: '7',
    name: 'Harvest Gold Farms',
    tagline: 'From our farms to your table — fresh, organic, always.',
    category: 'Agriculture',
    description: 'Organic farming operation spanning 500 hectares, supplying premium produce to supermarkets and restaurants across the region.',
    logo: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=300&fit=crop',
    location: 'Arusha, Tanzania',
    phone: '+255 767 890 123',
    email: 'sales@harvestgold.tz',
    website: 'https://harvestgold.tz',
    rating: 4.5,
    reviewCount: 78,
    services: ['Organic Produce', 'Farm Tours', 'Wholesale Supply', 'Export', 'Agricultural Consulting'],
  },
  {
    id: '8',
    name: 'Skyline Construction',
    tagline: 'Building Africa\'s skyline, one project at a time.',
    category: 'Construction',
    description: 'Premier construction company with 20+ years experience in commercial, residential, and infrastructure projects across East Africa.',
    logo: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=300&fit=crop',
    location: 'Kigali, Rwanda',
    phone: '+250 783 567 890',
    email: 'projects@skyline.rw',
    website: 'https://skyline.rw',
    rating: 4.6,
    reviewCount: 56,
    services: ['Commercial Construction', 'Residential Projects', 'Infrastructure', 'Renovation', 'Project Management'],
  },
  {
    id: '9',
    name: 'LegalEase Partners',
    tagline: 'Expert legal counsel for modern businesses.',
    category: 'Professional Services',
    description: 'Full-service law firm specializing in corporate law, IP protection, and cross-border transactions for businesses operating in Africa.',
    logo: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=300&fit=crop',
    location: 'Nairobi, Kenya',
    phone: '+254 20 234 5678',
    email: 'partners@legalease.co.ke',
    website: 'https://legalease.co.ke',
    rating: 4.8,
    reviewCount: 92,
    services: ['Corporate Law', 'IP Protection', 'Contract Review', 'Dispute Resolution', 'Compliance'],
  },
  {
    id: '10',
    name: 'FreshMart Retail',
    tagline: 'Your neighborhood one-stop shop.',
    category: 'Retail',
    description: 'Modern retail chain with 15 locations offering groceries, household goods, and fresh produce at competitive prices.',
    logo: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&h=100&fit=crop',
    coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=300&fit=crop',
    location: 'Lusaka, Zambia',
    phone: '+260 977 345 678',
    email: 'info@freshmart.zm',
    website: 'https://freshmart.zm',
    rating: 4.2,
    reviewCount: 178,
    services: ['Groceries', 'Fresh Produce', 'Household Items', 'Online Ordering', 'Loyalty Program'],
  },
];

const CATEGORIES = ['All', 'Technology', 'Healthcare', 'Finance', 'Education', 'Hospitality', 'Manufacturing', 'Agriculture', 'Construction', 'Professional Services', 'Retail'];

export default function BusinessPage() {
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBusiness, setSelectedBusiness] = useState<string | null>(null);
  const [savedMessage, setSavedMessage] = useState(false);

  const filteredBusinesses = useMemo(() => {
    return MOCK_BUSINESSES.filter(biz => {
      if (search) {
        const q = search.toLowerCase();
        if (!biz.name.toLowerCase().includes(q) && !biz.description.toLowerCase().includes(q) && !biz.location.toLowerCase().includes(q)) {
          return false;
        }
      }
      if (selectedCategory !== 'All' && biz.category !== selectedCategory) return false;
      return true;
    });
  }, [search, selectedCategory]);

  const handleViewBusiness = (id: string) => {
    setSelectedBusiness(selectedBusiness === id ? null : id);
  };

  const handleSaveProfile = (data: any) => {
    console.log('Business profile saved:', data);
    setShowForm(false);
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 4000);
  };

  const selectedBiz = selectedBusiness ? MOCK_BUSINESSES.find(b => b.id === selectedBusiness) : null;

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
            <Link href="/investments" className="text-sm font-medium text-gray-500 hover:text-green-600 px-3 py-2 rounded-lg hover:bg-green-50 transition-colors">
              Investments
            </Link>
            <Link href="/poster/dashboard" className="text-sm font-medium text-gray-500 hover:text-green-600 px-3 py-2 rounded-lg hover:bg-green-50 transition-colors">
              Post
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
              Business Directory
            </h1>
            <p className="text-gray-500 text-lg mb-8">
              Discover amazing businesses across Africa. Profile your own business and reach thousands of potential customers.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => setShowForm(!showForm)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-green-600 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-green-700 transition-all shadow-lg shadow-green-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                {showForm ? 'Close Form' : 'Profile Your Business'}
              </button>
              <div className="relative w-full sm:w-96">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search businesses..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-green-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent shadow-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Saved Message */}
        {savedMessage && (
          <div className="mb-6 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm font-semibold animate-scale-in">
            <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Business profile saved successfully! (Demo — data is stored locally)
          </div>
        )}

        {/* Profile Form */}
        {showForm && (
          <div className="mb-8 animate-fade-in-up">
            <BusinessProfileForm
              onSave={handleSaveProfile}
              onCancel={() => setShowForm(false)}
            />
          </div>
        )}

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-green-600 text-white shadow-sm shadow-green-200'
                  : 'bg-white text-gray-600 border border-green-200 hover:border-green-400 hover:bg-green-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Business Grid + Detail */}
        <div className="flex gap-8">
          <div className={`flex-1 min-w-0 ${selectedBiz ? 'lg:w-1/2' : ''}`}>
            {filteredBusinesses.length === 0 ? (
              <div className="text-center py-20 bg-white border border-green-100 rounded-2xl">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">No businesses found</h3>
                <p className="text-sm text-gray-400">Try adjusting your search or category filter</p>
              </div>
            ) : (
              <div className={`grid gap-6 ${selectedBiz ? 'sm:grid-cols-1' : 'sm:grid-cols-2 xl:grid-cols-3'}`}>
                {filteredBusinesses.map((business) => (
                  <BusinessCard key={business.id} business={business} onView={handleViewBusiness} />
                ))}
              </div>
            )}
          </div>

          {/* Business Detail Sidebar */}
          {selectedBiz && (
            <div className="hidden lg:block w-96 flex-shrink-0">
              <div className="sticky top-20 bg-white border border-green-100 rounded-2xl overflow-hidden animate-slide-in-right">
                <div className="relative h-40">
                  <img src={selectedBiz.coverImage} alt={selectedBiz.name} className="w-full h-full object-cover" />
                  <button
                    onClick={() => setSelectedBusiness(null)}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-gray-600 hover:bg-white transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="p-5 -mt-8 relative">
                  <div className="flex items-end gap-3 mb-4">
                    <img src={selectedBiz.logo} alt={selectedBiz.name} className="w-14 h-14 rounded-xl border-4 border-white shadow-md object-cover" />
                    <div>
                      <h2 className="font-bold text-xl text-gray-900">{selectedBiz.name}</h2>
                      <p className="text-xs text-gray-400">{selectedBiz.location}</p>
                    </div>
                  </div>

                  <p className="text-sm text-gray-500 leading-relaxed mb-4">{selectedBiz.description}</p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg key={star} className={`w-4 h-4 ${star <= Math.round(selectedBiz.rating) ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-gray-500">{selectedBiz.rating} ({selectedBiz.reviewCount})</span>
                  </div>

                  {/* Services */}
                  <div className="mb-4">
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Services</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedBiz.services.map((service) => (
                        <span key={service} className="px-2.5 py-1 rounded-lg bg-green-50 text-xs font-semibold text-green-700 border border-green-200">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Contact */}
                  <div className="space-y-2 mb-4">
                    <a href={`tel:${selectedBiz.phone}`} className="flex items-center gap-2 text-sm text-gray-600 hover:text-green-600 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                      </svg>
                      {selectedBiz.phone}
                    </a>
                    <a href={`mailto:${selectedBiz.email}`} className="flex items-center gap-2 text-sm text-gray-600 hover:text-green-600 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                      {selectedBiz.email}
                    </a>
                    <a href={selectedBiz.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-600 hover:text-green-600 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                      </svg>
                      {selectedBiz.website}
                    </a>
                  </div>

                  <button className="w-full py-2.5 rounded-xl bg-green-600 text-white text-sm font-bold hover:bg-green-700 transition-all shadow-sm shadow-green-200">
                    Start a Conversation
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
