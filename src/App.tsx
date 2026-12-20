import { useCallback, useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { AboutAndWhySection } from './components/AboutAndWhySection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { LocationSection } from './components/LocationSection';
import { MenuManagerDrawer } from './components/MenuManagerDrawer';
import { MenuSection } from './components/MenuSection';
import { OrderModal } from './components/OrderModal';
import { OrdersAdminDrawer } from './components/OrdersAdminDrawer';
import { ReviewsSection } from './components/ReviewsSection';
import { SignatureSection } from './components/SignatureSection';
import {
  DEFAULT_MENU_ITEMS,
  MENU_STORAGE_KEY,
  type MenuItem,
} from './data/menuData';

function loadInitialMenu(): MenuItem[] {
  try {
    const saved = window.localStorage.getItem(MENU_STORAGE_KEY);
    if (!saved) return DEFAULT_MENU_ITEMS;
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Fallback to defaults if storage is unavailable or invalid
  }
  return DEFAULT_MENU_ITEMS;
}

export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(loadInitialMenu);
  const [selectedCategory, setSelectedCategory] =
    useState<string>('All Highlights');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [heroTone, setHeroTone] = useState<'light' | 'dark'>('light');
  const [orderOpen, setOrderOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<string | null>(null);
  const [managerOpen, setManagerOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);

  // Persist owner menu edits locally
  useEffect(() => {
    try {
      window.localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(menuItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [menuItems]);

  // Track active nav section during scroll
  useEffect(() => {
    const sectionIds = ['home', 'menu', 'about', 'gallery', 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleOpenOrder = useCallback((dishName?: string) => {
    setSelectedDish(dishName ?? null);
    setOrderOpen(true);
  }, []);

  const handleExploreCategory = useCallback((category: string) => {
    setSelectedCategory(category);
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleResetMenu = useCallback(() => {
    setMenuItems(DEFAULT_MENU_ITEMS);
    try {
      window.localStorage.removeItem(MENU_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#241711] text-[#F7EBDD]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-[#D7A65B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#241711]"
      >
        Skip to main content
      </a>

      <Header
        activeSection={activeSection}
        heroTone={heroTone}
        onOpenOrder={() => handleOpenOrder()}
      />

      <main id="main-content">
        <HeroSlider
          onSlideToneChange={setHeroTone}
          onExploreCategory={handleExploreCategory}
          onOpenOrder={() => handleOpenOrder()}
        />

        <SignatureSection
          items={menuItems}
          onViewCategory={handleExploreCategory}
          onOrderDish={handleOpenOrder}
        />

        <MenuSection
          items={menuItems}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onOrderDish={handleOpenOrder}
          onOpenManager={() => setManagerOpen(true)}
          onOpenOrders={() => setOrdersOpen(true)}
        />

        <AboutAndWhySection onOpenOrder={() => handleOpenOrder()} />

        <ReviewsSection />

        <GallerySection />

        <LocationSection onOpenOrder={() => handleOpenOrder()} />
      </main>

      <Footer />

      {/* Compact Mobile-Only Floating Order Button */}
      <button
        type="button"
        onClick={() => handleOpenOrder()}
        className="fixed right-4 bottom-4 z-30 inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#D7A65B] px-5 text-xs font-semibold tracking-[0.06em] text-[#241711] uppercase shadow-[0_12px_30px_-8px_rgba(0,0,0,0.6)] transition-transform hover:scale-[1.03] sm:hidden"
      >
        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
        Order Now
      </button>

      <OrderModal
        isOpen={orderOpen}
        menuItems={menuItems}
        selectedDish={selectedDish}
        onClose={() => setOrderOpen(false)}
      />

      <MenuManagerDrawer
        isOpen={managerOpen}
        items={menuItems}
        onClose={() => setManagerOpen(false)}
        onUpdateItems={setMenuItems}
        onResetDefaults={handleResetMenu}
      />

      <OrdersAdminDrawer
        isOpen={ordersOpen}
        onClose={() => setOrdersOpen(false)}
      />
    </div>
  );
}
