import React, { useState, useEffect } from 'react';
import { Page } from './types';
import { AuthProvider, useAuth } from './context/AuthContext';
import { executeAuthMiddleware } from './middleware/authMiddleware';
import { Navbar } from './components/Navbar';
import { DockNav } from './components/DockNav';
import { Footer } from './components/Footer';
import { NotificationModal } from './components/NotificationModal';
import { ToastContainer } from './components/ToastContainer';
import { InboxDrawer } from './components/InboxDrawer';
import { AsciiLoader } from './components/AsciiLoader';
import { HomePage } from './pages/HomePage';
import { AakashavaniPage } from './pages/AakashavaniPage';
import { ProductsPage } from './pages/ProductsPage';
import { SwarmicComingSoonPage } from './pages/SwarmicComingSoonPage';
import { BlogPage } from './pages/BlogPage';
import { ApproachPage } from './pages/ApproachPage';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AuthPage } from './pages/AuthPage';
import { BetaDashboardPage } from './pages/BetaDashboardPage';
import { AdminOpsDashboardPage } from './pages/AdminOpsDashboardPage';
import { NotFoundPage } from './pages/NotFoundPage';

function AppContent() {
  const { currentUser, addToast, launchLiveBeta } = useAuth();
  const [isInboxOpen, setIsInboxOpen] = useState<boolean>(false);

  const getPageFromPath = (pathname: string): Page => {
    const cleanPath = pathname.toLowerCase().replace(/\/$/, '') || '/';
    if (cleanPath === '/') return 'home';
    // Decoy protection against scanners
    if (cleanPath === '/admin' || cleanPath === '/administrator' || cleanPath === '/admin.php') {
      return 'home';
    }
    // Hashed Admin Operations Gateway
    if (cleanPath === '/veiron-ops-9x2f8b1a' || cleanPath === '/ops-ctrl' || cleanPath === '/admin-ops') {
      return 'admin-ops';
    }
    // Beta Testing Workspace
    if (cleanPath === '/beta-testing-dashboard' || cleanPath === '/beta-dashboard' || cleanPath === '/beta') {
      return 'beta-dashboard';
    }
    // Products
    if (cleanPath === '/products') return 'products';
    if (cleanPath === '/swarmic') return 'swarmic';
    // Blogs & Research Dispatches
    if (cleanPath === '/blog' || cleanPath === '/blogs' || cleanPath.startsWith('/blog/') || cleanPath.startsWith('/blogs/')) return 'blog';
    // Support both /aakashavani and /akashavani routes
    if (cleanPath === '/aakashavani' || cleanPath === '/akashavani') return 'aakashavani';
    if (cleanPath === '/live' || cleanPath === '/preview' || cleanPath === '/preview-beta') return 'aakashavani';
    if (cleanPath === '/approach') return 'approach';
    if (cleanPath === '/applications') return 'applications';
    if (cleanPath === '/about') return 'about';
    if (cleanPath === '/contact') return 'contact';
    if (cleanPath === '/auth' || cleanPath === '/signin' || cleanPath === '/signup') return 'auth';
    if (cleanPath === '/404' || cleanPath === '/not-found') return '404';
    return '404';
  };

  const getPathFromPage = (page: Page): string => {
    switch (page) {
      case 'beta-dashboard': return '/beta-testing-dashboard';
      case 'admin-ops': return '/veiron-ops-9x2f8b1a';
      case 'products': return '/products';
      case 'swarmic': return '/swarmic';
      case 'blog': return '/blog';
      case 'aakashavani': return '/aakashavani';
      case 'approach': return '/approach';
      case 'applications': return '/applications';
      case 'about': return '/about';
      case 'contact': return '/contact';
      case 'auth': return '/auth';
      case '404': return '/404';
      default: return '/';
    }
  };

  const getTitleFromPage = (page: Page): string => {
    switch (page) {
      case 'beta-dashboard': return 'Beta Testing Workspace — Aakashavani | VEIRON';
      case 'admin-ops': return 'Veiron Ops Control — Administration Terminal';
      case 'products': return 'Products | VEIRON';
      case 'swarmic': return 'Swarmic — Coming Soon | VEIRON';
      case 'blog': return 'Veiron Research & Blogs | VEIRON';
      case 'aakashavani': return 'Aakashavani — Financial World Model | VEIRON';
      case 'approach': return 'The World-Model Approach | VEIRON';
      case 'applications': return 'Institutional Applications | VEIRON';
      case 'about': return 'Mission & Philosophy | VEIRON';
      case 'contact': return 'Contact & Briefing | VEIRON';
      case 'auth': return 'Sign In | VEIRON';
      case '404': return '404 — Recursive Manifold Collapse | VEIRON';
      default: return 'VEIRON — World Models for Institutions';
    }
  };

  const [currentPage, setCurrentPage] = useState<Page>(() => {
    return getPageFromPath(window.location.pathname);
  });
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [transitionLabel, setTransitionLabel] = useState<string>('SYNCHRONIZING WORLD MODEL...');

  // Detect whether current session landed from an incoming OAuth redirect (hash or code)
  const [hasIncomingOAuth] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const hash = window.location.hash || '';
    const search = window.location.search || '';
    return (
      hash.includes('access_token=') ||
      hash.includes('error=') ||
      search.includes('code=') ||
      search.includes('error=')
    );
  });

  useEffect(() => {
    const cleanPath = window.location.pathname.toLowerCase().replace(/\/$/, '') || '/';
    if (cleanPath === '/live' || cleanPath === '/preview' || cleanPath === '/preview-beta') {
      window.history.replaceState(null, '', '/aakashavani');
      setTimeout(() => {
        launchLiveBeta(handleNavigate);
      }, 300);
    }

    const handlePopState = () => {
      const page = getPageFromPath(window.location.pathname);
      setCurrentPage(page);
      setCurrentPath(window.location.pathname);
      document.title = getTitleFromPage(page);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // When OAuth authentication completes, automatically route user to Beta Workspace dashboard
  useEffect(() => {
    if (hasIncomingOAuth && currentUser) {
      handleNavigate('beta-dashboard');
    }
  }, [hasIncomingOAuth, currentUser]);

  const handleNavigate = (page: Page, customPath?: string) => {
    // Run Authentication & Authorization Middleware
    const middlewareResult = executeAuthMiddleware(page, currentUser);
    if (!middlewareResult.isAllowed) {
      addToast(
        'Access Restricted', 
        middlewareResult.reason || 'Authentication required to enter this clearance zone.', 
        'alert'
      );
      if (middlewareResult.redirectPage) {
        page = middlewareResult.redirectPage;
      }
    }

    const path = customPath || getPathFromPage(page);
    if (page === currentPage && window.location.pathname === path) return;
    setTransitionLabel(`RESOLVING VEIRON [${page.toUpperCase()}] RECURSIVE STATE...`);
    setIsTransitioning(true);
    setCurrentPage(page);
    setCurrentPath(path);
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    document.title = getTitleFromPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    setTimeout(() => {
      setIsTransitioning(false);
    }, 450);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F4F1] text-[#111111] selection:bg-[#E5182B]/20 selection:text-[#111111]">
      {/* Forced / Prompted System Notification Modal */}
      <NotificationModal />

      {/* Real-time System Toast Feed */}
      <ToastContainer />

      {/* Slide-over Institutional Inbox Drawer */}
      <InboxDrawer
        isOpen={isInboxOpen}
        onClose={() => setIsInboxOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* Top Navbar */}
      {currentPage !== 'home' && (
        <Navbar 
          currentPage={currentPage} 
          onNavigate={handleNavigate}
          onOpenInbox={() => setIsInboxOpen(true)}
          isTransitioning={isTransitioning}
          transitionLabel={transitionLabel}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'products' && <ProductsPage onNavigate={handleNavigate} />}
        {currentPage === 'swarmic' && <SwarmicComingSoonPage onNavigate={handleNavigate} />}
        {currentPage === 'blog' && <BlogPage onNavigate={handleNavigate} currentPath={currentPath} />}
        {currentPage === 'aakashavani' && <AakashavaniPage onNavigate={handleNavigate} />}
        {currentPage === 'beta-dashboard' && <BetaDashboardPage onNavigate={handleNavigate} />}
        {currentPage === 'admin-ops' && <AdminOpsDashboardPage onNavigate={handleNavigate} />}
        {currentPage === 'approach' && <ApproachPage onNavigate={handleNavigate} />}
        {currentPage === 'applications' && <ApplicationsPage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <ContactPage onNavigate={handleNavigate} />}
        {currentPage === 'auth' && <AuthPage onNavigate={handleNavigate} />}
        {currentPage === '404' && <NotFoundPage onNavigate={handleNavigate} />}
      </main>

      {/* Continuous Architectural Frame Rails matching Overview */}
      {currentPage !== 'home' && (
        <div className="pointer-events-none fixed top-0 bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[1120px] border-x border-[#E2E2DC] z-30 hidden lg:block" />
      )}

      {/* Global Footer */}
      {currentPage !== 'home' && <Footer onNavigate={handleNavigate} />}

      {/* Floating Application Bottom Navigation Dock */}
      <DockNav 
        currentPage={currentPage} 
        onNavigate={handleNavigate}
        onOpenInbox={() => setIsInboxOpen(true)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
