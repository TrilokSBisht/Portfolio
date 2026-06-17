// ============================================
// SERVICES COMPONENT - Services Offered with Cards
// ============================================

import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Services() {
  const servicesData = [
    {
      id: 1,
      icon: 'bi-palette',
      title: 'Creative branding',
      description: 'Nulla facilisi. Maecenas eget magna neque. Suspendisse potenti. Curabitur eleifend nisi non magna vulputate, vel condimentum libero tempus. Proin consectetur feugiat diam.',
      category: 'branding',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
      duration: '3-6 months',
      manager: 'Sarah Johnson',
      contact: '+1 (555) 123-4567'
    },
    {
      id: 2,
      icon: 'bi-gem',
      title: 'Design systems',
      description: 'Praesent euismod varius tellus, vel bibendum nunc interdum at. Donec vehicula diam vel metus venenatis convallis. Aliquam erat volutpat. Etiam viverra magna sit amet.',
      category: 'design',
      image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800',
      duration: '2-4 months',
      manager: 'David Miller',
      contact: '+1 (555) 234-5678'
    },
    {
      id: 3,
      icon: 'bi-megaphone',
      title: 'Marketing strategies',
      description: 'Vivamus tempor velit id magna dictum, sed fermentum nisi faucibus. Integer nec pretium sapien. Fusce tincidunt ligula et purus consequat, ac pellentesque nulla eleifend.',
      category: 'marketing',
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800',
      duration: '4-8 months',
      manager: 'Emily Chen',
      contact: '+1 (555) 345-6789'
    },
    {
      id: 4,
      icon: 'bi-code-slash',
      title: 'Digital platforms',
      description: 'Cras fermentum odio eu feugiat malesuada. Vestibulum ante ipsum primis in faucibus orci luctus et accumsan cursus. Morbi placerat nulla vel nunc viverra accumsan.',
      category: 'development',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
      duration: '6-12 months',
      manager: 'Michael Brown',
      contact: '+1 (555) 456-7890'
    },
    {
      id: 5,
      icon: 'bi-graph-up-arrow',
      title: 'Growth acceleration',
      description: 'Aenean vel augue vel nisi bibendum posuere. Phasellus in lacus quis urna sodales dignissim. Duis aliquam libero eget risus facilisis. Quisque eget libero vel nisi fringilla.',
      category: 'growth',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800',
      duration: '3-9 months',
      manager: 'Jessica Taylor',
      contact: '+1 (555) 567-8901'
    },
    {
      id: 6,
      icon: 'bi-camera-video',
      title: 'Media solutions',
      description: 'Etiam efficitur lacus in diam finibus, nec ultrices est sagittis. Maecenas elementum magna sed risus faucibus, nec commodo purus facilisis. Vestibulum accumsan magna.',
      category: 'media',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800',
      duration: '2-5 months',
      manager: 'Robert Wilson',
      contact: '+1 (555) 678-9012'
    }
  ];

  return (
    <section id="services" className="services section dark-background">
      
      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>Services</h2>
        <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
      </div>

      <div className="container">
        
        {/* Service Header */}
        <div className="row service-header" data-aos="fade-up">
          <div className="col-lg-6">
            <div className="service-intro">
              <h2 className="service-heading">
                <div>Innovative business</div>
                <div>performance solutions</div>
              </h2>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="service-summary">
              <p>
                We integrate forward-thinking strategies, creative approaches, and state-of-the-art 
                technologies to deliver exceptional customer experiences that drive growth and engage target markets.
              </p>
              <Link to="/all-services" className="service-btn">
                View All Services <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="row gy-4" data-aos="fade-up" data-aos-delay="200">
          {servicesData.map((service, index) => (
            <div key={service.id} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={100 * (index + 1)}>
              <div className="service-card">
                <div className="service-icon">
                  <i className={service.icon}></i>
                </div>
                <h3>
                  <a 
                    href={`/service-details/${service.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      window.open(`/service-details/${service.id}`, '_blank');
                      // Store service data in sessionStorage for the new tab
                      sessionStorage.setItem(`service_${service.id}`, JSON.stringify(service));
                    }}
                  >
                    <span>{service.title}</span>
                  </a>
                </h3>
                <p>{service.description}</p>
                <a 
                  href={`/service-details/${service.id}`}
                  className="card-action"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open(`/service-details/${service.id}`, '_blank');
                    sessionStorage.setItem(`service_${service.id}`, JSON.stringify(service));
                  }}
                >
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
