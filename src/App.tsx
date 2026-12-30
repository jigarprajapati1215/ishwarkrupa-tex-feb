import { useCallback, useEffect, useState } from 'react';
import { CurtainIntro } from './components/CurtainIntro';
import { Header, NAV_ITEMS } from './components/Header';
import { Ticker } from './components/Ticker';
import { Hero } from './components/Hero';
import { MoodGrid } from './components/MoodGrid';
import { TryTheLook } from './components/TryTheLook';
import { PickASilk } from './components/PickASilk';
import { SilkRack } from './components/SilkRack';
import { OurStory } from './components/OurStory';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { InquiryModal, type InquiryItem } from './components/InquiryModal';
import type { RackSaree, SilkPoster } from './data/catalog';

function App() {
  const [showCurtain, setShowCurtain] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [activeLook, setActiveLook] = useState(0);
  const [detailMode, setDetailMode] = useState(false);
  const [inquiryItem, setInquiryItem] = useState<InquiryItem | null>(null);

  const navigateTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.1, 0.3] }
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleMoodSelect = (lookIndex: number) => {
    setActiveLook(lookIndex);
    setDetailMode(true);
    navigateTo('try-the-look');
  };

  const handlePosterPreview = (poster: SilkPoster) => {
    setInquiryItem({
      title: poster.title,
      subtitle: poster.subtitle,
      fabric: poster.fabric,
      detail: poster.detail,
      price: poster.price,
      image: poster.cutout,
      bg: poster.bg,
      accent: poster.accent,
      ink: poster.ink,
      isCutout: true,
    });
  };

  const handleRackInquiry = (saree: RackSaree) => {
    setInquiryItem({
      title: saree.name,
      subtitle: 'From the Atelier Rail',
      fabric: saree.fabric,
      detail: saree.note,
      price: 'Wholesale quote on request',
      image: saree.image,
      bg: 'linear-gradient(155deg, #6A0D1B 0%, #3A060E 100%)',
      accent: '#E8CF85',
      ink: '#FAF6F0',
      isCutout: false,
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0]">
      {showCurtain && <CurtainIntro onComplete={() => setShowCurtain(false)} />}

      <Header activeSection={activeSection} onNavigate={navigateTo} />
      <Ticker />

      <main>
        <Hero
          onExplore={() => navigateTo('moods')}
          onTryLook={() => navigateTo('try-the-look')}
        />
        <MoodGrid onSelectMood={handleMoodSelect} />
        <TryTheLook
          activeLook={activeLook}
          setActiveLook={setActiveLook}
          detailMode={detailMode}
          setDetailMode={setDetailMode}
        />
        <PickASilk onPreview={handlePosterPreview} />
        <SilkRack onInquire={handleRackInquiry} />
        <OurStory />
        <Contact onNavigate={navigateTo} />
      </main>

      <Footer onNavigate={navigateTo} />

      <InquiryModal item={inquiryItem} onClose={() => setInquiryItem(null)} />
    </div>
  );
}

export default App;
