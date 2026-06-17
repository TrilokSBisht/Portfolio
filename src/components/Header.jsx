// ============================================
// HEADER COMPONENT - Fixed Sidebar Navigation
// ============================================
// This is the left sidebar that contains:
// - Navigation menu
// - Social media links
// - Mobile toggle button

export default function Header() {
  return (
    <header id="header" className="header dark-background d-flex flex-column justify-content-center">
      
      {/* Mobile menu toggle button */}
      <i className="header-toggle d-xl-none bi bi-list"></i>

      <div className="header-container d-flex flex-column align-items-start">
        
        {/* NAVIGATION MENU */}
        <nav id="navmenu" className="navmenu">
          <ul>
            <li><a href="#hero" className="active"><i className="bi bi-house navicon"></i>Home</a></li>
            <li><a href="#about"><i className="bi bi-person navicon"></i> About</a></li>
            <li><a href="#resume"><i className="bi bi-file-earmark-text navicon"></i> Resume</a></li>
            <li><a href="#portfolio"><i className="bi bi-images navicon"></i> Portfolio</a></li>
            <li><a href="#services"><i className="bi bi-hdd-stack navicon"></i> Services</a></li>
            <li><a href="#contact"><i className="bi bi-envelope navicon"></i> Contact</a></li>
          </ul>
        </nav>

        {/* SOCIAL MEDIA LINKS */}
        {/* TODO: Replace '#' with your actual social media URLs */}
        <div className="social-links text-center">
          <a href="#" className="twitter"><i className="bi bi-twitter-x"></i></a>
          <a href="#" className="facebook"><i className="bi bi-facebook"></i></a>
          <a href="https://www.instagram.com/trilok_.__" className="instagram"><i className="bi bi-instagram"></i></a>
          <a href="#" className="google-plus"><i className="bi bi-skype"></i></a>
          <a href="https://www.linkedin.com/in/trilok-s-bisht-4b180b390" className="linkedin"><i className="bi bi-linkedin"></i></a>
        </div>

      </div>

    </header>
  )
}
