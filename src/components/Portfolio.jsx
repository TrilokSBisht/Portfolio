// ============================================
// PORTFOLIO COMPONENT - Projects Showcase with Filtering
// ============================================

import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('*');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');

  // Portfolio items data
  const portfolioItems = [
    {
      id: 1,
      title: 'Capturing Moments',
      category: 'Photography',
      filter: 'photography',
      image: '/assets/img/portfolio/portfolio-1.webp',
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
    },
    {
      id: 2,
      title: 'Modern Design',
      category: 'Design',
      filter: 'design',
      image: '/assets/img/portfolio/portfolio-2.webp',
      client: 'Creative Agency',
      date: '15 February, 2024',
      url: 'www.design-example.com',
      detailImages: ['/assets/img/portfolio/portfolio-2.webp'],
      overview: [
        'Modern design approach with clean lines and innovative concepts.',
        'Focused on user experience and visual appeal.'
      ],
      features: [
        {
          icon: 'bi-palette',
          title: 'Creative Design',
          description: 'Innovative and modern design solutions'
        },
        {
          icon: 'bi-brush',
          title: 'Custom Artwork',
          description: 'Unique visual elements tailored to your brand'
        }
      ]
    },
    {
      id: 3,
      title: 'Automotive Excellence',
      category: 'Automotive',
      filter: 'automotive',
      image: '/assets/img/portfolio/portfolio-portrait-1.webp',
      client: 'Auto Corp',
      date: '20 January, 2024',
      url: 'www.auto-example.com',
      detailImages: ['/assets/img/portfolio/portfolio-portrait-1.webp'],
      overview: [
        'Automotive excellence in design and performance.',
        'Cutting-edge technology meets classic styling.'
      ],
      features: [
        {
          icon: 'bi-speedometer2',
          title: 'Performance',
          description: 'High-performance engineering solutions'
        },
        {
          icon: 'bi-tools',
          title: 'Precision',
          description: 'Attention to detail in every aspect'
        }
      ]
    },
    {
      id: 4,
      title: 'Nature Beauty',
      category: 'Nature',
      filter: 'nature',
      image: '/assets/img/portfolio/portfolio-portrait-2.webp',
      client: 'Nature Foundation',
      date: '10 December, 2023',
      url: 'www.nature-example.com',
      detailImages: ['/assets/img/portfolio/portfolio-portrait-2.webp'],
      overview: [
        'Capturing the essence of natural beauty.',
        'Environmental conservation through visual storytelling.'
      ],
      features: [
        {
          icon: 'bi-tree',
          title: 'Eco-Friendly',
          description: 'Sustainable and environmentally conscious'
        },
        {
          icon: 'bi-sun',
          title: 'Natural Light',
          description: 'Utilizing natural elements effectively'
        }
      ]
    },
    {
      id: 5,
      title: 'Creative Photography',
      category: 'Photography',
      filter: 'photography',
      image: '/assets/img/portfolio/portfolio-5.webp',
      client: 'Photo Studio',
      date: '05 November, 2023',
      url: 'www.photo-example.com',
      detailImages: ['/assets/img/portfolio/portfolio-5.webp'],
      overview: [
        'Creative photography with artistic vision.',
        'Capturing moments that tell stories.'
      ],
      features: [
        {
          icon: 'bi-camera',
          title: 'Professional Photography',
          description: 'High-quality professional photography services'
        },
        {
          icon: 'bi-images',
          title: 'Post-Processing',
          description: 'Expert editing and retouching'
        }
      ]
    },
    {
      id: 6,
      title: 'Design Excellence',
      category: 'Design',
      filter: 'design',
      image: '/assets/img/portfolio/portfolio-6.webp',
      client: 'Design Hub',
      date: '22 October, 2023',
      url: 'www.designhub-example.com',
      detailImages: ['/assets/img/portfolio/portfolio-6.webp'],
      overview: [
        'Excellence in design with innovative solutions.',
        'Creating memorable brand experiences.'
      ],
      features: [
        {
          icon: 'bi-pencil',
          title: 'Graphic Design',
          description: 'Professional graphic design services'
        },
        {
          icon: 'bi-bezier',
          title: 'Vector Art',
          description: 'Scalable vector graphics'
        }
      ]
    },
    {
      id: 7,
      title: 'Urban Photography',
      category: 'Photography',
      filter: 'photography',
      image: '/assets/img/portfolio/portfolio-7.webp',
      client: 'Urban Media',
      date: '15 September, 2023',
      url: 'www.urban-example.com',
      detailImages: ['/assets/img/portfolio/portfolio-7.webp'],
      overview: [
        'Urban photography capturing city life.',
        'Street photography with artistic perspective.'
      ],
      features: [
        {
          icon: 'bi-building',
          title: 'Urban Scenes',
          description: 'Capturing the essence of city life'
        },
        {
          icon: 'bi-people',
          title: 'Street Photography',
          description: 'Authentic moments in urban settings'
        }
      ]
    },
    {
      id: 8,
      title: 'Automotive Design',
      category: 'Automotive',
      filter: 'automotive',
      image: '/assets/img/portfolio/portfolio-portrait-4.webp',
      client: 'Motor Design',
      date: '08 August, 2023',
      url: 'www.motordesign-example.com',
      detailImages: ['/assets/img/portfolio/portfolio-portrait-4.webp'],
      overview: [
        'Automotive design excellence.',
        'Innovation meets functionality.'
      ],
      features: [
        {
          icon: 'bi-car-front',
          title: 'Vehicle Design',
          description: 'Modern automotive design concepts'
        },
        {
          icon: 'bi-gear-wide-connected',
          title: 'Engineering',
          description: 'Technical excellence in every detail'
        }
      ]
    },
    {
      id: 9,
      title: 'Natural Wonders',
      category: 'Nature',
      filter: 'nature',
      image: '/assets/img/portfolio/portfolio-10.webp',
      client: 'Wildlife Conservation',
      date: '30 July, 2023',
      url: 'www.wildlife-example.com',
      detailImages: ['/assets/img/portfolio/portfolio-10.webp'],
      overview: [
        'Natural wonders captured in stunning detail.',
        'Conservation through visual awareness.'
      ],
      features: [
        {
          icon: 'bi-flower1',
          title: 'Nature Photography',
          description: 'Beautiful natural landscapes'
        },
        {
          icon: 'bi-globe',
          title: 'Conservation',
          description: 'Promoting environmental awareness'
        }
      ]
    }
  ];

  // Filter portfolio items
  const filteredItems = activeFilter === '*' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.filter === activeFilter);

  // Handle filter click
  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
  };

  // Open lightbox
  const openLightbox = (image) => {
    setLightboxImage(image);
    setLightboxOpen(true);
  };

  // Close lightbox
  const closeLightbox = () => {
    setLightboxOpen(false);
    setLightboxImage('');
  };

  return (
    <section id="portfolio" className="portfolio section dark-background">

      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>Portfolio</h2>
        <p>Magnam dolores commodi suscipit. Necessitatibus eius consequatur ex aliquid fuga eum quidem. Sit sint consectetur velit. Quisquam quos quisquam cupiditate. Et nemo qui impedit suscipit alias ea. Quia fugiat sit in iste officiis commodi quidem hic quas.</p>
      </div>

      <div className="container">
        <div className="row">

          {/* Left Sidebar - Filter Menu */}
          <div className="col-lg-3" data-aos="fade-up" data-aos-delay="100">
            <div className="portfolio-filters-sidebar">
              <ul className="portfolio-filters">
                <li 
                  className={activeFilter === '*' ? 'filter-active' : ''}
                  onClick={() => handleFilterClick('*')}
                >
                  All Projects
                </li>
                <li 
                  className={activeFilter === 'photography' ? 'filter-active' : ''}
                  onClick={() => handleFilterClick('photography')}
                >
                  Photography
                </li>
                <li 
                  className={activeFilter === 'design' ? 'filter-active' : ''}
                  onClick={() => handleFilterClick('design')}
                >
                  Design
                </li>
                <li 
                  className={activeFilter === 'automotive' ? 'filter-active' : ''}
                  onClick={() => handleFilterClick('automotive')}
                >
                  Automotive
                </li>
                <li 
                  className={activeFilter === 'nature' ? 'filter-active' : ''}
                  onClick={() => handleFilterClick('nature')}
                >
                  Nature
                </li>
              </ul>
            </div>
          </div>

          {/* Right Side - Portfolio Grid */}
          <div className="col-lg-9" data-aos="fade-up" data-aos-delay="200">
            <div className="row gy-4 portfolio-container">

              {filteredItems.map((item) => (
                <div key={item.id} className="col-lg-6 col-md-6 portfolio-item">
                  <div className="portfolio-wrap">
                    <img src={item.image} className="img-fluid" alt={item.title} />
                    
                    <div className="portfolio-overlay">
                      <div className="portfolio-info">
                        <span className="portfolio-category">{item.category}</span>
                        <h4 className="portfolio-title">{item.title}</h4>
                      </div>
                      
                      <div className="portfolio-links">
                        <Link 
                          to={`/portfolio-details/${item.id}`}
                          state={{ item }}
                          className="portfolio-link-icon"
                          title="View Details"
                        >
                          <i className="bi bi-plus-lg"></i>
                        </Link>
                        <button 
                          className="portfolio-link-icon"
                          onClick={() => openLightbox(item.image)}
                          title="Zoom"
                        >
                          <i className="bi bi-arrows-angle-expand"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

            </div>
          </div>

        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="portfolio-lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>
            <i className="bi bi-x-lg"></i>
          </button>
          <div className="lightbox-content">
            <img src={lightboxImage} alt="Portfolio" />
          </div>
        </div>
      )}

    </section>
  );
}
