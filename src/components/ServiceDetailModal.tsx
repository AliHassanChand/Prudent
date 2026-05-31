/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Shield, Calendar, Award } from 'lucide-react';
import { Service } from '../types';

interface ServiceDetailModalProps {
  service: Service | null;
  onClose: () => void;
  onBook: () => void;
}

export default function ServiceDetailModal({ service, onClose, onBook }: ServiceDetailModalProps) {
  if (!service) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm"
        />

        {/* Modal content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          className="relative w-full max-w-lg bg-slate-900 overflow-hidden rounded-2xl shadow-2xl text-slate-200 border border-white/10"
        >
          {/* Header block with elegant design */}
          <div className="bg-gradient-to-br from-primary-dark to-slate-800 p-8 text-white relative border-b border-white/5">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-300 hover:text-white transition-colors p-1"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="inline-block p-2 rounded-lg bg-white/5 border border-white/10 text-accent-gold mb-3">
              <Shield className="h-6 w-6" />
            </div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-white">{service.title}</h3>
            <p className="text-slate-300 text-xs mt-1 tracking-wide font-mono uppercase">
              Premium Service Standard
            </p>
          </div>

          <div className="p-8 space-y-6">
            {/* Long Description */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono font-bold tracking-widest text-[#C8A96B] uppercase">
                Service Mandate
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed font-sans font-light">
                {service.longDescription}
              </p>
            </div>

            {/* Core Benefits */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold tracking-widest text-[#C8A96B] uppercase">
                Service Benefits & SLAs
              </h4>
              <ul className="space-y-2.5">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <CheckCircle2 className="h-4.5 w-4.5 text-accent-gold shrink-0 mt-0.5" />
                    <span className="font-sans leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Regulatory and trust badges */}
            <div className="bg-slate-950 rounded-xl p-4 flex items-center justify-between border border-white/5">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-[#C8A96B]" />
                <div className="text-[10px]">
                  <p className="font-bold text-white uppercase font-mono tracking-wide">
                    NFOPP Standard
                  </p>
                  <p className="text-slate-400">Certified asset protection managers</p>
                </div>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-[#C8A96B]" />
                <div className="text-[10px]">
                  <p className="font-bold text-white uppercase font-mono tracking-wide">
                    24-Hour SLA
                  </p>
                  <p className="text-slate-400">Maximum maintenance turnaround</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 py-2.5 text-xs font-bold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition"
              >
                Close View
              </button>
              <button
                onClick={() => {
                  onClose();
                  onBook();
                }}
                className="flex-1 py-2.5 text-xs font-bold text-white bg-[#C8A96B] hover:bg-[#bda061] rounded-lg transition"
              >
                Schedule Consultation
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
