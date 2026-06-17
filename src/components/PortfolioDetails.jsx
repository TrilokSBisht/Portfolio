// ============================================
// PORTFOLIO DETAILS COMPONENT
// ============================================

import { useState, useEffect } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';

export default function PortfolioDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const { item } = location.state || {};

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Default data if no item passed
  const defaultItem = {
    id: 1,
    title: 'Capturing Moments',
    category: 'Photography',
    client: 'Victoria Technologies',
    date: '01 March, 2024',
    url: 'www.example.com',
    detailImages: [
      '/assets/img/portfolio/portfolio-1.webp',
      '/assets/img/portfolio/portfolio-7.webp',
      '/assets/img/portfolio/portfolio-10.webp'
    ],
    overview: [
      'Autem ipsum nam porro corporis rerum. Quis eos dolorem eos itaque inventore commodi labore quia quia. Exercitationem repudiandae officiis neque suscipit non officia eaque itaque enim. Voluptatem officia accusantium nesciunt est omnis tempora consectetur dignissimos. Sequi nulla at esse enim cum deserunt eius.',
      'Amet consequatur qui dolore veniam voluptatem voluptatem sit. Non aspernatur atque natus ut cum nam et. Praesentium error dolores rerum minus sequi quia veritatis eum. Eos et doloribus doloremque nesciunt molestiae laboriosam.'
    ],
    features: [
      {
        icon: 'bi-check-circle',
        title: 'Responsive Design',
        description: 'Voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident'
      },
      {
        icon: 'bi-shield-check',
        title: 'Advanced Security',
        description: 'Minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat tarad limino ata'
      },
      {
        icon: 'bi-graph-up-arrow',
        title: 'Performance Optimization',
        description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur'
      },
      {
        icon: 'bi-gear',
        title: 'Easy Integration',
        description: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum'
      }
    ]
  };

  const projectData = item || defaultItem;

  // Open lightbox
  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  // Close lightbox
  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  // Navigate to next image
  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === projectData.detailImages.length - 1 ? 0 : prev + 1
    );
  };

  // Navigate to previous image
  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === 0 ? projectData.detailImages.length - 1 : prev - 1
    );
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!lightboxOpen) return;
      
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        setCurrentImageIndex((prev) => 
          prev === projectData.detailImages.length - 1 ? 0 : prev + 1
        );
      } else if (e.key === 'ArrowLeft') {
        setCurrentImageIndex((prev) => 
          prev === 0 ? projectData.detailImages.length - 1 : prev - 1
        );
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [lightboxOpen, projectData.detailImages.length]);

  return (
    <div className="portfolio-details-page dark-background">
      
      {/* Header with Close Button */}
      <div className="portfolio-details-header">
        <div className="container">
          <div className="header-content">
            <h1>Portfolio Details</h1>
            <button className="close-button" onClick={() => navigate('/')} title="Back to Portfolio">
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
          <nav className="breadcrumb-nav">
            <span onClick={() => navigate('/')} style={{cursor: 'pointer'}}>Home</span>
            <span className="separator">/</span>
            <span className="current">Portfolio Details</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="container portfolio-details-container">
        <div className="row">

          {/* Left Side - Image Gallery */}
          <div className="col-lg-8">
            <div className="portfolio-details-slider">
              
              {/* Main Image */}
              <div className="main-image-wrapper">
                <img 
                  src={projectData.detailImages[0]} 
                  alt={projectData.title} 
                  className="img-fluid main-image"
                />
                {projectData.detailImages.length > 1 && (
                  <div className="image-indicators">
                    {projectData.detailImages.map((_, index) => (
                      <span 
                        key={index} 
                        className={index === 0 ? 'active' : ''}
                      ></span>
                    ))}
                  </div>
                )}
              </div>

              {/* Thumbnail Gallery */}
              {projectData.detailImages.length > 1 && (
                <div className="thumbnail-gallery">
                  {projectData.detailImages.map((image, index) => (
                    <div 
                      key={index} 
                      className="thumbnail-item"
                      onClick={() => openLightbox(index)}
                    >
                      <img src={image} alt={`${projectData.title} ${index + 1}`} />
                      <div className="thumbnail-overlay">
                        <i className="bi bi-arrows-angle-expand"></i>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Project Overview */}
            <div className="project-overview">
              <h2>Project Overview</h2>
              {projectData.overview.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Key Features */}
            <div className="key-features">
              <h2>Key Features</h2>
              <div className="row">
                {projectData.features.map((feature, index) => (
                  <div key={index} className="col-md-6">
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
          </div>

          {/* Right Side - Project Information */}
          <div className="col-lg-4">
            <div className="project-info-card">
              <h3>Project Information</h3>
              
              <div className="info-item">
                <label>Category</label>
                <p>: {projectData.category}</p>
              </div>

              <div className="info-item">
                <label>Client</label>
                <p>: {projectData.client}</p>
              </div>

              <div className="info-item">
                <label>Project date</label>
                <p>: {projectData.date}</p>
              </div>

              <div className="info-item">
                <label>Project URL</label>
                <p>: <a href={`https://${projectData.url}`} target="_blank" rel="noopener noreferrer">{projectData.url}</a></p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="portfolio-lightbox active" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>
            <i className="bi bi-x-lg"></i>
          </button>
          
          {projectData.detailImages.length > 1 && (
            <>
              <button className="lightbox-nav lightbox-prev" onClick={prevImage}>
                <i className="bi bi-chevron-left"></i>
              </button>
              
              <button className="lightbox-nav lightbox-next" onClick={nextImage}>
                <i className="bi bi-chevron-right"></i>
              </button>
            </>
          )}
          
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img 
              src={projectData.detailImages[currentImageIndex]} 
              alt="Portfolio Detail" 
            />
          </div>
          
          {projectData.detailImages.length > 1 && (
            <div className="lightbox-counter">
              {currentImageIndex + 1} / {projectData.detailImages.length}
            </div>
          )}
        </div>
      )}

    </div>
  );
}
