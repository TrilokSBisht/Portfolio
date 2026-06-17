// ============================================
// SCROLL TO TOP COMPONENT
// ============================================
// Automatically scrolls window to top when route changes
// This improves user experience during navigation
// Usage: Place inside <Router> but before <Routes>
// ============================================

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  // Get current route pathname
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top smoothly whenever pathname changes
    window.scrollTo({
      top: 0,
      behavior: 'smooth' // Smooth scroll animation
    });
  }, [pathname]); // Re-run effect when pathname changes

  return null; // Component doesn't render any visible content
}
