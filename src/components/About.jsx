// ============================================
// ABOUT COMPONENT - Professional Profile Section
// ============================================
// This section displays comprehensive professional information
// Layout: Left sidebar (profile card - STICKY) + Right content area (scrollable details)
// 
// KEY FEATURES:
// - Sticky profile card that stays visible while scrolling
// - Professional introduction and bio
// - Statistics showcase (projects, experience, satisfaction)
// - Specialization and experience details
// - Educational background and languages
// - Interactive skills display with circular progress indicators
// - Achievement metrics with icon cards
// ============================================

export default function About() {
  return (
    // ============================================
    // MAIN ABOUT SECTION CONTAINER
    // ============================================
    // Main section wrapper with unique ID for navigation
    // This allows smooth scrolling when clicking navigation links
    <section id="about" className="about section">

      {/* ============================================
          SECTION TITLE & INTRODUCTION
          ============================================ 
          Purpose: Introduces the About section to users
          Layout: Centered heading with descriptive text
          Animation: Fade-up effect on scroll (AOS library)
      */}
      <div className="container section-title" data-aos="fade-up">
        {/* Main section heading - announces the section content */}
        <h2>About</h2>
        
        {/* Brief description explaining what users will find in this section */}
        <p>
          Learn more about me, my background, and what drives my passion for 
          creating exceptional digital experiences.
        </p>
      </div>

      {/* ============================================
          MAIN CONTENT CONTAINER
          ============================================ 
          Purpose: Houses the two-column layout
          Animation: Slight delay for staggered effect
      */}
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        
        {/* Bootstrap responsive row with gutter spacing */}
        <div className="row gy-4">

          {/* ============================================
              LEFT COLUMN - STICKY PROFILE CARD
              ============================================ 
              Purpose: Display personal information that stays visible while scrolling
              Columns: 4 out of 12 on large screens (33% width), full width on mobile
              Behavior: STICKY positioning keeps it in view during scroll
          */}
          <div className="col-lg-4">
            
            {/* ============================================
                PROFILE CARD - Sticky Container
                ============================================
                This card contains all personal/contact information
                The 'profile-card-sticky' class makes it stick to viewport
            */}
            <div className="profile-card profile-card-sticky">
              
              {/* ============================================
                  PROFILE HEADER - Image & Verification Badge
                  ============================================ 
                  Purpose: Visual identification with profile photo
                  Features: Circular image with accent border, verification badge overlay
              */}
              <div className="profile-header">
                
                {/* Circular Profile Image Wrapper */}
                <div className="profile-image">
                  {/* 
                    Actual profile photo 
                    Alt text for accessibility and SEO
                  */}
                  <img 
                    src="/assets/img/profile/profile-img.jpg" 
                    alt="Trilok S. Bisht - Creative Director" 
                  />
                </div>
                
                {/* 
                  Verification Badge - Checkmark Icon
                  Purpose: Indicates verified/authenticated/active status
                  Position: Overlays bottom-right of profile image
                */}
                <div className="profile-badge">
                  {/* Bootstrap icon - checkmark to show verification */}
                  <i className="bi bi-check-lg"></i>
                </div>
                
              </div>

              {/* ============================================
                  PROFILE CONTENT - Name & Professional Title
                  ============================================ 
                  Purpose: Displays identity and professional role
              */}
              <div className="profile-content">
                {/* Full name - prominently displayed */}
                <h3>Trilok S. Bisht</h3>
                
                {/* 
                  Job title/profession 
                  Uses 'profession' class for accent color styling
                */}
                <p className="profession">Creative Director & Developer</p>
              </div>

              {/* ============================================
                  CONTACT INFORMATION LINKS
                  ============================================ 
                  Purpose: Provides multiple ways to contact
                  Features: Interactive links with icons, hover effects
                  Items: Email, Phone, Location
              */}
              <div className="contact-links">
                
                {/* 
                  Email Contact Link 
                  Uses 'mailto:' protocol to open email client
                */}
                <a href="mailto:trilok@example.com" className="contact-item">
                  {/* Envelope icon for visual identification */}
                  <i className="bi bi-envelope"></i>
                  {/* Email address text */}
                  <span>trilok@example.com</span>
                </a>
                
                {/* 
                  Phone Contact Link 
                  Uses 'tel:' protocol to initiate phone call
                */}
                <a href="tel:+15551234567" className="contact-item">
                  {/* Telephone icon */}
                  <i className="bi bi-telephone"></i>
                  {/* Phone number */}
                  <span>+1 (555) 123-4567</span>
                </a>
                
                {/* 
                  Location Information 
                  Note: Not a link, just displays location
                */}
                <div className="contact-item">
                  {/* Location pin icon */}
                  <i className="bi bi-geo-alt"></i>
                  {/* City and state */}
                  <span>San Francisco, CA</span>
                </div>
                
              </div>

            </div>
          </div>

          {/* ============================================
              RIGHT COLUMN - SCROLLABLE CONTENT AREA
              ============================================ 
              Purpose: Contains all detailed information that scrolls
              Columns: 8 out of 12 on large screens (66% width), full width on mobile
              Behavior: Scrolls normally while left card stays sticky
          */}
          <div className="col-lg-8">
            
            {/* 
              Content wrapper with left padding 
              Padding creates visual separation from sticky sidebar
            */}
            <div className="about-content">
              
              {/* ============================================
                  SECTION HEADER - Badge & Main Title
                  ============================================ 
                  Purpose: Introduces the content with visual flair
                  Components: Small badge + large heading
              */}
              <div className="section-header">
                {/* 
                  Badge Text - "Get to Know Me"
                  Visual element that draws attention to section
                */}
                <span className="badge-text">Get to Know Me</span>
                
                {/* 
                  Main Content Heading 
                  Describes the focus of this section
                */}
                <h2>Passionate About Creating Digital Experiences</h2>
              </div>

              {/* ============================================
                  DESCRIPTION / BIO PARAGRAPHS
                  ============================================ 
                  Purpose: Provides personal/professional narrative
                  Format: Multiple paragraphs for better readability
              */}
              <div className="description">
                
                {/* 
                  First paragraph - Main introduction 
                  Placeholder text - replace with actual bio
                */}
                <p>
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem 
                  accusantium doloremque laudantium, totam rem aperiam, eaque ipsa 
                  quae ab illo inventore veritatis et quasi architecto beatae vitae 
                  dicta sunt explicabo.
                </p>
                
                {/* 
                  Second paragraph - Additional details 
                  Provides more context about experience/approach
                */}
                <p>
                  Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis 
                  suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur.
                </p>
                
              </div>

              {/* ============================================
                  STATISTICS GRID - Key Metrics Display
                  ============================================ 
                  Purpose: Showcases impressive numbers at-a-glance
                  Layout: 3-column grid (responsive to 1 column on mobile)
                  Metrics: Projects, Experience, Satisfaction rate
              */}
              <div className="stats-grid">
                
                {/* 
                  Statistic 1: Projects Completed 
                  Shows total number of completed projects
                */}
                <div className="stat-item">
                  {/* Large number for visual impact */}
                  <span className="stat-number">150+</span>
                  {/* Descriptive label */}
                  <span className="stat-label">Projects Completed</span>
                </div>
                
                {/* 
                  Statistic 2: Years of Experience 
                  Demonstrates professional tenure
                */}
                <div className="stat-item">
                  <span className="stat-number">5+</span>
                  <span className="stat-label">Years Experience</span>
                </div>
                
                {/* 
                  Statistic 3: Client Satisfaction Rate 
                  Shows quality of work through client feedback
                */}
                <div className="stat-item">
                  <span className="stat-number">98%</span>
                  <span className="stat-label">Client Satisfaction</span>
                </div>
                
              </div>

              {/* ============================================
                  PROFESSIONAL DETAILS GRID
                  ============================================ 
                  Purpose: Displays additional professional information
                  Layout: 2-column grid in rows (responsive to 1 column)
                  Information: Specialization, Experience level, Education, Languages
              */}
              <div className="details-grid">
                
                {/* 
                  First Row - Specialization & Experience Level 
                */}
                <div className="detail-row">
                  
                  {/* Detail Item: Specialization */}
                  <div className="detail-item">
                    {/* Label - describes what information follows */}
                    <span className="detail-label">Specialization</span>
                    {/* Value - the actual information */}
                    <span className="detail-value">UI/UX Design & Development</span>
                  </div>
                  
                  {/* Detail Item: Experience Level */}
                  <div className="detail-item">
                    <span className="detail-label">Experience Level</span>
                    <span className="detail-value">Senior Professional</span>
                  </div>
                  
                </div>

                {/* 
                  Second Row - Education & Languages 
                */}
                <div className="detail-row">
                  
                  {/* Detail Item: Education */}
                  <div className="detail-item">
                    <span className="detail-label">Education</span>
                    <span className="detail-value">Bachelor's in Computer Science</span>
                  </div>
                  
                  {/* Detail Item: Languages */}
                  <div className="detail-item">
                    <span className="detail-label">Languages</span>
                    {/* Multiple languages separated by commas */}
                    <span className="detail-value">English, Hindi, Spanish</span>
                  </div>
                  
                </div>

              </div>

              {/* ============================================
                  CALL-TO-ACTION BUTTONS
                  ============================================ 
                  Purpose: Provides actions user can take
                  Buttons: Download Resume (primary), View Portfolio (secondary)
                  NOTE: This is the LAST element in the two-column layout
              */}
              <div className="cta-section">
                
                {/* 
                  Primary CTA Button - Download Resume 
                  Most important action, styled with accent color
                */}
                <a href="#" className="btn btn-primary">
                  {/* Download icon for visual clarity */}
                  <i className="bi bi-download"></i>
                  {/* Button text */}
                  Download Resume
                </a>
                
                {/* 
                  Secondary CTA Button - View Portfolio 
                  Alternative action, outlined style for less emphasis
                */}
                <a href="#portfolio" className="btn btn-outline">
                  {/* Arrow icon suggests navigation */}
                  <i className="bi bi-arrow-right"></i>
                  {/* Button text */}
                  View Portfolio
                </a>
                
              </div>

            </div>
          </div>

        </div>
        {/* END OF TWO-COLUMN LAYOUT (row gy-4) */}
        {/* Left sticky sidebar and right content area END HERE */}

        {/* ============================================
            ACHIEVEMENT METRICS - Full Width Section
            ============================================ 
            Purpose: Visual display of key achievements 
            Layout: Full-width container BELOW the two-column layout
            Features: Colorful icons, large numbers, descriptive labels
            Style: Happy clients, projects, hours, workers
            NOTE: This section breaks out of the two-column layout
        */}
        <div className="achievement-metrics-fullwidth">
          
          {/* 
            Metric 1: Happy Clients 
            Shows number of satisfied clients
          */}
          <div className="metric-card">
            {/* Icon container with smiley face - gray color scheme */}
            <div className="metric-icon metric-icon-gray">
              <i className="bi bi-emoji-smile"></i>
            </div>
            {/* Large number display */}
            <div className="metric-number">232</div>
            {/* Descriptive label */}
            <div className="metric-label">Happy Clients</div>
          </div>
          
          {/* 
            Metric 2: Projects 
            Total number of projects completed
          */}
          <div className="metric-card">
            {/* Icon container with document/list icon - orange color scheme */}
            <div className="metric-icon metric-icon-orange">
              <i className="bi bi-journal-text"></i>
            </div>
            <div className="metric-number">521</div>
            <div className="metric-label">Projects</div>
          </div>
          
          {/* 
            Metric 3: Hours of Support 
            Total hours dedicated to client support
          */}
          <div className="metric-card">
            {/* Icon container with headphones/support icon - green color scheme */}
            <div className="metric-icon metric-icon-green">
              <i className="bi bi-headset"></i>
            </div>
            <div className="metric-number">1463</div>
            <div className="metric-label">Hours Of Support</div>
          </div>
          
          {/* 
            Metric 4: Hard Workers 
            Number of team members
          */}
          <div className="metric-card">
            {/* Icon container with people/team icon - purple color scheme */}
            <div className="metric-icon metric-icon-purple">
              <i className="bi bi-people"></i>
            </div>
            <div className="metric-number">15</div>
            <div className="metric-label">Hard Workers</div>
          </div>
          
        </div>
        {/* END OF ACHIEVEMENT METRICS FULL WIDTH SECTION */}

        {/* ============================================
            SKILLS SECTION - Full Width with Circular Progress
            ============================================ 
            Purpose: Shows technical skills with eye-catching circular indicators
            Layout: Full-width container BELOW achievement metrics
            Features: Circular progress rings, percentages, animated fills
            Style: Modern, visual, more engaging than traditional bars
            NOTE: This section also breaks out of the two-column layout
        */}
        <div className="skills-section-fullwidth">
          
          {/* Section header with title and description */}
          <div className="skills-header">
            <h3>Skills</h3>
            <p>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</p>
          </div>

          {/* ============================================
              SKILLS GRID - Circular Progress Indicators
              ============================================ 
              Purpose: Displays all skills in a grid with circular progress
              Layout: Responsive grid (4 columns → 2 → 1)
          */}
          <div className="skills-grid-circular">
            
            {/* 
              Skill 1: HTML/CSS - 95% proficiency
              Circular progress indicator with percentage in center
            */}
            <div className="skill-item-circular">
              {/* SVG circular progress ring */}
              <div className="circular-progress" data-percentage="95">
                <svg className="progress-ring" width="120" height="120">
                  {/* Background circle (gray track) */}
                  <circle
                    className="progress-ring-circle-bg"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                  />
                  {/* Foreground circle (colored progress) - animated */}
                  <circle
                    className="progress-ring-circle"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                    style={{
                      strokeDasharray: `${2 * Math.PI * 52}`,
                      strokeDashoffset: `${2 * Math.PI * 52 * (1 - 0.95)}`
                    }}
                  />
                </svg>
                {/* Percentage text in center of circle */}
                <div className="progress-text">95%</div>
              </div>
              {/* Skill name label below circle */}
              <div className="skill-name-circular">HTML/CSS</div>
            </div>

            {/* 
              Skill 2: JavaScript - 85% proficiency
            */}
            <div className="skill-item-circular">
              <div className="circular-progress" data-percentage="85">
                <svg className="progress-ring" width="120" height="120">
                  <circle
                    className="progress-ring-circle-bg"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                  />
                  <circle
                    className="progress-ring-circle"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                    style={{
                      strokeDasharray: `${2 * Math.PI * 52}`,
                      strokeDashoffset: `${2 * Math.PI * 52 * (1 - 0.85)}`
                    }}
                  />
                </svg>
                <div className="progress-text">85%</div>
              </div>
              <div className="skill-name-circular">JavaScript</div>
            </div>

            {/* 
              Skill 3: React - 90% proficiency
            */}
            <div className="skill-item-circular">
              <div className="circular-progress" data-percentage="90">
                <svg className="progress-ring" width="120" height="120">
                  <circle
                    className="progress-ring-circle-bg"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                  />
                  <circle
                    className="progress-ring-circle"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                    style={{
                      strokeDasharray: `${2 * Math.PI * 52}`,
                      strokeDashoffset: `${2 * Math.PI * 52 * (1 - 0.90)}`
                    }}
                  />
                </svg>
                <div className="progress-text">90%</div>
              </div>
              <div className="skill-name-circular">React</div>
            </div>

            {/* 
              Skill 4: Node.js - 75% proficiency
            */}
            <div className="skill-item-circular">
              <div className="circular-progress" data-percentage="75">
                <svg className="progress-ring" width="120" height="120">
                  <circle
                    className="progress-ring-circle-bg"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                  />
                  <circle
                    className="progress-ring-circle"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                    style={{
                      strokeDasharray: `${2 * Math.PI * 52}`,
                      strokeDashoffset: `${2 * Math.PI * 52 * (1 - 0.75)}`
                    }}
                  />
                </svg>
                <div className="progress-text">75%</div>
              </div>
              <div className="skill-name-circular">Node.js</div>
            </div>

            {/* 
              Skill 5: Python - 80% proficiency
            */}
            <div className="skill-item-circular">
              <div className="circular-progress" data-percentage="80">
                <svg className="progress-ring" width="120" height="120">
                  <circle
                    className="progress-ring-circle-bg"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                  />
                  <circle
                    className="progress-ring-circle"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                    style={{
                      strokeDasharray: `${2 * Math.PI * 52}`,
                      strokeDashoffset: `${2 * Math.PI * 52 * (1 - 0.80)}`
                    }}
                  />
                </svg>
                <div className="progress-text">80%</div>
              </div>
              <div className="skill-name-circular">Python</div>
            </div>

            {/* 
              Skill 6: Database Management - 70% proficiency
            */}
            <div className="skill-item-circular">
              <div className="circular-progress" data-percentage="70">
                <svg className="progress-ring" width="120" height="120">
                  <circle
                    className="progress-ring-circle-bg"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                  />
                  <circle
                    className="progress-ring-circle"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                    style={{
                      strokeDasharray: `${2 * Math.PI * 52}`,
                      strokeDashoffset: `${2 * Math.PI * 52 * (1 - 0.70)}`
                    }}
                  />
                </svg>
                <div className="progress-text">70%</div>
              </div>
              <div className="skill-name-circular">Database Management</div>
            </div>

            {/* 
              Skill 7: UI/UX Design - 88% proficiency
            */}
            <div className="skill-item-circular">
              <div className="circular-progress" data-percentage="88">
                <svg className="progress-ring" width="120" height="120">
                  <circle
                    className="progress-ring-circle-bg"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                  />
                  <circle
                    className="progress-ring-circle"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                    style={{
                      strokeDasharray: `${2 * Math.PI * 52}`,
                      strokeDashoffset: `${2 * Math.PI * 52 * (1 - 0.88)}`
                    }}
                  />
                </svg>
                <div className="progress-text">88%</div>
              </div>
              <div className="skill-name-circular">UI/UX Design</div>
            </div>

            {/* 
              Skill 8: Photoshop - 92% proficiency
            */}
            <div className="skill-item-circular">
              <div className="circular-progress" data-percentage="92">
                <svg className="progress-ring" width="120" height="120">
                  <circle
                    className="progress-ring-circle-bg"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                  />
                  <circle
                    className="progress-ring-circle"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                    style={{
                      strokeDasharray: `${2 * Math.PI * 52}`,
                      strokeDashoffset: `${2 * Math.PI * 52 * (1 - 0.92)}`
                    }}
                  />
                </svg>
                <div className="progress-text">92%</div>
              </div>
              <div className="skill-name-circular">Photoshop</div>
            </div>

          </div>
          {/* END OF CIRCULAR SKILLS GRID */}

        </div>
        {/* END OF SKILLS SECTION FULL WIDTH */}

      </div>
      {/* END OF MAIN CONTAINER */}

    </section>
  )
}
