import React, { useState, useEffect, useCallback, useRef } from 'react';
import { PageId } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/pages/HomePage';
import { HowItWorksPage } from './components/pages/HowItWorksPage';
import { MatchQuizPage } from './components/pages/MatchQuizPage';
import { OutdoorVolunteeringPage } from './components/pages/OutdoorVolunteeringPage';
import { FosterStoriesPage } from './components/pages/FosterStoriesPage';
import { BlogPage } from './components/pages/BlogPage';
import { EligibilityModal } from './components/EligibilityModal';
import { ShelterDirectoryModal } from './components/ShelterDirectoryModal';
import { ContactModal } from './components/ContactModal';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Home',
  'how-it-works': 'How It Works',
  quiz: 'Match Quiz',
  outdoor: 'Outdoor & Volunteering',
  stories: 'Stories',
  blog: 'Blog',
  apply: 'Apply to Foster',
};

const getInitialPage = (): PageId => {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'apply') return 'home';
  const validPages: PageId[] = ['home', 'how-it-works', 'quiz', 'outdoor', 'stories', 'blog'];
  return validPages.includes(hash as PageId) ? (hash as PageId) : 'home';
};

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [eligibilityOpen, setEligibilityOpen] = useState(false);
  const [sheltersOpen, setSheltersOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const lastTrackedPageRef = useRef<PageId | null>(null);

  const scrollToApplySection = useCallback(() => {
    requestAnimationFrame(() => {
      setTimeout(() => {
        const el = document.getElementById('apply');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    });
  }, []);

  // Sync hash routing on load and hashchange without modifying query string parameters
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'apply') {
        setActivePage('home');
        scrollToApplySection();
        return;
      }

      const validPages: PageId[] = ['home', 'how-it-works', 'quiz', 'outdoor', 'stories', 'blog'];
      if (validPages.includes(hash as PageId)) {
        setActivePage(hash as PageId);
      }
    };

    if (window.location.hash === '#apply') {
      scrollToApplySection();
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [scrollToApplySection]);

  // Track initial load and SPA page navigation in GA4 with consistent page_title ("Home" for homepage)
  useEffect(() => {
    if (lastTrackedPageRef.current === activePage) return;
    lastTrackedPageRef.current = activePage;

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_title: PAGE_TITLES[activePage],
        page_location: window.location.href,
      });
    }
  }, [activePage]);

  const navigateTo = (page: PageId) => {
    if (page === 'apply') {
      setActivePage('home');
      if (window.location.hash !== '#apply') {
        window.location.hash = 'apply';
      } else {
        scrollToApplySection();
      }
      return;
    }

    setActivePage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyWithMatch = () => {
    navigateTo('apply');
  };

  const handleApplyForShelter = () => {
    navigateTo('apply');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F2] text-[#333333]">
      {/* Navigation */}
      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        onOpenEligibility={() => setEligibilityOpen(true)}
        onOpenShelters={() => setSheltersOpen(true)}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onOpenEligibility={() => setEligibilityOpen(true)}
            onOpenShelters={() => setSheltersOpen(true)}
          />
        )}

        {activePage === 'how-it-works' && (
          <HowItWorksPage
            onNavigate={navigateTo}
            onOpenContact={() => setContactOpen(true)}
          />
        )}

        {activePage === 'quiz' && (
          <MatchQuizPage
            onNavigate={navigateTo}
            onApplyWithMatch={handleApplyWithMatch}
          />
        )}

        {activePage === 'outdoor' && (
          <OutdoorVolunteeringPage
            onNavigate={navigateTo}
            onOpenContact={() => setContactOpen(true)}
          />
        )}

        {activePage === 'stories' && (
          <FosterStoriesPage
            onNavigate={navigateTo}
            onOpenContact={() => setContactOpen(true)}
          />
        )}

        {activePage === 'blog' && (
          <BlogPage
            onNavigate={navigateTo}
            onOpenShelters={() => setSheltersOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={navigateTo}
        onOpenShelters={() => setSheltersOpen(true)}
        onOpenContact={() => setContactOpen(true)}
      />

      {/* Interactive Modals */}
      <EligibilityModal
        isOpen={eligibilityOpen}
        onClose={() => setEligibilityOpen(false)}
        onNavigate={navigateTo}
      />

      <ShelterDirectoryModal
        isOpen={sheltersOpen}
        onClose={() => setSheltersOpen(false)}
        onApplyForShelter={handleApplyForShelter}
      />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
