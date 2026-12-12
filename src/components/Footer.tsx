import React, { useState } from 'react';
import { Send, CheckCircle2, Phone, Mail, MapPin } from 'lucide-react';
import { PageId } from '../types';

interface Props {
  onNavigate: (page: PageId) => void;
  onOpenShelters: () => void;
  onOpenContact: () => void;
}

export const Footer: React.FC<Props> = ({ onNavigate, onOpenShelters, onOpenContact }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubscribed(true);
  };

  return (
    <footer className="bg-gradient-to-b from-[#F5F2EA] to-[#EBF3EC] text-[#333333] pt-16 pb-24 lg:pb-16 border-t border-[#5E8B60]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter & Action Banner */}
        <div className="bg-[#5E8B60] text-[#FFF9F2] rounded-2xl p-6 sm:p-10 border border-[#3F6341]/20 mb-14 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#FDE6CE]">
                Adelaide Weekly Foster Dispatch
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold mt-1 mb-2 font-display">
                Get Urgent Weekend Respite Alerts
              </h3>
              <p className="text-white/90 text-sm max-w-lg">
                Receive curated weekend foster notices, new Adelaide dog-friendly walking maps, and upcoming community shelter pack walks. Zero spam.
              </p>
            </div>

            <div>
              {subscribed ? (
                <div className="flex items-center gap-3 bg-[#3F6341]/70 border border-white/25 p-4 rounded-xl text-sm">
                  <CheckCircle2 className="w-5 h-5 text-[#F4A261] shrink-0" />
                  <span>You're on the list! Watch your inbox for this Friday's Adelaide foster bulletin.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email (e.g. sarah@adelaide.edu.au)"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 px-4 py-3 rounded-xl bg-[#FFF9F2] border border-white/30 text-sm text-[#333333] placeholder-stone-500 focus:outline-hidden focus:ring-2 focus:ring-[#F4A261]"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#F4A261] hover:bg-[#e76f51] text-white text-sm font-bold rounded-xl transition-colors flex items-center justify-center gap-2 whitespace-nowrap shadow-xs"
                  >
                    <span>Subscribe</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
              <p className="text-[11px] text-white/80 mt-2">
                Receive weekend foster updates and Adelaide walking guides.
              </p>
            </div>
          </div>
        </div>

        {/* 4-Column Footer Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand & About */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight">
              <span className="text-[#3F6341]">Pets & Protect</span>
              <span className="text-[#E76F51]">SA</span>
            </div>
            <p className="text-stone-700 text-sm leading-relaxed max-w-sm">
              Pets & Protect SA is an Adelaide grassroots social awareness campaign dedicated to relieving shelter overcrowding by connecting caring locals with short-term foster placements and flexible dog walking.
            </p>
            <div className="p-3.5 bg-[#FFF9F2] rounded-xl border border-[#5E8B60]/20 text-xs text-stone-700 space-y-1 max-w-sm">
              <p className="font-bold text-[#3F6341]">100% Cost-Free Guarantee</p>
              <p>Partner shelters supply all vet care, food, beds, and equipment. You supply the love.</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#3F6341] mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm text-stone-700">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-[#3F6341] hover:underline transition-colors">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('how-it-works')} className="hover:text-[#3F6341] hover:underline transition-colors">
                  How It Works
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('quiz')} className="hover:text-[#3F6341] hover:underline transition-colors">
                  60-Sec Match Quiz
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('outdoor')} className="hover:text-[#3F6341] hover:underline transition-colors">
                  Outdoor Volunteering & Map
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('stories')} className="hover:text-[#3F6341] hover:underline transition-colors">
                  Foster Stories & Reviews
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('blog')} className="hover:text-[#3F6341] hover:underline transition-colors">
                  Foster Blog &amp; Guide
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('apply')} className="hover:text-[#d15b3e] hover:underline transition-colors font-bold text-[#E76F51]">
                  Apply to Foster
                </button>
              </li>
            </ul>
          </div>

          {/* Partner Shelters */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#3F6341] mb-4">SA Shelters (examples – not affiliated)</h4>
            <ul className="space-y-2.5 text-sm text-stone-700">
              <li>
                <button onClick={onOpenShelters} className="hover:text-[#3F6341] hover:underline transition-colors text-left">
                  Animal Welfare League SA (Wingfield)
                </button>
              </li>
              <li>
                <button onClick={onOpenShelters} className="hover:text-[#3F6341] hover:underline transition-colors text-left">
                  RSPCA SA (O'Halloran Hill)
                </button>
              </li>
              <li>
                <button onClick={onOpenShelters} className="hover:text-[#3F6341] hover:underline transition-colors text-left">
                  SA Dog Rescue (Metro Adelaide)
                </button>
              </li>
              <li>
                <button onClick={onOpenShelters} className="hover:text-[#3F6341] hover:underline transition-colors text-left">
                  Cat Adoption Foundation SA
                </button>
              </li>
              <li>
                <button onClick={onOpenShelters} className="text-[#E76F51] hover:underline font-bold text-xs mt-2 block">
                  View Full Directory →
                </button>
              </li>
            </ul>
            <p className="text-[11px] text-stone-500 mt-3 leading-relaxed">
              Listed for reference only. These organisations are not partners of this student project.
            </p>
          </div>

          {/* Contact & Support */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#3F6341] mb-4">Contact & Support</h4>
            <ul className="space-y-3 text-sm text-stone-700">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#5E8B60] shrink-0 mt-0.5" />
                <span>Adelaide, South Australia</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#5E8B60] shrink-0" />
                <span>Foster Line: 1300 477 722</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#5E8B60] shrink-0" />
                <span>team@petsandprotectsa.org.au</span>
              </li>
              <li>
                <button
                  onClick={onOpenContact}
                  className="mt-2 py-2.5 px-4 text-xs bg-[#5E8B60] hover:bg-[#3F6341] text-white font-bold rounded-xl transition-colors w-full text-center shadow-xs"
                >
                  Ask a Question
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Traditional Custodians Acknowledgement */}
        <div className="pt-8 border-t border-[#5E8B60]/20 text-xs text-stone-600 leading-relaxed space-y-2 mb-6">
          <p>
            <strong className="text-[#333333]">Acknowledgement of Country:</strong> Pets & Protect SA acknowledges the Kaurna people as the traditional custodians of the Adelaide Plains and across the lands and waters where we walk, care for animals, and live. We pay our deepest respect to Elders past, present, and emerging.
          </p>
        </div>

        {/* Copyright, Keywords & Academic Disclaimer */}
        <div className="pt-6 border-t border-[#5E8B60]/20 flex flex-col md:flex-row md:items-end justify-between gap-6 text-xs text-stone-600">
          <div className="space-y-2">
            <div className="font-medium text-[#333333]">
              © {new Date().getFullYear()} Pets & Protect SA. Community awareness initiative supporting South Australian shelter pets.
            </div>
            <div className="flex flex-wrap gap-2 text-[11px] text-stone-600">
              <span>Dog Fostering Adelaide</span>
              <span aria-hidden="true">·</span>
              <span>Cat Fostering Adelaide</span>
              <span aria-hidden="true">·</span>
              <span>Animal Fostering SA</span>
              <span aria-hidden="true">·</span>
              <span>Volunteer With Dogs Adelaide</span>
              <span aria-hidden="true">·</span>
              <span>Temporary Pet Foster Care SA</span>
            </div>
          </div>

          <div className="text-[11px] text-stone-600 leading-relaxed md:text-right md:max-w-lg shrink-0 space-y-1">
            <p className="font-semibold text-[#333333]">
              Pets &amp; Protect SA is a student concept website created for a university assessment.
            </p>
            <p>
              This website is a student-created prototype developed for an academic assessment at Flinders University. The business, products and services presented are fictional and are not available for purchase or commercial engagement. This website is intended for educational purposes only.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
