// ============================================
// TESTIMONIALS COMPONENT - Client Reviews with Add Feature
// ============================================

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Testimonials() {
  const location = useLocation();
  
  // Default testimonials
  const defaultTestimonials = [
    {
      id: 1,
      text: 'Implementing innovative strategies has revolutionized our approach to market challenges and competitive positioning.',
      name: 'Rachel Bennett',
      position: 'Strategy Director',
      image: 'https://randomuser.me/api/portraits/women/1.jpg',
      highlight: false
    },
    {
      id: 2,
      text: 'Exceptional service delivery and innovative solutions have transformed our business operations, leading to remarkable growth and enhanced customer satisfaction across all touchpoints.',
      name: 'Daniel Morgan',
      position: 'Chief Innovation Officer',
      image: 'https://randomuser.me/api/portraits/men/1.jpg',
      highlight: true
    },
    {
      id: 3,
      text: 'Strategic partnership has enabled seamless digital transformation and operational excellence.',
      name: 'Emma Thompson',
      position: 'Digital Lead',
      image: 'https://randomuser.me/api/portraits/women/2.jpg',
      highlight: false
    },
    {
      id: 4,
      text: 'Professional expertise and dedication have significantly improved our project delivery timelines and quality metrics.',
      name: 'Michael Chen',
      position: 'Project Director',
      image: 'https://randomuser.me/api/portraits/men/2.jpg',
      highlight: false
    },
    {
      id: 5,
      text: 'Collaborative approach and industry expertise have revolutionized our product development and market positioning strategy.',
      name: 'Sarah Williams',
      position: 'Product Manager',
      image: 'https://randomuser.me/api/portraits/women/3.jpg',
      highlight: false
    },
    {
      id: 6,
      text: 'Innovative approach to user experience design has significantly enhanced our customer engagement and satisfaction levels.',
      name: 'James Rodriguez',
      position: 'UX Lead',
      image: 'https://randomuser.me/api/portraits/men/3.jpg',
      highlight: false
    }
  ];

  const [testimonials, setTestimonials] = useState(() => {
    // Initialize from localStorage or use defaults
    const savedTestimonials = localStorage.getItem('testimonials');
    if (savedTestimonials) {
      try {
        return JSON.parse(savedTestimonials);
      } catch (e) {
        console.error('Error parsing testimonials:', e);
        return defaultTestimonials;
      }
    }
    // Save defaults to localStorage on first load
    localStorage.setItem('testimonials', JSON.stringify(defaultTestimonials));
    return defaultTestimonials;
  });

  // Reload testimonials when returning from add testimonial page
  useEffect(() => {
    const savedTestimonials = localStorage.getItem('testimonials');
    if (savedTestimonials) {
      try {
        setTestimonials(JSON.parse(savedTestimonials));
      } catch (e) {
        console.error('Error parsing testimonials:', e);
      }
    }
  }, [location]); // Reload when location changes

  return (
    <section id="testimonials" className="testimonials section dark-background">

      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>Testimonials</h2>
        <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
      </div>

      <div className="container">
        
        {/* Testimonials Grid */}
        <div className="testimonial-masonry">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className={`testimonial-item ${testimonial.highlight ? 'highlight' : ''}`}
              data-aos="fade-up"
              data-aos-delay={100 * (index + 1)}
            >
              <div className="testimonial-content">
                <div className="quote-pattern">
                  <i className="bi bi-quote"></i>
                </div>
                <p>{testimonial.text}</p>
                <div className="client-info">
                  <div className="client-image">
                    <img src={testimonial.image} alt={testimonial.name} />
                  </div>
                  <div className="client-details">
                    <h3>{testimonial.name}</h3>
                    <span className="position">{testimonial.position}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Your Review Button */}
        <div className="text-center mt-5" data-aos="fade-up">
          <Link to="/add-testimonial" className="add-testimonial-btn">
            Your's View <i className="bi bi-plus-circle"></i>
          </Link>
        </div>

      </div>

    </section>
  );
}
