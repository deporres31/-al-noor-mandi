import { useEffect, useState } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import OrderTrackingSection from './components/OrderTrackingSection';
import AboutSection from './components/AboutSection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import AdminDashboard from './components/admin/AdminDashboard';

function isAdminPath(pathname) {
  return pathname === '/admin' || pathname.startsWith('/admin/');
}

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [trackedOrderId, setTrackedOrderId] = useState('');
  const [ordersVersion, setOrdersVersion] = useState(0);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (targetPath) => {
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
      setPathname(targetPath);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  if (isAdminPath(pathname)) {
    return <AdminDashboard onNavigateHome={() => navigateTo('/')} />;
  }

  const handleTrackOrder = (orderId) => {
    setTrackedOrderId(orderId);
    const trackingEl = document.getElementById('track-order');
    trackingEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <CartProvider>
      <Header onTrackOrder={handleTrackOrder} />
      <main>
        <Hero />
        <MenuSection />
        <OrderTrackingSection
          key={`${trackedOrderId}-${ordersVersion}`}
          selectedOrderId={trackedOrderId}
        />
        <AboutSection />
        <GallerySection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <Footer onNavigateAdmin={() => navigateTo('/admin')} />
      <CartDrawer
        onOrderPlaced={() => setOrdersVersion((v) => v + 1)}
        onTrackOrder={handleTrackOrder}
      />
    </CartProvider>
  );
}
