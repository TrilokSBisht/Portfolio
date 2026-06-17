// ============================================
// ALL SERVICES PAGE - Placeholder for Future Content
// ============================================

import { useNavigate } from 'react-router-dom';

export default function AllServices() {
  const navigate = useNavigate();

  return (
    <div className="all-services-page dark-background">
      
      {/* Header */}
      <div className="all-services-header">
        <div className="container">
          <div className="header-content">
            <h1>All Services</h1>
            <button className="close-button" onClick={() => navigate('/')} title="Back to Home">
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
          <nav className="breadcrumb-nav">
            <span onClick={() => navigate('/')} style={{cursor: 'pointer'}}>Home</span>
            <span className="separator">/</span>
            <span className="current">All Services</span>
          </nav>
        </div>
      </div>

      {/* Placeholder Content */}
      <div className="container all-services-container">
        <div className="placeholder-content">
          <i className="bi bi-tools"></i>
          <h2>Coming Soon</h2>
          <p>This page is under construction. Check back soon for our complete services catalog.</p>
        </div>
      </div>

    </div>
  );
}
