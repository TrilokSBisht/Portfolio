// ============================================
// HERO COMPONENT - Landing Section
// ============================================
// This is the first section visitors see on the website
// Contains: Profile image, name, animated title, and intro text
// Features: Typed.js animation for dynamic role description

// Import React hooks for component lifecycle and DOM manipulation
import { useEffect, useRef } from 'react';
// Import Typed.js library for typing animation effect
import Typed from 'typed.js';

export default function Hero() {
  // ============================================
  // REFS - Reference to DOM elements
  // ============================================
  // Create a reference to store the span element where typing animation will occur
  const typedElement = useRef(null);
  // Create a reference to store the Typed.js instance for cleanup
  const typedInstance = useRef(null);

  // ============================================
  // TYPED.JS ANIMATION SETUP
  // ============================================
  useEffect(() => {
    // Configuration options for the typing animation
    const options = {
      // Array of strings that will be typed out in sequence
      strings: [
        'Creative Director',
        'Designer', 
        'Developer', 
        'Freelancer'
      ],
      typeSpeed: 50,        // Speed of typing (milliseconds per character)
      backSpeed: 30,        // Speed of deleting text (milliseconds per character)
      backDelay: 1500,      // Delay before starting to delete text (milliseconds)
      startDelay: 500,      // Delay before typing starts initially (milliseconds)
      loop: true,           // Keep animation running infinitely
      showCursor: true,     // Display the blinking cursor
      cursorChar: '|',      // Character to use as cursor
    };

    // Initialize Typed.js with the element reference and options
    // This creates the typing animation effect
    typedInstance.current = new Typed(typedElement.current, options);

    // Cleanup function - runs when component unmounts
    // Destroys the Typed.js instance to prevent memory leaks
    return () => {
      if (typedInstance.current) {
        typedInstance.current.destroy();
      }
    };
  }, []); // Empty dependency array means this runs once on component mount

  return (
    // ============================================
    // HERO SECTION CONTAINER
    // ============================================
    // Main hero section with unique ID for navigation/linking
    <section id="hero" className="hero section">

      {/* ============================================
          BACKGROUND DECORATIVE ELEMENTS
          ============================================ */}
      {/* Container for animated floating circles in background */}
      <div className="background-elements">
        {/* First decorative circle - positioned top right */}
        <div className="bg-circle circle-1"></div>
        {/* Second decorative circle - positioned bottom left */}
        <div className="bg-circle circle-2"></div>
      </div>

      {/* ============================================
          HERO CONTENT WRAPPER
          ============================================ */}
      {/* Main content wrapper - sits above background elements */}
      <div className="hero-content">
        {/* Bootstrap container for responsive layout */}
        <div className="container">
          {/* Bootstrap row with vertical alignment */}
          <div className="row align-items-center">

            {/* ============================================
                LEFT COLUMN - Text Content
                ============================================ */}
            {/* Left column: 50% width on large screens, full width on mobile */}
            {/* AOS (Animate On Scroll) attributes for fade-in effect */}
            <div className="col-lg-6" data-aos="fade-right" data-aos-delay="100">
              
              {/* ============================================
                  BRAND LOGO / SITE TITLE
                  ============================================ */}
              {/* Main brand name with styled second word */}
              <h1 className="hero-brand">
                {/* "Snap" in default color */}
                Snap
                {/* "Folio" in accent color with underline (via CSS) */}
                <span className="folio-underline">Folio</span>
              </h1>
              
              {/* ============================================
                  PERSONAL NAME
                  ============================================ */}
              {/* Your full name displayed prominently */}
              <h2>Trilok S. Bisht</h2>
              
              {/* ============================================
                  TYPING ANIMATION SECTION
                  ============================================ */}
              {/* Paragraph containing the animated role description */}
              <p className="hero-typing">
                {/* Static text before animation */}
                I'm a{' '}
                {/* Span where Typed.js will inject animated text */}
                {/* The ref connects this element to the Typed.js instance */}
                <span ref={typedElement} className="typed"></span>
              </p>
              
              {/* ============================================
                  DESCRIPTION TEXT
                  ============================================ */}
              {/* Brief introduction paragraph about yourself */}
              <p className="hero-description">
                Passionate about creating exceptional digital experiences that blend 
                innovative design with functional development. Let's bring your vision to life.
              </p>

              {/* ============================================
                  ACTION BUTTONS
                  ============================================ */}
              {/* Container for primary CTA buttons */}
              <div className="hero-buttons">
                {/* Primary button - links to portfolio section */}
                <a href="#portfolio" className="btn-view-work">View My Work</a>
                {/* Secondary button - links to contact section */}
                <a href="#contact" className="btn-get-touch">Get In Touch</a>
              </div>
              
              {/* ============================================
                  SOCIAL MEDIA LINKS
                  ============================================ */}
              {/* Container for social media icon links */}
              <div className="social-links">
                {/* Dribbble link - replace # with your actual profile URL */}
                <a href="#"><i className="bi bi-dribbble"></i></a>
                {/* Behance link - replace # with your actual profile URL */}
                <a href="https://www.behance.net/trilokdbeast"><i className="bi bi-behance"></i></a>
                {/* GitHub link with actual URL */}
                <a href="https://github.com/TrilokSBisht" target="_blank" rel="noopener noreferrer">
                  <i className="bi bi-github"></i>
                </a>
                {/* LinkedIn link with actual URL */}
                <a href="https://www.linkedin.com/in/trilok-s-bisht-4b180b390" target="_blank" rel="noopener noreferrer">
                  <i className="bi bi-linkedin"></i>
                </a>
              </div>
            </div>

            {/* ============================================
                RIGHT COLUMN - Profile Image
                ============================================ */}
            {/* Right column: 50% width on large screens, full width on mobile */}
            {/* AOS (Animate On Scroll) attributes for fade-in effect from left */}
            <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
              {/* Container for profile image with decorative elements */}
              <div className="hero-visual">
                {/* Wrapper for image and shadow effect */}
                <div className="profile-container">
                  {/* Decorative background shape (offset shadow effect) */}
                  <div className="profile-background"></div>
                  {/* Actual profile image */}
                  <img 
                    src="/assets/img/profile/profile-img.jpg" 
                    className="profile-image" 
                    alt="Trilok S. Bisht - Creative Director" 
                  />
                </div>
              </div>
            </div>

          </div> {/* End row */}
        </div> {/* End container */}
      </div> {/* End hero-content */}

    </section>
  )
}
