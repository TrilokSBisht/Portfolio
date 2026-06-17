// ============================================
// ADD TESTIMONIAL COMPONENT - Submit Review Form
// ============================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddTestimonial() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    text: '',
    image: ''
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.position.trim()) {
      newErrors.position = 'Job title is required';
    }

    if (!formData.text.trim()) {
      newErrors.text = 'Testimonial text is required';
    } else if (formData.text.trim().length < 50) {
      newErrors.text = 'Testimonial must be at least 50 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);

    // Get existing testimonials from localStorage
    let existingTestimonials = [];
    try {
      const savedTestimonials = localStorage.getItem('testimonials');
      if (savedTestimonials) {
        existingTestimonials = JSON.parse(savedTestimonials);
      }
    } catch (e) {
      console.error('Error reading testimonials:', e);
      existingTestimonials = [];
    }

    // Create new testimonial object
    const newTestimonial = {
      id: Date.now(),
      text: formData.text.trim(),
      name: formData.name.trim(),
      position: formData.position.trim(),
      image: formData.image.trim() || `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=4a90e2&color=fff&size=200`,
      highlight: false
    };

    // Add new testimonial to the beginning of the array
    const updatedTestimonials = [newTestimonial, ...existingTestimonials];

    // Save to localStorage
    try {
      localStorage.setItem('testimonials', JSON.stringify(updatedTestimonials));
      console.log('Testimonials saved:', updatedTestimonials.length);
    } catch (e) {
      console.error('Error saving testimonials:', e);
    }

    // Simulate submission delay
    setTimeout(() => {
      setSubmitting(false);
      // Show success message
      alert('Thank you for your testimonial! It has been submitted successfully.');
      // Navigate back to home and scroll to testimonials
      navigate('/', { replace: true });
      // Scroll to testimonials section after a short delay
      setTimeout(() => {
        const testimonialsSection = document.getElementById('testimonials');
        if (testimonialsSection) {
          testimonialsSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }, 1000);
  };

  return (
    <div className="add-testimonial-page dark-background">
      
      {/* Header */}
      <div className="add-testimonial-header">
        <div className="container">
          <div className="header-content">
            <h1>Share Your Experience</h1>
            <button className="close-button" onClick={() => navigate('/')} title="Back to Home">
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
          <nav className="breadcrumb-nav">
            <span onClick={() => navigate('/')} style={{cursor: 'pointer'}}>Home</span>
            <span className="separator">/</span>
            <span className="current">Add Testimonial</span>
          </nav>
        </div>
      </div>

      {/* Form Content */}
      <div className="container add-testimonial-container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            
            <div className="testimonial-form-card">
              <div className="form-intro">
                <i className="bi bi-chat-quote"></i>
                <h2>We'd Love to Hear From You</h2>
                <p>Share your experience working with us. Your feedback helps us improve and helps others make informed decisions.</p>
              </div>

              <form onSubmit={handleSubmit} className="testimonial-form">
                
                {/* Name Field */}
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>

                {/* Position Field */}
                <div className="form-group">
                  <label htmlFor="position">Job Title *</label>
                  <input
                    type="text"
                    id="position"
                    name="position"
                    className={`form-control ${errors.position ? 'is-invalid' : ''}`}
                    placeholder="Chief Technology Officer"
                    value={formData.position}
                    onChange={handleChange}
                  />
                  {errors.position && <div className="invalid-feedback">{errors.position}</div>}
                </div>

                {/* Image URL Field (Optional) */}
                <div className="form-group">
                  <label htmlFor="image">Profile Image URL (Optional)</label>
                  <input
                    type="url"
                    id="image"
                    name="image"
                    className="form-control"
                    placeholder="https://example.com/image.jpg"
                    value={formData.image}
                    onChange={handleChange}
                  />
                  <small className="form-text">Leave blank to use a default avatar</small>
                </div>

                {/* Testimonial Text Field */}
                <div className="form-group">
                  <label htmlFor="text">Your Testimonial *</label>
                  <textarea
                    id="text"
                    name="text"
                    rows="6"
                    className={`form-control ${errors.text ? 'is-invalid' : ''}`}
                    placeholder="Share your experience working with us... (minimum 50 characters)"
                    value={formData.text}
                    onChange={handleChange}
                  ></textarea>
                  <div className="char-count">
                    {formData.text.length} characters
                  </div>
                  {errors.text && <div className="invalid-feedback">{errors.text}</div>}
                </div>

                {/* Submit Button */}
                <div className="form-actions">
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={() => navigate('/')}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Testimonial <i className="bi bi-send"></i>
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}
