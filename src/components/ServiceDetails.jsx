// ============================================
// SERVICE DETAILS COMPONENT
// ============================================

import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function ServiceDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [serviceData, setServiceData] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    // Try to get service data from sessionStorage
    const storedService = sessionStorage.getItem(`service_${id}`);
    if (storedService) {
      setServiceData(JSON.parse(storedService));
    } else {
      // Fallback to default service data
      setServiceData({
        id: 1,
        title: 'Digital Marketing Solutions',
        category: 'Marketing',
        icon: 'bi-megaphone',
        duration: '3-6 months',
        manager: 'Sarah Johnson',
        contact: '+1 (555) 123-4567',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
        description: 'Qui laudantium consequatur laborum sit qui ad sapiente dila parde sonata rager a videna mareta paulona marka',
        overview: [
          'Comprehensive digital marketing strategy designed to elevate your brand presence and drive measurable results across all digital channels.',
          'Our approach combines data-driven insights with creative excellence to deliver campaigns that resonate with your target audience and achieve your business objectives.'
        ]
      });
    }
  }, [id]);

  const handleClose = () => {
    // If opened in new tab, close the tab
    if (window.opener) {
      window.close();
    } else {
      // Otherwise navigate home
      navigate('/');
    }
  };

  if (!serviceData) {
    return <div>Loading...</div>;
  }

  const features = [
    {
      icon: 'bi-graph-up',
      title: 'Business Analytics',
      description: 'Advanced analytics and reporting to track performance and optimize campaigns for maximum ROI.'
    },
    {
      icon: 'bi-lightning-charge',
      title: 'Fast Implementation',
      description: 'Rapid deployment of marketing strategies with agile methodologies for quick results.'
    },
    {
      icon: 'bi-shield-check',
      title: 'Data Security',
      description: 'Enterprise-grade security measures to protect your business and customer data.'
    },
    {
      icon: 'bi-people',
      title: 'Expert Team',
      description: 'Dedicated team of marketing professionals with years of industry experience.'
    }
  ];

  return (
    <div className="service-details-page dark-background">
      
      {/* Header with Close Button */}
      <div className="service-details-header">
        <div className="container">
          <div className="header-content">
            <h1>Service Details</h1>
            <button className="close-button" onClick={handleClose} title="Close">
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
          <nav className="breadcrumb-nav">
            <span onClick={() => navigate('/')} style={{cursor: 'pointer'}}>Home</span>
            <span className="separator">/</span>
            <span className="current">Service Details</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="container service-details-container">
        <div className="row">

          {/* Left Side - Service Content */}
          <div className="col-lg-8">
            
            {/* Service Image */}
            <div className="service-image-wrapper">
              <img 
                src={serviceData.image} 
                alt={serviceData.title} 
                className="img-fluid service-main-image"
              />
            </div>

            {/* Service Overview */}
            <div className="service-overview">
              <h2>{serviceData.title}</h2>
              {serviceData.overview ? (
                serviceData.overview.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))
              ) : (
                <>
                  <p>Qui laudantium consequatur laborum sit qui ad sapiente dila parde sonata rager a videna mareta paulona marka. Aut quiatem. Ut earum tempore quidem qui recusandae distinctio quo.</p>
                  <p>Et officiis id est ad voluptates sint quia architecto aut soluta eum voluptatum rerum illo mara. Ut earum tempore quidem qui recusandae distinctio quo. Veniam maiores eos cumque distinctio.</p>
                </>
              )}
            </div>

            {/* Service Features */}
            <div className="service-features">
              <h2>Key Features</h2>
              <div className="row">
                {features.map((feature, index) => (
                  <div key={index} className="col-md-6 mb-4">
                    <div className="feature-item">
                      <div className="feature-icon">
                        <i className={feature.icon}></i>
                      </div>
                      <div className="feature-content">
                        <h4>{feature.title}</h4>
                        <p>{feature.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Services */}
            <div className="related-services">
              <h2>Related Services</h2>
              <div className="row">
                <div className="col-md-6">
                  <div className="related-service-item">
                    <div className="related-icon">
                      <i className="bi bi-graph-up-arrow"></i>
                    </div>
                    <div className="related-content">
                      <h4>Business Analytics</h4>
                      <p>Comprehensive business intelligence and data analytics solutions.</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="related-service-item">
                    <div className="related-icon">
                      <i className="bi bi-rocket-takeoff"></i>
                    </div>
                    <div className="related-content">
                      <h4>Growth Strategy</h4>
                      <p>Strategic planning and execution for business growth and expansion.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Side - Service Information */}
          <div className="col-lg-4">
            <div className="service-info-card">
              <h3>Service Information</h3>
              
              <div className="info-item">
                <div className="info-icon">
                  <i className="bi bi-clock"></i>
                </div>
                <div className="info-content">
                  <label>Project Duration</label>
                  <p>{serviceData.duration}</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">
                  <i className="bi bi-person-badge"></i>
                </div>
                <div className="info-content">
                  <label>Project Manager</label>
                  <p>{serviceData.manager}</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">
                  <i className="bi bi-telephone"></i>
                </div>
                <div className="info-content">
                  <label>Contact Support</label>
                  <p>{serviceData.contact}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
