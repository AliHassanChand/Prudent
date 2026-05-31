/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Property, Service, Testimonial, NewsArticle } from './types';

export const SERVICES: Service[] = [
  {
    id: 'prop-mgmt',
    title: 'Property Management',
    iconName: 'Home',
    description: 'Bespoke end-to-end property supervision focusing on meticulous tenant vetting, asset maintenance, and high rental return optimization.',
    longDescription: 'Our signature service covers everything from legislative compliance and emergency repair management to rent collection and regular safety checks. We protect your asset as if it were our own.',
    benefits: ['Guaranteed Rent schemes', 'Dedicated portfolio managers', 'Bi-annual photographic inspections', 'Comprehensive legal protection']
  },
  {
    id: 'fac-mgmt',
    title: 'Facilities Management',
    iconName: 'Shield',
    description: 'Superb 24/7 technical oversight and physical maintenance for prime residential blocks, portfolios, and luxury London estates.',
    longDescription: 'We deploy certified master engineers, plumbers, and safety officers to handle building lifecycle upgrades, reactive repairs, and thorough safety certifications.',
    benefits: ['24/7 priority emergency line', 'Strict contractor vetting (SLA-driven)', 'Energy performance upgrades', 'Complete gas & fire safety certifications']
  },
  {
    id: 'tenant-support',
    title: 'Tenant Support & Concierge',
    iconName: 'Users',
    description: 'Providing premium high-touch response services and effortless modern portals for reliable, long-standing tenancies.',
    longDescription: 'By creating premium tenant relationships, we ensure minimal turn-over and maximum care is given to your properties. Fast responses and elegant move-in packages make the difference.',
    benefits: ['Instant billing & repairs portal', 'Luxury welcome orientation pack', 'Direct dispute managers', 'Proactive lease renewal advice']
  },
  {
    id: 'btl-guide',
    title: 'Buy-to-Let Guidance',
    iconName: 'Award',
    description: 'Unlocking high-yield buy-to-let opportunities through deep local knowledge of London neighborhoods, pricing, and planning rules.',
    longDescription: 'We help landlords evaluate high-growth London postcodes, manage legal guidelines, optimize tax planning, and prepare units for the tenant profile they wish to attract.',
    benefits: ['Postcode and yield analysis reports', 'FCA-aligned mortgage referrals', 'Premium refurbishment consults', 'HMO licensing navigation']
  },
  {
    id: 'prop-marketing',
    title: 'Property Marketing',
    iconName: 'Compass',
    description: 'Luxurious multi-channel exposure for your home including professional wide-lens photography, HD virtual tours, and prime portal listings.',
    longDescription: 'We present your property with pristine curation on Zoopla, OpenRent, Spareroom, Gumtree, and Onthemarket, backed by social media reach and direct investor networks.',
    benefits: ['Professional drone & interior photos', '3D walkthrough virtual viewings', 'Accurate floor plan renders', 'Off-market VIP buyer notifications']
  },
  {
    id: 'inv-consultancy',
    title: 'Investment Consultancy',
    iconName: 'TrendingUp',
    description: 'Strategic asset restructuring and capital growth consultations for high-net-worth individuals and corporate developers.',
    longDescription: 'We conduct full portfolio audits to increase yields, cut maintenance outlays, consolidate assets, and advise on prime acquisition lists in high-growth London districts.',
    benefits: ['Capital growth optimization study', 'Tax-efficient vehicle structure planning', 'Block acquisition sourcing', 'Global investor portfolio reports']
  }
];

