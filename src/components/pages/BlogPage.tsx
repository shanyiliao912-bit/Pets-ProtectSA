import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Heart, MapPin, ShieldCheck } from 'lucide-react';
import { PageId } from '../../types';
import { CAMPAIGN_IMAGES } from '../../assets/images';

interface Props {
  onNavigate: (page: PageId) => void;
  onOpenShelters: () => void;
}

export const BlogPage: React.FC<Props> = ({ onNavigate, onOpenShelters }) => {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 pb-24">
      {/* Editorial Header */}
      <header className="space-y-5 mb-10">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-stone-500">
          <span className="inline-flex items-center gap-1.5 font-bold text-[#5E8B60]">
            <BookOpen className="w-3.5 h-3.5" />
            Pets &amp; Protect SA Journal
          </span>
          <span aria-hidden="true">·</span>
          <span>Short-Term Fostering Guide</span>
          <span aria-hidden="true">·</span>
          <span>4 min read</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#333333] font-display leading-[1.15] text-balance">
          Love Pets but Not Ready to Adopt? Discover Short-Term Pet Fostering in South Australia
        </h1>

        <p className="text-lg sm:text-xl font-semibold text-[#5E8B60] leading-relaxed">
          Experience the joy of having a furry companion, without the lifelong commitment.
        </p>

        {/* Featured Editorial Image */}
        <div className="pt-2">
          <div className="rounded-3xl overflow-hidden border border-stone-200 shadow-md aspect-16/9 bg-stone-100">
            <img
              src={CAMPAIGN_IMAGES.dogPark}
              alt="Foster carer walking a cheerful rescue dog along an Adelaide riverside trail"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-xs text-stone-500 mt-2.5">
            Short-term fostering gives Adelaide shelter pets vital rest and companionship outside busy kennel environments.
          </p>
        </div>
      </header>

      {/* Main Article Body */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-stone-200 shadow-xs space-y-10 text-stone-700 text-base leading-relaxed">
        {/* Opening Prose */}
        <section className="space-y-4">
          <p>
            Have you ever wished you could come home to a wagging tail or a friendly little meow, but worried about the responsibility of owning a pet full-time?
          </p>
          <p className="font-semibold text-[#333333]">
            You're definitely not alone.
          </p>
          <p>
            For many animal lovers in South Australia, adopting a dog or cat is a big decision. Between work, travel, finances and everyday responsibilities, having a pet permanently isn't always practical.
          </p>
          <p>
            But what if you could enjoy their company, give them a loving home and make a real difference in their lives, even for just a few days?
          </p>
          <p>
            That's where <strong className="text-[#333333]">short-term pet fostering</strong> comes in.
          </p>
        </section>

        <hr className="border-stone-200/80" />

        {/* Section 1 */}
        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#333333] font-display">
            What Is Short-Term Pet Fostering?
          </h2>
          <p>
            Short-term fostering means temporarily welcoming a dog or cat into your home while they wait for their forever family.
          </p>
          <p>
            Instead of committing to years of pet ownership, you can care for an animal for as little as <strong className="text-[#333333]">48 hours to two weeks</strong>, depending on the shelter and the animal's needs.
          </p>
          <p>
            Whether it's a playful puppy who loves attention or a quiet cat who just wants somewhere comfortable to nap, every animal deserves a little love.
          </p>
          <p>
            And sometimes, a few days in a safe, caring home can make a wonderful difference.
          </p>
        </section>

        {/* Inline Editorial Photo */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center p-5 sm:p-6 bg-[#FFF9F2] rounded-2xl border border-stone-200/80">
          <div className="sm:col-span-5 rounded-xl overflow-hidden aspect-4/3 border border-stone-200">
            <img
              src={CAMPAIGN_IMAGES.catCozy}
              alt="Rescue cat resting comfortably on a cream linen couch near a sunlit window"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="sm:col-span-7 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5E8B60]">
              <ShieldCheck className="w-4 h-4" />
              <span>$0 Out-of-Pocket Guarantee</span>
            </div>
            <h3 className="text-lg font-bold text-[#333333] font-display">
              Supplies &amp; Vet Care Covered
            </h3>
            <p className="text-sm text-stone-600">
              Participating South Australian shelters provide food, bedding, litter, crates, and approved veterinary care so cost never stands in the way of helping.
            </p>
          </div>
        </div>

        {/* Section 2 */}
        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#333333] font-display">
            All the Love, Without the Financial Pressure
          </h2>
          <p>
            One of the biggest concerns about having a pet is the cost.
          </p>
          <p>
            Food, veterinary appointments, bedding and other essentials can add up quickly. Fortunately, fostering doesn't have to come with the same financial responsibilities as pet ownership.
          </p>
          <p>
            Through our participating animal shelter partners in South Australia, <strong className="text-[#333333]">100% of approved food, supplies and veterinary care costs are covered</strong>.
          </p>
          <p>
            That means you can focus on what really matters: spending time together, building trust and making your temporary companion feel at home.
          </p>
          <p className="font-semibold text-[#333333]">
            Your main contribution? A welcoming space, a little patience and plenty of love.
          </p>
        </section>

        <hr className="border-stone-200/80" />

        {/* Section 3 */}
        <section className="space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#333333] font-display">
            Keeping Your Foster Pet Safe and Happy
          </h2>
          <p>
            Bringing an unfamiliar animal into your home is exciting, but their safety and comfort should always come first.
          </p>
          <p>
            Before welcoming your new companion, consider a few simple things:
          </p>

          <ul className="space-y-3 pt-1">
            <li className="flex items-start gap-3 p-4 rounded-2xl bg-[#FFF9F2] border border-stone-200/70">
              <CheckCircle2 className="w-5 h-5 text-[#5E8B60] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#333333]">Create a safe space:</strong>{' '}
                <span>Set up a quiet, comfortable area where your foster pet can relax and settle in.</span>
              </div>
            </li>
            <li className="flex items-start gap-3 p-4 rounded-2xl bg-[#FFF9F2] border border-stone-200/70">
              <CheckCircle2 className="w-5 h-5 text-[#5E8B60] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#333333]">Pet-proof your home:</strong>{' '}
                <span>Keep electrical cords, toxic plants, cleaning products and small objects out of reach.</span>
              </div>
            </li>
            <li className="flex items-start gap-3 p-4 rounded-2xl bg-[#FFF9F2] border border-stone-200/70">
              <CheckCircle2 className="w-5 h-5 text-[#5E8B60] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#333333]">Introduce family members slowly:</strong>{' '}
                <span>Give your foster pet time to adjust, especially if you already have children or other animals.</span>
              </div>
            </li>
            <li className="flex items-start gap-3 p-4 rounded-2xl bg-[#FFF9F2] border border-stone-200/70">
              <CheckCircle2 className="w-5 h-5 text-[#5E8B60] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#333333]">Follow shelter instructions:</strong>{' '}
                <span>Every animal has different needs. Make sure you understand their feeding routine, exercise requirements and any medical care.</span>
              </div>
            </li>
          </ul>

          <p>
            Most importantly, remember that some rescue animals need time to feel comfortable. A little patience can go a long way towards helping them feel safe.
          </p>
        </section>

        <hr className="border-stone-200/80" />

        {/* Section 4 */}
        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#333333] font-display">
            Looking for an Animal Shelter Near Me?
          </h2>
          <p>
            If you've ever searched for <strong className="text-[#333333]">“animal shelter near me”</strong> or <strong className="text-[#333333]">“pet shelter near me”</strong>, you might already be thinking about how you can help animals in your community.
          </p>
          <p>
            Across South Australia, animal rescue organisations rely on foster carers to provide temporary homes for pets that need extra care, socialisation or simply a break from the shelter environment.
          </p>
          <p>
            Organisations such as RSPCA South Australia and Animal Welfare League SA offer fostering opportunities, with arrangements depending on each animal's needs.
          </p>
          <p>
            You don't necessarily need a huge backyard or years of pet ownership experience. What matters most is finding a suitable match between your lifestyle, home and the animal.
          </p>

          <div className="pt-2">
            <button
              onClick={onOpenShelters}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#5E8B60] bg-[#EBF3EC] hover:bg-[#dceadf] rounded-xl transition-colors"
            >
              <MapPin className="w-4 h-4" />
              <span>Browse Adelaide Partner Shelter Directory</span>
            </button>
          </div>
        </section>

        <hr className="border-stone-200/80" />

        {/* Section 5 */}
        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#333333] font-display">
            A Little Time, A Lot of Love
          </h2>
          <p>
            The best part of fostering isn't just having a cute companion around.
          </p>
          <p>
            It's watching a nervous dog slowly become comfortable enough to play. It's seeing a shy cat curl up beside you for the first time. It's knowing that your kindness has helped an animal feel safe and loved.
          </p>
          <p>
            And when it's time to say goodbye, you're helping them move one step closer to their forever home.
          </p>
        </section>

        {/* Closing Call to Action */}
        <section className="bg-gradient-to-br from-[#5E8B60] to-[#3F6341] text-white rounded-2xl p-6 sm:p-10 space-y-5 shadow-md">
          <div className="space-y-2">
            <p className="text-xl sm:text-2xl font-extrabold font-display text-[#FFF9F2]">
              Not ready to adopt? You can still make a difference.
            </p>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              Explore short-term fostering opportunities in South Australia today and discover how a few days of your time could mean so much to an animal in need.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <button
              onClick={() => onNavigate('quiz')}
              className="px-6 py-3.5 bg-[#F4A261] hover:bg-[#e76f51] text-white font-bold text-sm sm:text-base rounded-xl shadow-md transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>Find Your 60-Second Foster Match</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('apply')}
              className="px-6 py-3.5 bg-white text-[#3F6341] hover:bg-stone-100 font-bold text-sm sm:text-base rounded-xl shadow-xs transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>Apply to Foster</span>
            </button>
          </div>
        </section>
      </div>
    </article>
  );
};
