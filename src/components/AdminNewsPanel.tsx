/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Database, Plus, X, Image as ImageIcon, Check, Info } from 'lucide-react';
import { NewsArticle } from '../types';

interface AdminNewsPanelProps {
  onAddArticle: (article: Omit<NewsArticle, 'id' | 'date'>) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const SAMPLE_IMAGES = [
  { id: '1', name: 'Grosvenor Architecture', url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=600' },
  { id: '2', name: 'Townhouse Exterior', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600' },
  { id: '3', name: 'Luxurious Interior Space', url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=600' },
  { id: '4', name: 'Corporate High-Rise', url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600' },
  { id: '5', name: 'Regents Park Residential', url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=600' }
];

export default function AdminNewsPanel({ onAddArticle, isOpen, onToggle }: AdminNewsPanelProps) {
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [author, setAuthor] = useState('Senior Asset Manager');
  const [category, setCategory] = useState<'Market Update' | 'Landlord Guide' | 'Investment Insight' | 'Company News'>('Market Update');
  const [imageUrl, setImageUrl] = useState(SAMPLE_IMAGES[0].url);

  const [notification, setNotification] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !text) {
      alert('Please fill out the Title and Content.');
      return;
    }

    onAddArticle({
      title,
      text,
      author,
      category,
      image: imageUrl
    });

    // Clear and notify
    setTitle('');
    setText('');
    setNotification('Article prepended to local database (represented dynamically as in form_data equivalent)');
    setTimeout(() => {
      setNotification(null);
      // Automatically close on success
      onToggle();
    }, 2500);
  };

  return (
    <div className="bg-[#090d16] border border-white/5 rounded-2xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Database className="h-5 w-5 text-accent-gold" />
          <div>
            <h4 className="font-display font-semibold text-white text-sm">
              Prudent Asset Publisher Portal
            </h4>
            <p className="text-[11px] text-slate-400 font-sans">
              Replaces the old legacy database table inputs (`form_data` simulation)
            </p>
          </div>
        </div>
        <button
          onClick={onToggle}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-accent-gold bg-accent-gold/5 border border-accent-gold/15 hover:bg-accent-gold/10 rounded-lg transition"
        >
          {isOpen ? (
            <>
              <X className="h-3.5 w-3.5" />
              <span>Hide Console</span>
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" />
              <span>Publish Article</span>
            </>
          )}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-4 border-t border-white/5 mt-4">
              <div className="bg-amber-950/20 border border-amber-500/10 rounded-lg p-3 text-xs text-amber-200/90 flex gap-2 mb-4 font-sans leading-relaxed">
                <Info className="h-4.5 w-4.5 shrink-0 text-[#C8A96B]" />
                <span>
                  <strong>Interactive PHP Redesign Engine:</strong> In our redesigned modern React architecture, we simulate the SQL `INSERT` and dynamic rendering seamlessly. Any article you add will instantly populate the main News grid!
                </span>
              </div>

              {notification && (
                <div className="bg-emerald-950/20 border border-emerald-500/10 text-emerald-305 font-sans text-xs rounded-lg p-3 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
                  <span className="text-emerald-400">{notification}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Title */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">Headline / Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. UK Rent Increases Stabilize in SW Postcodes"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full text-xs py-2.5 px-3 bg-[#030712] text-white border border-white/10 rounded-lg focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition"
                    />
                  </div>

                  {/* Author Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">Author Signature</label>
                    <input
                      type="text"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      className="w-full text-xs py-2.5 px-3 bg-[#030712] text-white border border-white/10 rounded-lg focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Category */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">Sector Classification</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as any)}
                      className="w-full text-xs py-2.5 px-3 bg-[#030712] text-white border border-white/10 rounded-lg focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition"
                    >
                      <option className="bg-slate-900" value="Market Update">Market Update</option>
                      <option className="bg-slate-900" value="Landlord Guide">Landlord Guide</option>
                      <option className="bg-slate-900" value="Investment Insight">Investment Insight</option>
                      <option className="bg-slate-900" value="Company News">Company News</option>
                    </select>
                  </div>

                  {/* Image Selector */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                      <ImageIcon className="h-3.5 w-3.5 text-slate-450" /> Cover Photo Curation
                    </label>
                    <select
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      className="w-full text-xs py-2.5 px-3 bg-[#030712] text-white border border-white/10 rounded-lg focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition"
                    >
                      {SAMPLE_IMAGES.map((img) => (
                        <option className="bg-slate-900" key={img.id} value={img.url}>
                          {img.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Excerpt Text */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Article Copy / Content</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Provide professional landlord and asset commentary to keep readers engaged..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full text-xs py-2.5 px-3 bg-[#030712] text-white border border-white/10 rounded-lg focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition resize-none"
                  />
                </div>

                {/* Cover image preview box */}
                <div className="bg-slate-950 border border-white/5 rounded-lg p-3 space-y-2">
                  <p className="text-[10px] font-semibold text-slate-450 uppercase tracking-wide">Selected Cover Image Preview</p>
                  <div className="flex items-center gap-3">
                    <img src={imageUrl} alt="Cover preview" className="w-16 h-12 object-cover rounded-md border border-white/10" />
                    <div className="text-[11px] text-slate-400">
                      <p className="font-semibold text-white">{SAMPLE_IMAGES.find(s => s.url === imageUrl)?.name}</p>
                      <p className="text-slate-500 truncate max-w-sm">{imageUrl}</p>
                    </div>
                  </div>
                </div>

                {/* Submit button */}
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={onToggle}
                    className="py-1.5 px-4 text-xs font-semibold rounded-lg text-slate-300 bg-slate-800 hover:bg-slate-700 transition"
                  >
                    Discard Draft
                  </button>
                  <button
                    type="submit"
                    className="py-1.5 px-4 text-xs font-bold uppercase tracking-wider rounded-lg text-white bg-[#C8A96B] hover:bg-[#bda061] flex items-center gap-1.5 transition"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>Publish Securely</span>
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
