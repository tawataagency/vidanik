import { useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { applyBrandCssVariables } from './data/brand';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { StoryModal } from './components/StoryModal';
import { CartDrawer } from './components/CartDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { MobileMenuDrawer } from './components/MobileMenuDrawer';
import { PreviewInfoModal } from './components/PreviewInfoModal';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';

function ToastBanner() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-22 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[var(--brand-dark)] text-white text-xs font-semibold shadow-xl border border-white/15 whitespace-nowrap"
    >
      {toastMessage}
    </div>
  );
}

function AppShell() {
  useEffect(() => {
    applyBrandCssVariables();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--brand-background)] text-[var(--brand-text)]">
      <Header />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      {/* Shared Overlays & Drawers */}
      <StoryModal />
      <CartDrawer />
      <SearchOverlay />
      <MobileMenuDrawer />
      <PreviewInfoModal />
      <ToastBanner />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </HashRouter>
  );
}
