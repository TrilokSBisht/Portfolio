// ============================================
// CONTACT COMPONENT - Contact Form & Info
// ============================================
// This component handles:
// - Displaying contact information in a styled white box
// - EmailJS integration for sending emails
// - Form validation and submission handling
// - Success/Error message display

import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

export default function Contact() {
  // ============================================
  // STATE MANAGEMENT
  // ============================================
  
  // Track form submission status
  const [isLoading, setIsLoading] = useState(false);
  const [messageSent, setMessageSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  // Reference to the form element for EmailJS
  const formRef = useRef();

  // ============================================
  // EMAILJS CONFIGURATION
  // ============================================
  // Replace these with your actual EmailJS credentials
  const EMAILJS_SERVICE_ID = 'service_xxewcx4'; // Get from EmailJS dashboard
  const EMAILJS_TEMPLATE_ID = 'template_gmkt87u'; // Get from EmailJS dashboard
  const EMAILJS_PUBLIC_KEY = 'XMR-4OoLu1dBaBjZd'; // Get from EmailJS dashboard

  // ============================================
  // FORM SUBMISSION HANDLER
  // ============================================
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission
    
    // Reset previous messages
    setIsLoading(true);
    setMessageSent(false);
    setErrorMessage('');

    // Send email using EmailJS
    emailjs.sendForm(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      formRef.current,
      EMAILJS_PUBLIC_KEY
    )
    .then((result) => {
      // Success - email sent
      console.log('Email sent successfully:', result.text);
      setIsLoading(false);
      setMessageSent(true);
      
      // Reset form fields after successful submission
      formRef.current.reset();
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        setMessageSent(false);
      }, 5000);
    })
    .catch((error) => {
      // Error - email failed to send
      console.error('Email sending failed:', error.text);
      setIsLoading(false);
      setErrorMessage('Failed to send message. Please try again or contact us directly.');
      
      // Hide error message after 5 seconds
      setTimeout(() => {
        setErrorMessage('');
      }, 5000);
    });
  };

  return (
    <section id="contact" className="contact section">

      {/* ============================================ */}
      {/* SECTION TITLE */}
      {/* ============================================ */}
      <div className="container section-title" data-aos="fade-up">
        <h2>Contact</h2>
        <p>Get in touch with me for collaborations, projects, or just to say hello. I'd love to hear from you!</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row gy-4">

          {/* ============================================ */}
          {/* LEFT COLUMN - Contact Information */}
          {/* White box with curved corners */}
          {/* ============================================ */}
          <div className="col-lg-5">
            <div className="info-wrap">
              
              {/* Address Information */}
              <div className="info-item d-flex" data-aos="fade-up" data-aos-delay="200">
                <i className="bi bi-geo-alt flex-shrink-0"></i>
                <div>
                  <h3>Address</h3>
                  <p>A108 Adam Street, New York, NY 535022</p>
                </div>
              </div>

              {/* Phone Information */}
              <div className="info-item d-flex" data-aos="fade-up" data-aos-delay="300">
                <i className="bi bi-telephone flex-shrink-0"></i>
                <div>
                  <h3>Call Us</h3>
                  <p>+1 5589 55488 55</p>
                </div>
              </div>

              {/* Email Information */}
              <div className="info-item d-flex" data-aos="fade-up" data-aos-delay="400">
                <i className="bi bi-envelope flex-shrink-0"></i>
                <div>
                  <h3>Email Us</h3>
                  <p>info@example.com</p>
                </div>
              </div>

              {/* Google Maps Embed - Optional location display */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12097.433213460943!2d-74.0062269!3d40.7101282!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xb89d1fe6bc499443!2sDowntown+Conference+Center!5e0!3m2!1smk!2sbg!4v1539943755621" 
                frameBorder="0" 
                style={{border:0, width: '100%', height: '270px', borderRadius: '10px', marginTop: '20px'}} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
              ></iframe>
            </div>
          </div>

          {/* ============================================ */}
          {/* RIGHT COLUMN - Contact Form with EmailJS */}
          {/* ============================================ */}
          <div className="col-lg-7">
            <form 
              ref={formRef} 
              onSubmit={handleSubmit} 
              className="php-email-form" 
              data-aos="fade-up" 
              data-aos-delay="200"
            >
              
              <div className="row gy-4">

                {/* Name Input Field */}
                <div className="col-md-6">
                  <label htmlFor="name-field" className="pb-2">Your Name</label>
                  <input 
                    type="text" 
                    name="from_name" // EmailJS template variable
                    id="name-field" 
                    className="form-control" 
                    required 
                    placeholder="Enter your name"
                  />
                </div>

                {/* Email Input Field */}
                <div className="col-md-6">
                  <label htmlFor="email-field" className="pb-2">Your Email</label>
                  <input 
                    type="email" 
                    className="form-control" 
                    name="from_email" // EmailJS template variable
                    id="email-field" 
                    required 
                    placeholder="Enter your email"
                  />
                </div>

                {/* Subject Input Field */}
                <div className="col-md-12">
                  <label htmlFor="subject-field" className="pb-2">Subject</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    name="subject" // EmailJS template variable
                    id="subject-field" 
                    required 
                    placeholder="Enter subject"
                  />
                </div>

                {/* Message Textarea Field */}
                <div className="col-md-12">
                  <label htmlFor="message-field" className="pb-2">Message</label>
                  <textarea 
                    className="form-control" 
                    name="message" // EmailJS template variable
                    rows="10" 
                    id="message-field" 
                    required
                    placeholder="Enter your message"
                  ></textarea>
                </div>

                {/* ============================================ */}
                {/* FORM STATUS MESSAGES & SUBMIT BUTTON */}
                {/* ============================================ */}
                <div className="col-md-12 text-center">
                  
                  {/* Loading Indicator - Shows while email is being sent */}
                  {isLoading && (
                    <div className="loading">Sending message...</div>
                  )}

                  {/* Error Message - Shows if email fails to send */}
                  {errorMessage && (
                    <div className="error-message">{errorMessage}</div>
                  )}

                  {/* Success Message - Shows when email is sent successfully */}
                  {messageSent && (
                    <div className="sent-message">Your message has been sent. Thank you!</div>
                  )}

                  {/* Submit Button - Curved corners, disabled during loading */}
                  <button 
                    type="submit" 
                    className="submit-button"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Sending...' : 'Send Message'}
                  </button>
                </div>

              </div>
            </form>
          </div>

        </div>
      </div>

    </section>
  );
}
