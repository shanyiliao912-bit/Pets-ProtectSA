import React from 'react';
import { Heart, Home, ShieldCheck } from 'lucide-react';

export const ImpactCounter: React.FC = () => {
  return (
    <div className="bg-[#5E8B60] text-white rounded-3xl p-6 sm:p-10 shadow-xl overflow-hidden relative">
      {/* Decorative subtle background pattern */}
      <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -left-12 -top-12 w-64 h-64 bg-[#F4A261]/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="inline-block bg-white/10 px-3 py-1 rounded-full text-xs font-semibold mb-2">
              Concept Overview
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-[#FFF9F2]">
              South Australia Shelter Relief Scoreboard
            </h3>
          </div>
          <span className="text-xs text-white/80 max-w-xs sm:text-right">
            How short-term fostering helps pets, shelters, and local carers across South Australia.
          </span>
        </div>

        {/* 3 Non-Numeric Benefit Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <div className="p-5 sm:p-6 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-[#F4A261]">
              <Heart className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold font-display text-[#FFF9F2]">
              Pets get a break from the kennel
            </h4>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Temporary stays in a calm home give dogs and cats space to rest, settle, and enjoy one-on-one care.
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-[#F4A261]">
              <Home className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold font-display text-[#FFF9F2]">
              Shelters free up space
            </h4>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Short-term foster homes help shelters look after incoming animals while pets wait for adoption.
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/15 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-[#F4A261]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold font-display text-[#FFF9F2]">
              Carers pay nothing out of pocket
            </h4>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Food, bedding, supplies and veterinary care are covered by participating partner shelters.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
