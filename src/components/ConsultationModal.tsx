/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, User, Mail, Phone, Building, CheckCircle, ArrowRight } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Landlord',
    propertyType: 'Single Apartment',
    message: '',
    preferredTime: 'Morning (9AM - 12PM)'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill out all required fields.');
      return;
    }
    
    setIsSubmitting(true);
    // Simulate server response
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      role: 'Landlord',
      propertyType: 'Single Apartment',
      message: '',
      preferredTime: 'Morning (9AM - 12PM)'
    });
    setIsSuccess(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
          />

          {/* Modal Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-slate-900 border border-white/10 shadow-2xl text-slate-200"
          >
            {/* Header Banner */}
            <div className="bg-slate-950 p-6 text-white relative border-b border-white/5">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors duration-200"
                aria-label="Close modal"
              >
                <X className="h-6 w-6" />
              </button>
              <div className="flex items-center gap-2 text-accent-gold text-xs font-mono tracking-widest uppercase mb-1">
                <Calendar className="h-3 w-3" />
                <span>Private Advisor Suite</span>
              </div>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
                Request a Consultation
              </h3>
              <p className="text-slate-400 text-xs mt-1 font-sans">
                Speak directly with an experienced asset manager regarding your London portfolio.
              </p>
            </div>

            {/* Success State */}
            {isSuccess ? (
              <div className="p-8 text-center flex flex-col items-center justify-center">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-16 h-16 rounded-full bg-emerald-950/30 text-emerald-405 flex items-center justify-center mb-4 border border-emerald-500/20"
                >
                  <CheckCircle className="h-8 w-8 text-emerald-400" />
                </motion.div>
                <h4 className="font-display text-xl font-bold text-white mb-2">
                  Consultation Scheduled
                </h4>
                <p className="text-slate-350 text-sm max-w-md mx-auto mb-6">
                  Thank you, <span className="font-semibold text-white">{formData.name}</span>. An executive from Prudent Asset Management will contact you at <span className="font-semibold text-white">{formData.phone}</span> within 2 business hours.
                </p>
                
                <div className="bg-slate-950 rounded-xl p-4 w-full text-left text-xs text-slate-400 mb-6 border border-white/5 font-sans space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium text-slate-300">Account Type:</span>
                    <span>{formData.role}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-slate-300">Property Sector:</span>
                    <span>{formData.propertyType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-slate-300">Callback Windows:</span>
                    <span className="text-accent-gold font-medium">{formData.preferredTime}</span>
                  </div>
                </div>

                <button
                  onClick={resetForm}
                  className="w-full bg-[#C8A96B] hover:bg-[#bda061] text-white font-medium py-3 rounded-xl transition duration-240 text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A96B]"
                >
                  Return to Dashboard
                </button>
              </div>
            ) : (
              /* Form State */
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                      <User className="h-3.5 w-3.5 text-slate-450" /> Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Lord Edward Spencer"
                      className="w-full text-sm py-2 px-3 bg-[#030712] text-white border border-white/10 rounded-lg focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                      <Mail className="h-3.5 w-3.5 text-slate-450" /> Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="spencer@londonwealth.co.uk"
                      className="w-full text-sm py-2 px-3 bg-[#030712] text-white border border-white/10 rounded-lg focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Phone */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5 text-slate-450" /> Telephone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+44 7700 900077"
                      className="w-full text-sm py-2 px-3 bg-[#030712] text-white border border-white/10 rounded-lg focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition"
                    />
                  </div>

                  {/* Role Type */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                      <Building className="h-3.5 w-3.5 text-slate-450" /> Professional Role
                    </label>
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full text-sm py-2 px-3 bg-[#030712] text-white border border-white/10 rounded-lg focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition"
                    >
                      <option className="bg-slate-900">Landlord</option>
                      <option className="bg-slate-900">Institutional Investor</option>
                      <option className="bg-slate-900">Private Developer</option>
                      <option className="bg-slate-900">Premium Tenant</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Property Type Managed */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">
                      Estate Portfolio Type
                    </label>
                    <select
                      value={formData.propertyType}
                      onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                      className="w-full text-sm py-2 px-3 bg-[#030712] text-white border border-white/10 rounded-lg focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition"
                    >
                      <option className="bg-slate-900">Single Apartment</option>
                      <option className="bg-slate-900">Multiple Units (2-5)</option>
                      <option className="bg-slate-900">Residential Block (6+ Units)</option>
                      <option className="bg-slate-900">HMO Portfolio</option>
                      <option className="bg-slate-900">Not Yet Invested</option>
                    </select>
                  </div>

                  {/* Callback preference */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">
                      Preferred Callback Time
                    </label>
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full text-sm py-2 px-3 bg-[#030712] text-white border border-white/10 rounded-lg focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition"
                    >
                      <option className="bg-slate-900">Morning (9AM - 12PM)</option>
                      <option className="bg-slate-900">Afternoon (12PM - 4PM)</option>
                      <option className="bg-slate-900">Late Afternoon (4PM - 6PM)</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">
                    Portfolio Summary & Requests
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="We own a residential townhouse in Richmond looking to upgrade to Guaranteed Rent management..."
                    className="w-full text-sm py-2 px-3 bg-[#030712] text-white border border-white/10 rounded-lg focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition resize-none"
                  ></textarea>
                </div>

                {/* Service guarantees */}
                <div className="bg-slate-950 rounded-lg p-3 text-[11px] text-slate-400 flex items-start gap-2 border border-white/5">
                  <CheckCircle className="h-4 w-4 text-accent-gold shrink-0 mt-0.5" />
                  <span>
                    <strong>Confidentiality Guarantee:</strong> All details submitted fall directly under the UK Financial & Asset Secrecy frameworks. Your details will never be distributed.
                  </span>
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 py-2 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-2 px-4 rounded-lg bg-[#C8A96B] hover:bg-[#bda061] text-white text-sm font-bold tracking-wide uppercase transition disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                    ) : (
                      <>
                        <span>Submit Secure Request</span>
                        <ArrowRight className="h-4 w-4 text-[white]" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