export const PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'The Grosvenor Apartment',
    address: 'Belgravia, London SW1X',
    price: '£4,850 / month',
    type: 'Rent',
    bedrooms: 2,
    bathrooms: 2,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000',
    features: ['24-hour Concierge', 'Private Balcony', 'Underfloor Heating', 'Secure Underground Parking'],
    yield: '4.9%',
    occupancyRate: '100%'
  },
  {
    id: 'prop-2',
    title: 'Victorian Townhouse Restoration',
    address: 'Richmond Hill, London TW10',
    price: '£6,200 / month',
    type: 'Managed',
    bedrooms: 4,
    bathrooms: 3.5,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000',
    features: ['Landscaped South Garden', 'Period Features retained', 'Bespoke Miele Kitchen', 'Wine Cellar'],
    yield: '5.2%',
    occupancyRate: '98%'
  },
  {
    id: 'prop-3',
    title: 'Prime Royal Crescent Penthouse',
    address: 'Holland Park, London W11',
    price: '£8,500 / month',
    type: 'Investment',
    bedrooms: 3,
    bathrooms: 3,
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000',
    features: ['Panoramic City Views', 'Direct Lift Access', 'Comfort Cooling', 'Exclusive Resident Gardens'],
    yield: '5.5%',
    occupancyRate: '100%'
  },
  {
    id: 'prop-4',
    title: 'Contemporary Mews Masterpiece',
    address: 'Kensington, London W8',
    price: '£5,500 / month',
    type: 'Rent',
    bedrooms: 3,
    bathrooms: 2.5,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000',
    features: ['Roof Terrace', 'Feature Lightwell', 'Integrated Smart Home', 'Zero Emissions Build'],
    yield: '4.6%',
    occupancyRate: '100%'
  },
  {
    id: 'prop-5',
    title: 'Riverside Executive Suites',
    address: 'Chelsea Embankment, London SW3',
    price: '£3,950 / month',
    type: 'Managed',
    bedrooms: 1,
    bathrooms: 1.5,
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000',
    features: ['Thames Views', 'Resident Wellness Club', 'Floor-to-Ceiling Windows', 'Hyperfast Fiber'],
    yield: '5.8%',
    occupancyRate: '99%'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Lord Julian Vance',
    role: 'Landlord',
    location: 'Belgravia Portfolio',
    rating: 5,
    comment: 'The Guaranteed Rent support provided by Prudent has completely taken the anxiety out of managing my residential holdings. They keep my properties in pristine condition and are exceptionally communicative.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150'
  },
  {
    id: 'test-2',
    author: 'Claire Sterling',
    role: 'Institutional Investor',
    location: 'Kensington & Chelsea',
    rating: 5,
    comment: 'Their corporate rigor and asset management acumen set them miles apart from standard high-street agencies. They do not just execute transactions; they provide true strategic capital optimization.',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150'
  },
  {
    id: 'test-3',
    author: 'Dr. Aaron Patel',
    role: 'Premium Tenant',
    location: 'Holland Park Resident',
    rating: 5,
    comment: 'As a busy medical professional, I deeply appreciate their rapid facilities response. Repairs are authorized instantly and executed by well-vetted, highly professional technical services.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150'
  }
];

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'London Rental Yield Trends & Landlord Asset Protection',
    category: 'Market Update',
    date: 'May 28, 2026',
    author: 'Edward Prudent',
    text: 'A detailed breakdown of prime London residential yield adjustments following recent policy decisions. How landlords can optimize assets to counter interest rate cycles and maintain 100% stable occupancies.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600'
  },
  {
    id: 'news-2',
    title: 'The Ultimate Guide to Guaranteed Rent & Void Period Mitigation',
    category: 'Landlord Guide',
    date: 'May 15, 2026',
    author: 'Victoria Sterling',
    text: 'How standard estate agencies expose you to tenancy gaps and delayed payments. Our bespoke Guaranteed Rent model safeguards your monthly balance sheet with absolute stability, regardless of tenant market cycles.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=600'
  },
  {
    id: 'news-3',
    title: 'Why Buy-To-Let Investors Are Shifting Attention to Battersea and South End',
    category: 'Investment Insight',
    date: 'April 20, 2026',
    author: 'Charles Harlowe',
    text: 'With massive infrastructure expansions in Battersea, Chelsea fringe, and the Croydon corridor, capital returns are outperforming historical trends. We discuss the exact demographics moving into south-west zones.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=600'
  },
  {
    id: 'news-4',
    title: 'Energy Performance Compliance: Preparing Your London Properties for Net Zero Rules',
    category: 'Landlord Guide',
    date: 'April 02, 2026',
    author: 'Rupert Croft',
    text: 'Failure to achieve mandatory SAP ratings can halt prospective lets. We advise on cost-efficient retrofitting of insulation, double-glazing, and modern heating without ruining heritage building facades.',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=600'
  }
];
