import { useEffect, useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';
import {
  parseRoute,
  buildRouteUrl,
  PAGE_TITLES,
  type PageId,
  type RouteState,
} from './utils/navigation';

export default function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    parseRoute(window.location.pathname, window.location.search, window.location.hash)
  );

  useEffect(() => {
    document.title = PAGE_TITLES[route.page];
  }, [route.page]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname, window.location.search, window.location.hash));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback(
    (page: PageId, options?: { serviceId?: string | null; sectionHash?: string | null }) => {
      const nextUrl = buildRouteUrl(page, options);
      const nextRoute: RouteState = {
        page,
        serviceId: options?.serviceId ?? null,
        sectionHash: options?.sectionHash ?? null,
      };

      if (window.location.pathname + window.location.search + window.location.hash !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }
      setRoute(nextRoute);

      if (!options?.sectionHash) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#15283D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#071D35] focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header currentPage={route.page} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        <div key={route.page} className="animate-page-enter">
          {route.page === 'home' && <HomePage onNavigate={handleNavigate} />}
          {route.page === 'about' && <AboutPage onNavigate={handleNavigate} />}
          {route.page === 'services' && (
            <ServicesPage sectionHash={route.sectionHash} onNavigate={handleNavigate} />
          )}
          {route.page === 'contact' && (
            <ContactPage preselectedServiceId={route.serviceId} />
          )}
        </div>
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
