/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Property {
  id: string;
  title: string;
  address: string;
  price: string;
  type: 'Rent' | 'Investment' | 'Managed';
  bedrooms: number;
  bathrooms: number;
  image: string;
  features: string[];
  yield?: string; // Estimated rental yield for investors
  occupancyRate?: string; // Occupancy rate if managed
}

export interface Service {
  id: string;
  title: string;
  iconName: string;
  description: string;
  longDescription: string;
  benefits: string[];
}

export interface NewsArticle {
  id: string;
  title: string;
  text: string;
  category: 'Market Update' | 'Landlord Guide' | 'Investment Insight' | 'Company News';
  date: string;
  author: string;
  image: string; // Base64 or URL
}

export interface Testimonial {
  id: string;
  author: string;
  role: 'Landlord' | 'Institutional Investor' | 'Premium Tenant';
  location: string;
  rating: number;
  comment: string;
  avatarUrl: string;
}
