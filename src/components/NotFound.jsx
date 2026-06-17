// ============================================
// NOT FOUND (404) PAGE COMPONENT
// ============================================
// Displays when user navigates to a non-existent route
// Provides user-friendly message and navigation back home
// ============================================

import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section 
      className="not-found section" 
      style={{ 
        minHeight: '80vh',           // Take most of viewport height
        display: 'flex',             // Flexbox for centering
        alignItems: 'center',        // Center vertically
        justifyContent: 'center',    // Center horizontally
        textAlign: 'center',         // Center text
        padding: '2rem'              // Padding for mobile
      }}
    >
      <div className="container">
        {/* Large 404 Number */}
        <h1 style={{ 
          fontSize: '8rem', 
          fontWeight: 'bold', 
          color: 'var(--accent-color, #0d6efd)',
          marginBottom: '1rem',
          lineHeight: '1'
        }}>
          404
        </h1>
        
        {/* Page Not Found Title */}
        <h2 style={{ 
          fontSize: '2rem',
          marginBottom: '1rem',
          color: '#333'
        }}>
          Page Not Found
        </h2>
        
        {/* Description */}
        <p style={{ 
          marginBottom: '2rem', 
          color: '#666',
          fontSize: '1.1rem',
          maxWidth: '500px',
          margin: '0 auto 2rem'
        }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        
        {/* Back to Home Button */}
        <Link 
          to="/" 
          style={{
            display: 'inline-block',
            padding: '0.875rem 2.5rem',
            borderRadius: '50px',        // Curved corners (pill shape)
            textDecoration: 'none',
            backgroundColor: 'var(--accent-color, #0d6efd)',
            color: '#ffffff',
            fontWeight: '600',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 15px rgba(13, 110, 253, 0.3)'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(13, 110, 253, 0.4)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(13, 110, 253, 0.3)';
          }}
        >
          <i className="bi bi-house-door" style={{ marginRight: '0.5rem' }}></i>
          Go Back Home
        </Link>
      </div>
    </section>
  );
}
