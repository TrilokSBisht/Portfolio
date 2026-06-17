// ============================================
// MAIN APP COMPONENT - FINAL VERSION
// ============================================
// Root component of the portfolio application
// 
// Features:
// - React Router for page navigation
// - AOS (Animate On Scroll) initialization
// - Automatic scroll-to-top on route change
// - 404 Not Found page handling
// - Modular component structure
// ============================================

import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// ============================================
// UTILITY COMPONENTS
// ============================================
import ScrollToTop from './components/ScrollToTop'; // Auto-scroll on route change

// ============================================
// LAYOUT COMPONENTS
// ============================================
import Header from './components/Header';       // Navigation bar
import NotFound from './components/NotFound';   // 404 page

// ============================================
// MAIN PAGE SECTIONS (Homepage)
// ============================================
import Hero from './components/Hero';               // Landing section
import About from './components/About';             // About me section
import Resume from './components/Resume';           // Experience & education
import Portfolio from './components/Portfolio';     // Projects showcase
import Services from './components/Services';       // Services offered
import Testimonials from './components/Testimonials'; // Client reviews
import Contact from './components/Contact';         // Contact form

// ============================================
// DETAIL PAGES (Separate Routes)
// ============================================
import PortfolioDetails from './components/PortfolioDetails'; // Single project view
import ServiceDetails from './components/ServiceDetails';     // Single service view
import AllServices from './components/AllServices';           // Complete services list
import AddTestimonial from './components/AddTestimonial';     // Testimonial submission form

// ============================================
// MAIN PAGE COMPONENT
// ============================================
// Combines all homepage sections in vertical layout
// Each section is independently scrollable
// Used for the root "/" route
// ============================================
function MainPage() {
  return (
    <>
      {/* Hero/Landing Section - First impression */}
      <Hero />
      
      {/* About Section - Personal bio and skills */}
      <About />
      
      {/* Resume Section - Professional experience */}
      <Resume />
      
      {/* Portfolio Section - Project showcase grid */}
      <Portfolio />
      
      {/* Services Section - What I offer */}
      <Services />
      
      {/* Testimonials Section - Client feedback */}
      <Testimonials />
      
      {/* Contact Section - Get in touch form */}
      <Contact />
    </>
  );
}

// ============================================
// MAIN APP COMPONENT
// ============================================
// Application root that manages:
// - Routing logic
// - Global animations (AOS)
// - Layout structure
// ============================================
function App() {
  
  // ============================================
  // AOS (ANIMATE ON SCROLL) INITIALIZATION
  // ============================================
  // Runs once when app loads
  // Configures scroll-triggered animations
  // ============================================
  useEffect(() => {
    // Check if AOS library is loaded globally (via CDN in index.html)
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 600,           // Animation takes 600ms
        easing: 'ease-in-out',   // Smooth easing function
        once: true,              // Animate only once (not on scroll up)
        mirror: false            // Don't animate when scrolling past
      });
    }
    
    // ============================================
    // CLEANUP FUNCTION
    // ============================================
    // Runs when component unmounts or before re-running effect
    // Refreshes AOS to handle dynamic content
    // ============================================
    return () => {
      if (typeof AOS !== 'undefined') {
        AOS.refresh();
      }
    };
  }, []); // Empty array = run only once on mount

  // ============================================
  // APPLICATION RENDER
  // ============================================
  return (
    <Router>
      {/* ============================================ */}
      {/* SCROLL TO TOP UTILITY */}
      {/* Automatically scrolls to top on route change */}
      {/* Must be inside <Router> to access useLocation() */}
      {/* ============================================ */}
      <ScrollToTop />
      
      {/* ============================================ */}
      {/* HEADER - NAVIGATION BAR */}
      {/* Visible on all pages */}
      {/* Sticky/fixed positioning handled in Header component */}
      {/* ============================================ */}
      <Header />
      
      {/* ============================================ */}
      {/* MAIN CONTENT AREA */}
      {/* All page content renders inside this tag */}
      {/* Provides semantic HTML structure */}
      {/* ============================================ */}
      <main className="main">
        <Routes>
          
          {/* ============================================ */}
          {/* ROUTE: HOMEPAGE */}
          {/* Path: / */}
          {/* Description: Main landing page with all sections */}
          {/* ============================================ */}
          <Route path="/" element={<MainPage />} />
          
          {/* ============================================ */}
          {/* ROUTE: PORTFOLIO DETAILS */}
          {/* Path: /portfolio-details/:id */}
          {/* Description: Detailed view of a single project */}
          {/* Parameter: :id - Project identifier (e.g., 1, 2, 3) */}
          {/* Example: /portfolio-details/5 */}
          {/* ============================================ */}
          <Route path="/portfolio-details/:id" element={<PortfolioDetails />} />
          
          {/* ============================================ */}
          {/* ROUTE: SERVICE DETAILS */}
          {/* Path: /service-details/:id */}
          {/* Description: Detailed view of a single service */}
          {/* Parameter: :id - Service identifier */}
          {/* Example: /service-details/web-design */}
          {/* ============================================ */}
          <Route path="/service-details/:id" element={<ServiceDetails />} />
          
          {/* ============================================ */}
          {/* ROUTE: ALL SERVICES */}
          {/* Path: /all-services */}
          {/* Description: Complete catalog of all services */}
          {/* No parameters required */}
          {/* ============================================ */}
          <Route path="/all-services" element={<AllServices />} />
          
          {/* ============================================ */}
          {/* ROUTE: ADD TESTIMONIAL */}
          {/* Path: /add-testimonial */}
          {/* Description: Form for clients to submit reviews */}
          {/* Allows users to add their feedback */}
          {/* ============================================ */}
          <Route path="/add-testimonial" element={<AddTestimonial />} />
          
          {/* ============================================ */}
          {/* ROUTE: 404 NOT FOUND (CATCH-ALL) */}
          {/* Path: * (wildcard - matches any unmatched route) */}
          {/* Description: Fallback for invalid URLs */}
          {/* Examples: /invalid, /random-page, /xyz123 */}
          {/* This must be the LAST route */}
          {/* ============================================ */}
          <Route path="*" element={<NotFound />} />
          
        </Routes>
      </main>
      
      {/* ============================================ */}
      {/* FOOTER (OPTIONAL) */}
      {/* Uncomment below to add footer across all pages */}
      {/* Create Footer.jsx component first */}
      {/* ============================================ */}
      {/* <Footer /> */}
      
    </Router>
  );
}

// ============================================
// EXPORT APP COMPONENT
// ============================================
// Makes App available for import in main.jsx/index.js
// This is the entry point for React rendering
// ============================================
export default App;
