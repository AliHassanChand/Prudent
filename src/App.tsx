/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Home, 
  HeartHandshake, 
  Compass, 
  Users, 
  Award, 
  TrendingUp, 
  ChevronDown, 
  ArrowRight, 
  Search, 
  Calendar, 
  MapPin, 
  Mail, 
  Phone, 
  Menu, 
  X, 
  Star, 
  MessageSquare, 
  Filter, 
  Check,
  CheckCircle,
  ExternalLink,
  Lock,
  ArrowDownToLine,
  Building
} from 'lucide-react';

import { SERVICES, PROPERTIES, TESTIMONIALS, INITIAL_NEWS } from './data';
import { Property, Service, NewsArticle } from './types';
import ConsultationModal from './components/ConsultationModal';
import ServiceDetailModal from './components/ServiceDetailModal';
import AdminNewsPanel from './components/AdminNewsPanel';

export default function App() {
  // Navigation & Dropdowns
  const [isScrolled, setIsScrolled] = useState(false);
  const [navbarDropdown, setNavbarDropdown] = useState<'rent' | 'services' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Search state inside Hero
  const [searchSector, setSearchSector] = useState<'All' | 'Rent' | 'Investment' | 'Managed'>('All');
  const [searchLocation, setSearchLocation] = useState('All Locations');
  const [searchBedrooms, setSearchBedrooms] = useState('Any');

  // Filter state for Property Gallery section
  const [propertyFilter, setPropertyFilter] = useState<'All' | 'Rent' | 'Investment' | 'Managed'>('All');

  // Interactive Modals and Panels
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);

  // Local state for dynamic News and database updates (Simulation of form_data PHP select/insert)
  const [newsFeed, setNewsFeed] = useState<NewsArticle[]>(INITIAL_NEWS);

  // Newsletter subscription simulation
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Property search results state (For Hero Quick Response)
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [searchResultsCount, setSearchResultsCount] = useState(0);

  // View active property detail state
  const [inspectionProperty, setInspectionProperty] = useState<Property | null>(null);

  // View active article detail state
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  // Scroll detect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle addition of simulated news items (PHP form_data replacement)
  const handleAddNewArticle = (newArticle: Omit<NewsArticle, 'id' | 'date'>) => {
    const formatted: NewsArticle = {
      ...newArticle,
      id: `news-${Date.now()}`,
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      })
    };
    setNewsFeed(prev => [formatted, ...prev]);
  };

  // Perform search based on user parameters in Hero card
  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const matches = PROPERTIES.filter(p => {
      const matchSector = searchSector === 'All' || p.type === searchSector;
      const matchLoc = searchLocation === 'All Locations' || p.address.toLowerCase().includes(searchLocation.toLowerCase());
      const matchBeds = searchBedrooms === 'Any' || p.bedrooms.toString() === searchBedrooms;
      return matchSector && matchLoc && matchBeds;
    });
    setSearchResultsCount(matches.length);
    setShowSearchResults(true);
  };

  // Helper for dynamic icons
  const renderIcon = (iconName: string, className: string = "h-6 w-6") => {
    switch (iconName) {
      case 'Home': return <Home className={className} />;
      case 'Shield': return <Shield className={className} />;
      case 'Users': return <Users className={className} />;
      case 'Award': return <Award className={className} />;
      case 'Compass': return <Compass className={className} />;
      case 'TrendingUp': return <TrendingUp className={className} />;
      default: return <Home className={className} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] font-sans text-slate-350 antialiased selection:bg-accent-gold/25 selection:text-white leading-normal">
      
      {/* ==================== STICKY NAV BAR ==================== */}
      <nav 
        id="main-nav-bar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-3.5 px-6 md:px-12 ${
          isScrolled 
            ? 'glass-card shadow-lg shadow-black/40 border-b border-white/5' 
            : 'bg-[#030712]/90 backdrop-blur-sm border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <a id="brand-logo" href="#" className="flex flex-col select-none group">
            <span className="font-display text-lg md:text-xl font-extrabold tracking-[0.25em] transition-colors duration-250 text-white">
              PRUDENT
            </span>
            <span className="font-mono text-[9px] tracking-[0.42em] text-[#C8A96B] font-medium uppercase -mt-0.5">
              Asset Management
            </span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-8 text-[13px] font-medium">
            <a 
              id="nav-link-home" 
              href="#" 
              className="hover:text-accent-gold transition-colors duration-200 text-slate-300"
            >
              Home
            </a>
            
            <a 
              id="nav-link-landlords" 
              href="#why-choose-us" 
              className="hover:text-accent-gold transition-colors duration-200 text-slate-300"
            >
              Landlords
            </a>

            {/* Rent Dropdown */}
            <div 
              id="nav-dropdown-rent-parent"
              className="relative"
              onMouseEnter={() => setNavbarDropdown('rent')}
              onMouseLeave={() => setNavbarDropdown(null)}
            >
              <button 
                id="nav-dropdown-rent-trigger"
                className="flex items-center gap-1 hover:text-accent-gold transition-colors duration-200 focus:outline-none text-slate-300"
              >
                <span>Rent Support</span>
                <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${navbarDropdown === 'rent' ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {navbarDropdown === 'rent' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute top-full left-0 mt-2 w-56 rounded-xl bg-[#090d16] border border-white/10 shadow-2xl py-3 px-1 text-slate-200"
                  >
                    <a 
                      id="drop-rent-how" 
                      href="#guides-section" 
                      className="block px-4 py-2 hover:bg-slate-900 text-xs font-semibold rounded-lg transition text-slate-300 hover:text-accent-gold"
                    >
                      How To Rent
                    </a>
                    <a 
                      id="drop-rent-reviews" 
                      href="#testimonials-section" 
                      className="block px-4 py-2 hover:bg-slate-900 text-xs font-semibold rounded-lg transition text-slate-300 hover:text-accent-gold"
                    >
                      Customer Reviews
                    </a>
                    <a 
                      id="drop-rent-fees" 
                      href="#guides-section" 
                      className="block px-4 py-2 hover:bg-slate-900 text-xs font-semibold rounded-lg transition text-slate-300 hover:text-accent-gold"
                    >
                      Tenant Fee Guide
                    </a>
                    <a 
                      id="drop-rent-winter" 
                      href="#guides-section" 
                      className="block px-4 py-2 hover:bg-slate-900 text-xs font-semibold rounded-lg transition text-slate-300 hover:text-accent-gold"
                    >
                      Winter Property Guide
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Services Inline Dropdown */}
            <div 
              id="nav-dropdown-services-parent"
              className="relative"
              onMouseEnter={() => setNavbarDropdown('services')}
              onMouseLeave={() => setNavbarDropdown(null)}
            >
              <button 
                id="nav-dropdown-services-trigger"
                className="flex items-center gap-1 hover:text-accent-gold transition-colors duration-200 focus:outline-none text-slate-300"
              >
                <span>Our Services</span>
                <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${navbarDropdown === 'services' ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {navbarDropdown === 'services' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute top-full left-0 mt-2 w-64 rounded-xl bg-[#090d16] border border-white/10 shadow-2xl py-3 px-1 text-slate-200"
                  >
                    {SERVICES.map(srv => (
                      <button 
                        key={srv.id}
                        onClick={() => setSelectedService(srv)}
                        className="w-full text-left block px-4 py-2.5 hover:bg-slate-900 text-xs font-semibold rounded-lg transition text-slate-300 hover:text-accent-gold"
                      >
                        {srv.title}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a 
              id="nav-link-properties" 
              href="#showcase-section" 
              className="hover:text-accent-gold transition-colors duration-200 text-slate-300"
            >
              Properties
            </a>
            
            <a 
              id="nav-link-news" 
              href="#news-section" 
              className="hover:text-accent-gold transition-colors duration-200 text-slate-300"
            >
              News
            </a>

            <a 
              id="nav-link-about" 
              href="#about-section" 
              className="hover:text-accent-gold transition-colors duration-200 text-slate-300"
            >
              About
            </a>

            <a 
              id="nav-link-contact" 
              href="#footer-section" 
              className="hover:text-accent-gold transition-colors duration-200 text-slate-300"
            >
              Contact
            </a>
          </div>

          {/* Desktop Right CTA Action */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              id="desktop-book-consult-btn"
              onClick={() => setIsConsultationOpen(true)}
              className="px-5 py-2.5 rounded-lg text-xs tracking-wider uppercase font-bold bg-[#C8A96B] hover:bg-[#bda061] text-white shadow-md shadow-accent-gold/10 transition-colors duration-240"
            >
              Book Consultation
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            id="mobile-menu-hamburger"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-1.5 rounded-lg focus:outline-none text-slate-100"
            aria-label="Open Mobile Menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar Offcanvas Drawers */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="absolute top-0 right-0 bottom-0 w-80 bg-[#0F172A] text-white p-6 shadow-2xl flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="font-display text-lg font-bold tracking-widest text-[#C8A96B]">PRUDENT</span>
                    <span className="font-sans text-[8px] tracking-wider text-slate-400">ASSET RETRIEVAL</span>
                  </div>
                  <button onClick={() => setMobileMenuOpen(false)} className="p-1 rounded-lg hover:bg-white/5 transition">
                    <X className="h-6 w-6 text-slate-300" />
                  </button>
                </div>

                <div className="space-y-3 pt-6 text-sm font-medium border-t border-white/5">
                  <a href="#" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-accent-gold transition">
                    Home
                  </a>
                  <a href="#why-choose-us" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-accent-gold transition">
                    Landlords
                  </a>
                  <a href="#services-section" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-accent-gold transition">
                    Services
                  </a>
                  <a href="#showcase-section" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-accent-gold transition">
                    Featured properties
                  </a>
                  <a href="#news-section" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-accent-gold transition">
                    News & Insights
                  </a>
                  <a href="#testimonials-section" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200 hover:text-accent-gold transition text-accent-gold">
                    Client Testimonials
                  </a>
                </div>
              </div>

              <div className="space-y-4 border-t border-white/5 pt-6">
                <p className="text-[10px] text-slate-400 tracking-wider">PREMIUM LONDON REAL ESTATE</p>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsConsultationOpen(true);
                  }}
                  className="w-full py-3 rounded-lg bg-[#C8A96B] text-center text-xs uppercase tracking-wider font-bold text-white transition hover:bg-[#bda061]"
                >
                  Book Free Consultation
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>


      {/* ==================== CINEMATIC HERO SECTION ==================== */}
      <section 
        id="hero-section"
        className="relative bg-[#0F172A] min-h-[90vh] lg:min-h-screen pt-32 pb-20 px-6 md:px-12 flex items-center justify-center overflow-hidden"
      >
        {/* Cinematic London Street Landscape Backdrop */}
        <div id="hero-backdrop" className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1800" 
            alt="London Belgravia Residences" 
            className="w-full h-full object-cover object-center opacity-30 transform scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/40 to-transparent" />
        </div>

        {/* Content Box with Grid */}
        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left" id="hero-narrative-container">
            <div className="inline-flex items-center gap-2 bg-[#C8A96B]/10 border border-[#C8A96B]/20 text-accent-gold rounded-full py-1.5 px-3.5 text-xs font-mono uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-accent-gold animate-pulse" />
              <span>London Prime Portfolios</span>
            </div>
            
            <h1 className="font-display font-extrabold text-white text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.1]">
              Property Management <br />
              <span className="text-accent-gold">Built on Trust</span> <br className="hidden md:block" />
              & Performance
            </h1>

            <p className="text-slate-300 text-sm md:text-base font-sans font-light max-w-xl leading-relaxed">
              We help landlords, private investors, and select tenants experience smarter, compliance-driven property supervision across London’s most prominent districts. Zero void periods, guaranteed monthly balances.
            </p>

            {/* Strategic statistics indicators */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5" id="hero-stats-row">
              <div className="space-y-1">
                <p className="font-display font-black text-2xl md:text-3xl text-white">15+</p>
                <p className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Years Experience</p>
              </div>
              <div className="space-y-1">
                <p className="font-display font-black text-2xl md:text-3xl text-white">500+</p>
                <p className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Properties Managed</p>
              </div>
              <div className="space-y-1">
                <p className="font-display font-black text-2xl md:text-3xl text-[#C8A96B]">98%</p>
                <p className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Satisfaction Rate</p>
              </div>
            </div>

            {/* Direct CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a 
                id="hero-cta-explore"
                href="#services-section" 
                className="px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest bg-[#C8A96B] hover:bg-[#bda061] text-white shadow-xl shadow-accent-gold/10 transition"
              >
                Explore Services
              </a>
              <button 
                id="hero-cta-book"
                onClick={() => setIsConsultationOpen(true)}
                className="px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest border border-white/20 hover:bg-white/5 text-white transition"
              >
                Book Free Consultation
              </button>
            </div>
          </div>

          {/* Right Floating Search & Filter Block */}
          <div className="lg:col-span-5" id="hero-search-portal-column">
            <div className="glass-card-dark rounded-2xl p-6 shadow-2xl relative">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Search className="h-4 w-4 text-accent-gold" />
                  <p className="font-display text-sm font-bold text-white uppercase tracking-wider">
                    Interactive Portfolio Search
                  </p>
                </div>
                <span className="text-[10px] font-mono block py-0.5 px-2 bg-[#C8A96B]/10 text-accent-gold font-bold uppercase rounded border border-accent-gold/20">
                  Live Database
                </span>
              </div>

              {/* Advanced search selector form */}
              <form onSubmit={handleHeroSearch} className="space-y-4">
                
                {/* Sector category selector buttons */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold block">
                    Property Asset Sector
                  </label>
                  <div className="grid grid-cols-4 gap-1.5 bg-slate-900/60 p-1 rounded-lg border border-white/5">
                    {(['All', 'Rent', 'Investment', 'Managed'] as const).map(sect => (
                      <button
                        key={sect}
                        type="button"
                        onClick={() => setSearchSector(sect)}
                        className={`py-1.5 px-1 rounded text-[10px] font-bold tracking-wide transition-all ${
                          searchSector === sect 
                            ? 'bg-[#C8A96B] text-white' 
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {sect}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Location selector dropdown */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold block">
                    District Catchment
                  </label>
                  <select
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="w-full bg-slate-900/60 border border-white/10 text-xs text-white rounded-lg py-2.5 px-3 focus:outline-none focus:ring-1 focus:ring-accent-gold"
                  >
                    <option value="All Locations">All Prime London Neighborhoods</option>
                    <option value="Belgravia">Belgravia (SW1X)</option>
                    <option value="Richmond Hills">Richmond (TW10)</option>
                    <option value="Holland Park">Holland Park (W11)</option>
                    <option value="Kensington">Kensington (W8)</option>
                    <option value="Chelsea Embankment">Chelsea (SW3)</option>
                  </select>
                </div>

                {/* Bed size selector dropdown */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold block">
                      Bedrooms Required
                    </label>
                    <select
                      value={searchBedrooms}
                      onChange={(e) => setSearchBedrooms(e.target.value)}
                      className="w-full bg-slate-900/60 border border-white/10 text-xs text-white rounded-lg py-2 px-3 focus:outline-none focus:ring-1 focus:ring-accent-gold"
                    >
                      <option value="Any">Any Specs</option>
                      <option value="1">1 Bedroom Suite</option>
                      <option value="2">2 Bedrooms Suite</option>
                      <option value="3">3 Bedrooms Mews</option>
                      <option value="4">4 Bedrooms Residence</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold block">
                      Access Priority
                    </label>
                    <span className="w-full flex items-center justify-between bg-slate-900/40 border border-white/5 text-[11px] text-slate-300 rounded-lg py-2 px-3">
                      <span>Online Viewing</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    </span>
                  </div>
                </div>

                {/* Submit search button */}
                <button
                  type="submit"
                  className="w-full bg-[#C8A96B] hover:bg-[#bda061] text-white text-xs font-bold tracking-widest uppercase py-3 rounded-lg shift-200 transition flex items-center justify-center gap-2 shadow-lg shadow-accent-gold/20"
                >
                  <Search className="h-4 w-4 text-[white]" />
                  <span>Execute Smart Search</span>
                </button>
              </form>

              {/* Interactive Instant Response Field */}
              <AnimatePresence>
                {showSearchResults && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="mt-4 p-3 bg-white/5 rounded-xl border border-white/10 text-left text-xs"
                  >
                    <div className="flex items-center justify-between text-slate-250">
                      <span>Found Match Count:</span>
                      <strong className="text-accent-gold font-mono">{searchResultsCount} Matching Assets</strong>
                    </div>
                    <p className="text-slate-400 font-sans text-[11px] mt-1">
                      {searchResultsCount > 0 
                        ? "Filters updated. View matching assets below in the Property Portfolio Showcase gallery."
                        : "No exact matches based on filters. Broadening search results to show featured assets."}
                    </p>
                    <button
                      onClick={() => {
                        if (searchResultsCount > 0) {
                          setPropertyFilter(searchSector);
                          const el = document.getElementById('showcase-section');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }
                        setShowSearchResults(false);
                      }}
                      className="mt-2 w-full text-center py-1 text-[10px] font-bold text-accent-gold uppercase tracking-wider hover:underline block"
                    >
                      Browse Selection Now
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Compliance & Verification Footer inside box */}
              <p className="text-[9px] text-slate-500 font-sans text-center mt-4 tracking-wide">
                FCA regulatory standards compliant • Secure client accounts managed entirely in London
              </p>
            </div>
          </div>

        </div>

        {/* Dynamic Chevron Scroll Cue */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-400 flex flex-col items-center gap-1">
          <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-slate-500">Discover More</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ArrowDownToLine className="h-4 w-4 text-[#C8A96B]" />
          </motion.div>
        </div>
      </section>

      
      {/* ==================== TRUST PORTABLES SECTION ==================== */}
      <section 
        id="trust-portal-section"
        className="py-16 px-6 md:px-12 bg-white text-slate-800 border-b border-slate-100"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-xs font-mono font-bold tracking-widest text-accent-gold uppercase">
              Core Guarantees & Values
            </h2>
            <p className="font-display text-2xl md:text-3xl font-extrabold text-primary-dark tracking-tight leading-tight">
              What is Important to You is Important to Us
            </p>
            <div className="w-12 h-px bg-accent-gold mx-auto mt-3" />
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="guarantees-grid">
            
            <div 
              id="trust-card-guaranteed-rent"
              className="group bg-slate-50 border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-250 hover:bg-white"
            >
              <div className="p-3 bg-[#C8A96B]/15 text-[#C8A96B] rounded-xl w-fit mb-4">
                <Shield className="h-5 w-5" />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-sm mb-1 uppercase tracking-wider">
                Guaranteed Rent Support
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans font-light">
                Complete monthly income assurance with zero tenancy gap vulnerability. We cover the lease even of void periods with zero fees.
              </p>
            </div>

            <div 
              id="trust-card-property-mgmt"
              className="group bg-slate-50 border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-250 hover:bg-white"
            >
              <div className="p-3 bg-[#C8A96B]/15 text-[#C8A96B] rounded-xl w-fit mb-4">
                <Home className="h-5 w-5" />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-sm mb-1 uppercase tracking-wider">
                Professional Management
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans font-light">
                Proactive administrative and legal monitoring matching updated UK housing standards. Meticulous check-in vetting procedures.
              </p>
            </div>

            <div 
              id="trust-card-communication"
              className="group bg-slate-50 border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-250 hover:bg-white"
            >
              <div className="p-3 bg-[#C8A96B]/15 text-[#C8A96B] rounded-xl w-fit mb-4">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-sm mb-1 uppercase tracking-wider">
                Transparent Communication
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans font-light">
                Direct portfolio access points with real-time text/repair alerts. Landlords are fully updated without needing to chase.
              </p>
            </div>

            <div 
              id="trust-card-guidance"
              className="group bg-slate-50 border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-250 hover:bg-white"
            >
              <div className="p-3 bg-[#C8A96B]/15 text-[#C8A96B] rounded-xl w-fit mb-4">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-sm mb-1 uppercase tracking-wider">
                Investment Guidance
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans font-light">
                Capital yield maximization and planning advice under experienced asset strategists. We optimize holdings portfolios seamlessly.
              </p>
            </div>

          </div>
        </div>
      </section>

      
      {/* ==================== SERVICES SECTION ==================== */}
      <section 
        id="services-section"
        className="py-20 px-6 md:px-12 bg-[#030712] text-slate-350"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Header Block */}
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-6 border-b border-white/5">
            <div className="text-left space-y-2 max-w-xl">
              <h2 className="text-xs font-mono font-bold tracking-widest text-[#C8A96B] uppercase">
                Redefined Operations
              </h2>
              <p className="font-display text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Our Signature Real Estate Services
              </p>
              <p className="text-xs text-slate-400 tracking-wide font-sans mt-1">
                Sophisticated physical, administrative, and strategic consulting designed exclusively for discerning accounts.
              </p>
            </div>
            <button
              onClick={() => setIsConsultationOpen(true)}
              className="px-5 py-2.5 rounded-lg border border-[#C8A96B] text-accent-gold hover:bg-[#C8A96B] hover:text-white transition-all text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 whitespace-nowrap bg-transparent"
            >
              <span>Consult an Advisor</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Structured Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="services-grid-block">
            {SERVICES.map((srv) => (
              <div
                key={srv.id}
                id={`service-card-${srv.id}`}
                className="group relative bg-[#090d16] rounded-2xl p-8 hover:shadow-2xl hover:shadow-black/70 hover:border-[#C8A96B]/30 transition-all duration-300 border border-white/5 text-left flex flex-col justify-between min-h-[280px]"
              >
                <div>
                  <div className="p-3 bg-[#C8A96B]/10 text-accent-gold rounded-xl w-fit mb-5 transition-colors duration-250 group-hover:bg-[#C8A96B] group-hover:text-white">
                    {renderIcon(srv.iconName, "h-5 w-5")}
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2 truncate">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-slate-450 leading-relaxed font-sans font-light">
                    {srv.description}
                  </p>
                </div>
                
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedService(srv)}
                    className="text-[11px] font-bold text-accent-gold uppercase tracking-wider hover:underline flex items-center gap-1"
                  >
                    <span>Inspect Details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <span className="text-[10px] font-mono text-slate-500">SLA 24H</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      
      {/* ==================== WHY CHOOSE PRUDENT SECTION ==================== */}
      <section 
        id="why-choose-us"
        className="py-20 px-6 md:px-12 bg-[#090d16] text-slate-300 border-t border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Collage/Image Block */}
          <div className="lg:col-span-6 relative" id="why-choose-collage">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000" 
                alt="London townhouse luxury interiors" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
            </div>
            
            {/* Overlay interactive mini badge */}
            <div className="absolute -bottom-6 -right-4 md:right-6 bg-slate-950 text-white p-5 rounded-2xl shadow-2xl max-w-xs space-y-1 border border-white/10">
              <p className="text-accent-gold font-mono text-xs font-bold uppercase tracking-widest">NFOPP Certifications</p>
              <p className="text-xs font-sans font-light text-slate-300">
                All account advisors undergo formal RICS & legal guidelines accreditation.
              </p>
            </div>
          </div>

          {/* Right Content Text List */}
          <div className="lg:col-span-6 text-left space-y-6" id="why-choose-narrative">
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold tracking-widest text-accent-gold uppercase">
                Executive Caliber
              </h2>
              <p className="font-display text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Our Standard for Serious Property Landlords
              </p>
            </div>

            <p className="text-sm font-sans font-light text-slate-400 leading-relaxed font-sans">
              Managing a premium residence shouldn’t generate persistent cognitive friction or risk. With 15+ years of focus in the Chelsea, Belgravia, and Richmond postcodes, we support corporate and individual portfolios with absolute operational excellence.
            </p>

            {/* List metrics of confidence */}
            <div className="space-y-3 pt-2" id="confidence-narrative-list">
              <div className="flex items-start gap-3">
                <div className="mt-1 bg-accent-gold/15 p-1 rounded text-accent-gold shrink-0">
                  <Check className="h-3 w-3 inline" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-white text-sm">Strictly In-House Team Promotion</h4>
                  <p className="text-xs text-slate-400 font-sans mt-0.5">We avoid outsourcing managers; every manager rose through our rigorous training.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 bg-accent-gold/15 p-1 rounded text-accent-gold shrink-0">
                  <Check className="h-3 w-3 inline" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-white text-sm">Regulatory Compliance Supervision</h4>
                  <p className="text-xs text-slate-400 font-sans mt-0.5">Mandatory audits of EPC indexes, local licensing rules, gas safety, and tax guidelines.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 bg-accent-gold/15 p-1 rounded text-accent-gold shrink-0">
                  <Check className="h-3 w-3 inline" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-white text-sm">Top-Tier Market Valuation Index</h4>
                  <p className="text-xs text-slate-400 font-sans mt-0.5">By improving properties meticulously, we command higher-income tenants and long-term stays.</p>
                </div>
              </div>
            </div>

            {/* Client satisfaction logos & trust seal */}
            <div className="pt-6 border-t border-white/5 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                  Strategic syndicates
                </p>
                <p className="font-display font-bold text-xs text-slate-300 mt-1">
                  Zoopla • Primelocation • Spareroom Pro • OpenRent
                </p>
              </div>
              <div className="px-4 py-2 border border-[#C8A96B]/20 bg-[#C8A96B]/5 text-accent-gold text-[10px] uppercase font-bold tracking-wider rounded-lg">
                FCA Regulatory Compliant
              </div>
            </div>
          </div>

        </div>
      </section>

      
      {/* ==================== PROPERTY SHOWCASE ==================== */}
      <section 
        id="showcase-section"
        className="py-20 px-6 md:px-12 bg-slate-950 text-white relative"
      >
        <div className="absolute inset-0 z-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200" 
            alt="London skyline" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-12">
          
          {/* Header & Categories */}
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 pb-6 border-b border-white/10">
            <div className="text-left space-y-2">
              <h2 className="text-xs font-mono font-bold tracking-widest text-[#C8A96B] uppercase">
                Premium Portfolio Showcase
              </h2>
              <p className="font-display text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Prime Residential Estates Managed Near London SW
              </p>
            </div>

            {/* Category switcher */}
            <div className="flex flex-wrap gap-2" id="portfolio-categories-container">
              {(['All', 'Rent', 'Investment', 'Managed'] as const).map(cat => (
                <button
                  key={cat}
                  onClick={() => setPropertyFilter(cat)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all ${
                    propertyFilter === cat 
                      ? 'bg-[#C8A96B] text-white' 
                      : 'border border-white/10 text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat} Space
                </button>
              ))}
            </div>
          </div>

          {/* Properties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="properties-showcase-grid">
            {PROPERTIES.filter(p => propertyFilter === 'All' || p.type === propertyFilter).map(property => (
              <div
                key={property.id}
                id={`property-card-${property.id}`}
                className="group bg-[#0F172A] rounded-2xl overflow-hidden border border-white/10 hover:border-[#C8A96B] transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
                  <img 
                    src={property.image} 
                    alt={property.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 py-1 px-3 bg-[#0F172A]/90 backdrop-blur-md rounded text-[10px] font-mono tracking-widest uppercase font-bold text-accent-gold border border-accent-gold/20">
                    {property.type}
                  </div>
                  {property.yield && (
                    <div className="absolute bottom-4 right-4 py-1 px-3 bg-emerald-500 font-sans text-[10px] uppercase font-bold text-white rounded">
                      Yield: {property.yield}
                    </div>
                  )}
                </div>

                <div className="p-6 text-left space-y-4">
                  <div className="space-y-1">
                    <p className="text-[11px] font-mono uppercase tracking-widest text-slate-400 flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-accent-gold shrink-0" />
                      <span>{property.address}</span>
                    </p>
                    <h3 className="font-display font-extrabold text-white text-lg tracking-tight group-hover:text-accent-gold transition-colors duration-200">
                      {property.title}
                    </h3>
                  </div>

                  {/* Bed stats */}
                  <div className="flex gap-4 font-mono text-[11px] text-slate-400 py-2 border-y border-white/5">
                    <span>{property.bedrooms} Bed</span>
                    <span>•</span>
                    <span>{property.bathrooms} Bath</span>
                    <span>•</span>
                    <span>{property.occupancyRate ? `Occupancy ${property.occupancyRate}` : `Prime Suite`}</span>
                  </div>

                  {/* Features tags inline */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {property.features.slice(0, 2).map((feat, i) => (
                      <span key={i} className="text-[9px] font-sans py-0.5 px-2 bg-white/5 text-slate-300 rounded border border-white/5">
                        {feat}
                      </span>
                    ))}
                  </div>

                  {/* Price info and CTA */}
                  <div className="flex items-center justify-between pt-4 mt-2">
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Guaranteed Return</p>
                      <p className="font-display font-extrabold text-white text-base">{property.price}</p>
                    </div>
                    <button
                      onClick={() => setInspectionProperty(property)}
                      className="px-4 py-2 text-xs font-bold text-accent-gold hover:text-white border border-[#C8A96B]/30 hover:bg-[#C8A96B] rounded transition flex items-center gap-1"
                    >
                      <span>Holdings Detail</span>
                      <ExternalLink className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* If no exact matching category items display generic empty */}
          {PROPERTIES.filter(p => propertyFilter === 'All' || p.type === propertyFilter).length === 0 && (
            <div className="text-center py-12 bg-white/5 rounded-2xl border border-white/10" id="showcase-empty-state">
              <p className="text-slate-400 text-sm">No properties in this category are active currently.</p>
              <button 
                onClick={() => setPropertyFilter('All')} 
                className="mt-2 text-xs font-bold text-[#C8A96B] uppercase tracking-wider underline hover:text-white"
              >
                Show All Portfolios
              </button>
            </div>
          )}

        </div>
      </section>

      
      {/* ==================== GUIDES SECTION (NEWLY REBUILT) ==================== */}
      <section 
        id="guides-section"
        className="py-20 px-6 md:px-12 bg-[#030712] text-slate-300"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-xs font-mono font-bold tracking-widest text-[#C8A96B] uppercase">Prudent Publication Suite</h2>
            <p className="font-display text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">
              Our Definitive Property & Letting Guides
            </p>
            <p className="text-xs text-slate-400 max-w-md mx-auto font-sans mt-1">
              Download comprehensive manuals prepared by the London senior legislative oversight desk.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="guides-grid-row">
            
            <div className="bg-[#090d16] rounded-2xl overflow-hidden border border-white/5 p-6 flex flex-col justify-between hover:shadow-xl hover:border-accent-gold/20 transition">
              <div className="space-y-4">
                <div className="aspect-[16/10] rounded-xl overflow-hidden bg-slate-900">
                  <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=600" alt="Guide to letting" className="w-full h-full object-cover" />
                </div>
                <div className="space-y-1.5 text-left">
                  <span className="text-[9px] font-mono bg-accent-gold/10 text-accent-gold py-0.5 px-2 rounded font-bold uppercase">Manual</span>
                  <h3 className="font-display font-extrabold text-white text-base">The Official Guide to Letting</h3>
                  <p className="text-xs text-slate-400 font-sans leading-relaxed">
                    Uncover landlord compliance instructions, tenant vetting protocols, deposit deposit schemes, and void periods control.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsConsultationOpen(true)}
                className="mt-6 w-full text-center py-2.5 bg-slate-900 hover:bg-slate-800 border border-white/10 rounded-lg text-xs font-bold text-accent-gold hover:text-white tracking-wider transition uppercase"
              >
                Request Digital letting Guide
              </button>
            </div>

            <div className="bg-[#090d16] rounded-2xl overflow-hidden border border-white/5 p-6 flex flex-col justify-between hover:shadow-xl hover:border-accent-gold/20 transition">
              <div className="space-y-4">
                <div className="aspect-[16/10] rounded-xl overflow-hidden bg-slate-900">
                  <img src="https://images.unsplash.com/photo-1572120360610-d971b9d7767c?q=80&w=600" alt="Guide to selling" className="w-full h-full object-cover" />
                </div>
                <div className="space-y-1.5 text-left">
                  <span className="text-[9px] font-mono bg-accent-gold/10 text-accent-gold py-0.5 px-2 rounded font-bold uppercase">Manual</span>
                  <h3 className="font-display font-extrabold text-white text-base">The Official Guide to Selling</h3>
                  <p className="text-xs text-slate-400 font-sans leading-relaxed">
                    Maximizing prime London home values through aesthetic staging protocols, multi-portal targeted listing networks.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsConsultationOpen(true)}
                className="mt-6 w-full text-center py-2.5 bg-slate-900 hover:bg-slate-800 border border-white/10 rounded-lg text-xs font-bold text-accent-gold hover:text-white tracking-wider transition uppercase"
              >
                Request Digital Selling Guide
              </button>
            </div>

            <div className="bg-[#090d16] rounded-2xl overflow-hidden border border-white/5 p-6 flex flex-col justify-between hover:shadow-xl hover:border-accent-gold/20 transition">
              <div className="space-y-4">
                <div className="aspect-[16/10] rounded-xl overflow-hidden bg-slate-900">
                  <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600" alt="Buy-to-let analysis" className="w-full h-full object-cover" />
                </div>
                <div className="space-y-1.5 text-left">
                  <span className="text-[9px] font-mono bg-accent-gold/10 text-accent-gold py-0.5 px-2 rounded font-bold uppercase">Manual</span>
                  <h3 className="font-display font-extrabold text-white text-base">UK Buy-To-Let Assessment</h3>
                  <p className="text-xs text-slate-400 font-sans leading-relaxed">
                    Analyzing tax efficiency rules, interest rate cycles, SW zipcode rental demographics, and smart building adjustments.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsConsultationOpen(true)}
                className="mt-6 w-full text-center py-2.5 bg-slate-900 hover:bg-slate-800 border border-white/10 rounded-lg text-xs font-bold text-accent-gold hover:text-white tracking-wider transition uppercase"
              >
                Request Digital Assessment
              </button>
            </div>

          </div>

        </div>
      </section>

      
      {/* ==================== TESTIMONIALS SECTION ==================== */}
      <section 
        id="testimonials-section"
        className="py-20 px-6 md:px-12 bg-[#090d16] text-slate-300 border-t border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-xs font-mono font-bold tracking-widest text-[#C8A96B] uppercase">Prudent Reputation</h2>
            <p className="font-display text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">
              Trusted by Private Landlords & Corporate Investors
            </p>
            <p className="text-xs text-slate-400 max-w-md mx-auto font-sans mt-1">
              Read real reviews from established accounts who rely on Prudent for their London residences.
            </p>
            <div className="w-12 h-px bg-accent-gold mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="testimonials-quote-grid">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                id={`testimonial-${t.id}`}
                className="bg-[#030712] border border-white/5 rounded-2xl p-8 hover:shadow-2xl hover:shadow-black/70 hover:border-[#C8A96B]/25 transition duration-300 flex flex-col justify-between text-left relative"
              >
                <div>
                  <div className="flex gap-0.5 text-accent-gold mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current text-[#C8A96B]" />
                    ))}
                  </div>
                  
                  <p className="font-sans italic text-slate-300 font-light text-xs leading-relaxed">
                    &ldquo;{t.comment}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/5 flex items-center gap-3">
                  <img src={t.avatarUrl} alt={t.author} className="w-10 h-10 object-cover rounded-full border border-white/10" />
                  <div>
                    <h4 className="font-display font-extrabold text-white text-xs">
                      {t.author}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-mono">
                      {t.role} • <span className="text-[#C8A96B]">{t.location}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      
      {/* ==================== NEWS SECTION ==================== */}
      <section 
        id="news-section"
        className="py-20 px-6 md:px-12 bg-[#030712] text-slate-350"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pb-6 border-b border-white/5">
            <div className="text-left space-y-2">
              <h2 className="text-xs font-mono font-bold tracking-widest text-[#C8A96B] uppercase">Dynamic Market Insights</h2>
              <p className="font-display text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">
                Latest London Real Estate Intelligence
              </p>
              <p className="text-xs text-slate-400 font-sans mt-0.5">
                Providing up-to-date commentary and legal briefs for landlords.
              </p>
            </div>

            <button
              onClick={() => setIsAdminPanelOpen(!isAdminPanelOpen)}
              className="py-2.5 px-4 rounded-xl border border-[#C8A96B] hover:bg-[#C8A96B] hover:text-white font-mono text-[10px] uppercase font-extrabold text-accent-gold transition flex items-center gap-2 tracking-wider bg-transparent"
            >
              <span>{isAdminPanelOpen ? 'Close News Portal' : 'Access News Portal'}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </button>
          </div>

          {/* Interactive Author drafting console to simulate form_data SQL insertions beautifully */}
          <AdminNewsPanel 
            isOpen={isAdminPanelOpen} 
            onToggle={() => setIsAdminPanelOpen(!isAdminPanelOpen)} 
            onAddArticle={handleAddNewArticle} 
          />

          {/* Dynamic Grid of Articles */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="news-intelligence-grid">
            {newsFeed.slice(0, 8).map((art) => (
              <div
                key={art.id}
                id={`news-card-${art.id}`}
                className="group bg-[#090d16] rounded-xl overflow-hidden border border-white/5 hover:border-accent-gold/25 transition flex flex-col justify-between text-left"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                    <img 
                      src={art.image} 
                      alt={art.title} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-103"
                    />
                    <div className="absolute top-3 left-3 py-0.5 px-2 bg-slate-950/80 backdrop-blur-md rounded text-[9px] font-mono tracking-wider font-extrabold text-accent-gold border border-accent-gold/10">
                      {art.category}
                    </div>
                  </div>

                  <div className="px-5 space-y-1.5">
                    <p className="text-[10px] font-mono text-slate-400">
                      {art.date} • By {art.author}
                    </p>
                    <h3 className="font-display font-extrabold text-white text-xs tracking-tight group-hover:text-accent-gold leading-snug line-clamp-2 transition-colors duration-250">
                      {art.title}
                    </h3>
                    <p className="text-[11px] text-slate-400 font-light leading-relaxed line-clamp-3 font-sans">
                      {art.text}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-3 border-t border-white/5 mt-4 flex justify-between items-center text-[10px] font-mono">
                  <button 
                    onClick={() => {
                      setSelectedArticle(art);
                    }}
                    className="text-accent-gold font-bold uppercase hover:underline"
                  >
                    Read Intelligence Entry
                  </button>
                  <span className="text-slate-500 font-sans">2 Min Reading time</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      
      {/* ==================== HIGH CONVERTING CONVERSION CTA ==================== */}
      <section 
        id="cta-conversion-box"
        className="relative bg-gradient-to-br from-primary-dark via-slate-900 to-slate-950 py-20 px-6 md:px-12 text-center text-white overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200" alt="Interior backdrop decoration" className="w-full h-full object-cover opacity-10" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-block p-3 rounded-full bg-accent-gold/10 text-accent-gold border border-accent-gold/20 mb-2">
            <Lock className="h-6 w-6 text-[#C8A96B]" />
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Looking for Smarter, Guaranteed <br className="hidden md:block" /> Property Management?
          </h2>
          <p className="text-slate-300 text-sm md:text-base font-sans font-light max-w-xl mx-auto leading-relaxed">
            Protect your rental income, ensure legislative compliance, and enjoy seamless portfolio oversight under the guidance of our local London asset advisors. Let’s build value.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setIsConsultationOpen(true)}
              className="px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-widest bg-[#C8A96B] hover:bg-[#bda061] text-white shadow-xl shadow-accent-gold/25 transition duration-240"
            >
              Schedule Consultation callbacks
            </button>
            <a
              href="mailto:info@prudentam.co.uk"
              className="px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-widest border border-white/20 hover:bg-white/5 text-white transition duration-240"
            >
              Direct Email Advisors
            </a>
          </div>

          <p className="text-[11px] text-slate-400 font-mono pt-4">
            Available 24/7/365 for portfolio advisory calls. Representative SLA guaranteed.
          </p>
        </div>
      </section>

      
      {/* ==================== FOOTER SECTION ==================== */}
      <footer 
        id="footer-section"
        className="bg-primary-dark text-slate-400 pt-20 pb-10 px-6 md:px-12"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10" id="footer-links-row">
          
          {/* Logo brand & text info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex flex-col">
              <span className="font-display text-white text-xl font-extrabold tracking-[0.25em]">PRUDENT</span>
              <span className="font-mono text-[9px] tracking-[0.42em] text-[#C8A96B] font-bold uppercase">ASSET RETRIEVAL</span>
            </div>
            
            <p className="text-xs font-sans font-light leading-relaxed text-slate-400">
              Prudent Asset Management specializes in prime London residences, specifically SW17 Tooting, SW1 Belgravia, SW3 Chelsea, TW10 Richmond, and the surrounding Surrey-Croydon catchments. Built on absolute trust.
            </p>

            <div className="space-y-1.5 pt-3 font-mono text-[11px]" id="contact-info-list">
              <p className="text-slate-300 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent-gold shrink-0" />
                <span>89 Bickersteth Road, SW17 9SH, London</span>
              </p>
              <p className="text-slate-300 flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent-gold shrink-0" />
                <span>info@prudentam.co.uk</span>
              </p>
              <p className="text-slate-300 flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent-gold shrink-0" />
                <span>+ 020 8166 1460 (Advisor Office)</span>
              </p>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-mono text-xs uppercase text-white font-extrabold tracking-widest">Properties</h4>
            <div className="flex flex-col gap-2.5 text-xs font-semibold">
              <a href="#showcase-section" onClick={() => setPropertyFilter('Rent')} className="hover:text-accent-gold transition">Homes to Rent</a>
              <a href="#showcase-section" onClick={() => setPropertyFilter('Managed')} className="hover:text-accent-gold transition">Managed Portfolio</a>
              <a href="#showcase-section" onClick={() => setPropertyFilter('Investment')} className="hover:text-accent-gold transition">Investment listings</a>
              <a href="#showcase-section" onClick={() => setPropertyFilter('All')} className="hover:text-accent-gold transition">Full directory list</a>
            </div>
          </div>

          {/* Our Channels */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono text-xs uppercase text-white font-extrabold tracking-widest">Our Syndicates</h4>
            <div className="flex flex-col gap-2.5 text-xs font-semibold">
              <a href="https://www.zoopla.co.uk/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1.5">
                <span>Zoopla Premium Channel</span>
                <ExternalLink className="h-3 w-3 text-slate-600" />
              </a>
              <a href="https://www.spareroom.co.uk/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1.5">
                <span>Spareroom Pro Portal</span>
                <ExternalLink className="h-3 w-3 text-slate-600" />
              </a>
              <a href="https://www.gumtree.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1.5">
                <span>Gumtree Lettings list</span>
                <ExternalLink className="h-3 w-3 text-slate-600" />
              </a>
              <a href="https://www.openrent.co.uk/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1.5">
                <span>OpenRent Direct Channel</span>
                <ExternalLink className="h-3 w-3 text-slate-600" />
              </a>
            </div>
          </div>

          {/* Newsletter Box */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-mono text-xs uppercase text-white font-extrabold tracking-widest">Landlord Newsletter</h4>
            <p className="text-xs text-slate-400 font-sans font-light">
              Receive confidential legislative update alerts directly from London compliance counsel.
            </p>

            {newsletterSubscribed ? (
              <div className="bg-white/5 border border-[#C8A96B]/20 p-3.5 rounded-lg text-xs space-y-1">
                <p className="font-bold text-[#C8A96B]">Successfully Subscribed</p>
                <p className="text-slate-400">Welcome to Prudent Intelligence Briefs.</p>
              </div>
            ) : (
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail) setNewsletterSubscribed(true);
                }}
                className="space-y-2"
              >
                <input
                  type="email"
                  required
                  placeholder="e.g. landlord@london.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full text-xs bg-white/5 border border-white/10 text-white rounded-lg py-2.5 px-3 focus:outline-none focus:border-accent-gold"
                />
                <button
                  type="submit"
                  className="w-full bg-[#C8A96B] hover:bg-[#bda061] text-white text-xs font-bold tracking-widest uppercase py-2.5 rounded-lg transition"
                >
                  Join Secure Broadcast
                </button>
              </form>
            )}
          </div>

        </div>

        {/* copyright and developer credits */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-500 font-mono gap-4" id="footer-bottom-row">
          <p>© 2026 PRUDENT ASSET MANAGEMENT. All rights reserved. Registered under FCA UK guidelines.</p>
          <p>
            Developed by premium web systems at{' '}
            <a href="https://techmodernizer.com/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white underline">
              techmodernizer.com
            </a>
          </p>
        </div>
      </footer>


      {/* ==================== FLOATING DETAIL SLIDEOUT VIEW ==================== */}
      <AnimatePresence>
        {inspectionProperty && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setInspectionProperty(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-[#090d16] border border-white/10 rounded-2xl overflow-hidden shadow-2xl text-slate-300 p-6 md:p-8 text-left space-y-6"
            >
              <button 
                onClick={() => setInspectionProperty(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/5 transition text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-2">
                <span className="text-[9px] font-mono tracking-widest uppercase bg-accent-gold/15 text-accent-gold py-1 px-3 rounded-full font-extrabold border border-accent-gold/25 inline-block">
                  {inspectionProperty.type} Assets Suite
                </span>
                <h3 className="font-display font-extrabold text-2xl text-white tracking-tight">
                  {inspectionProperty.title}
                </h3>
                <p className="text-xs text-slate-400 font-sans flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-accent-gold shrink-0" />
                  <span>{inspectionProperty.address}</span>
                </p>
              </div>

              <div className="aspect-video rounded-xl bg-slate-950 overflow-hidden shadow-inner border border-white/5">
                <img src={inspectionProperty.image} alt={inspectionProperty.title} className="w-full h-full object-cover" />
              </div>

              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/5 text-xs font-mono text-slate-400">
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-500 font-sans font-semibold uppercase">Rental Index</p>
                  <p className="text-lg font-display text-white font-bold">{inspectionProperty.price}</p>
                </div>
                {inspectionProperty.yield && (
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-500 font-sans font-semibold uppercase">Estimated Market Yield</p>
                    <p className="text-lg font-display text-emerald-400 font-bold">{inspectionProperty.yield}</p>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <h4 className="text-xs uppercase font-bold tracking-wider text-slate-300 font-mono">
                  Asset Spec Characteristics
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-400 select-none">
                  {inspectionProperty.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-accent-gold" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  setInspectionProperty(null);
                  setIsConsultationOpen(true);
                }}
                className="w-full py-3 rounded-lg text-sm font-bold text-white uppercase tracking-wider bg-[#C8A96B] hover:bg-[#bda061] transition text-center block"
              >
                Inquire Regarding This Asset
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ==================== FLOATING ARTICLE INTELLIGENCE VIEW ==================== */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-[#090d16] border border-white/10 rounded-2xl overflow-hidden shadow-2xl text-slate-300 p-6 md:p-8 text-left space-y-6 max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/5 transition text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-2">
                <span className="text-[9px] font-mono tracking-widest uppercase bg-accent-gold/15 text-accent-gold py-1 px-3 rounded-full font-extrabold border border-accent-gold/25 inline-block">
                  {selectedArticle.category} Briefing
                </span>
                <h3 className="font-display font-extrabold text-xl text-white tracking-tight leading-tight">
                  {selectedArticle.title}
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Published {selectedArticle.date} • By {selectedArticle.author}
                </p>
              </div>

              <div className="aspect-video rounded-xl bg-slate-950 overflow-hidden shadow-inner border border-white/5">
                <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-full object-cover" />
              </div>

              <div className="space-y-3">
                <h4 className="text-xs uppercase font-bold tracking-wider text-slate-300 font-mono">
                  Full Analysis Brief
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans whitespace-pre-wrap">
                  {selectedArticle.text}
                </p>
              </div>

              <button
                onClick={() => {
                  setSelectedArticle(null);
                  setIsConsultationOpen(true);
                }}
                className="w-full py-3 rounded-lg text-sm font-bold text-white uppercase tracking-wider bg-[#C8A96B] hover:bg-[#bda061] transition text-center block"
              >
                Discuss Legislation With Advisor
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>


      {/* Consultation callbacks requests modal */}
      <ConsultationModal 
        isOpen={isConsultationOpen} 
        onClose={() => setIsConsultationOpen(false)} 
      />

      {/* Services deep inspect description modal */}
      <ServiceDetailModal 
        service={selectedService} 
        onClose={() => setSelectedService(null)} 
        onBook={() => setIsConsultationOpen(true)}
      />

    </div>
  );
}
