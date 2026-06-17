// ============================================
// RESUME COMPONENT - Dark Theme Professional Resume
// ============================================

export default function Resume() {
  return (
    <section id="resume" className="resume section dark-background">

      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>Resume</h2>
        <p>Magnam dolores commodi suscipit. Necessitatibus eius consequatur ex aliquid fuga eum quidem. Sit sint consectetur velit. Quisquam quos quisquam cupiditate. Et nemo qui impedit suscipit alias ea. Quia fugiat sit in iste officiis commodi quidem hic quas.</p>
      </div>

      <div className="container">
        <div className="row">

          {/* LEFT SIDEBAR - Profile & Summary */}
          <div className="col-lg-4" data-aos="fade-up" data-aos-delay="100">
            <div className="resume-sidebar-box">
              
              {/* Profile Photo with Border */}
              <div className="profile-photo">
                <img src="/assets/img/profile/profile-img.jpg" alt="Profile" />
              </div>

              {/* Professional Summary */}
              <div className="summary-section">
                <h3>Professional Summary</h3>
                <p>Driven software architect with expertise in developing scalable, high-performance enterprise solutions. Passionate about leveraging cutting-edge technologies to solve complex business challenges.</p>
              </div>

              {/* Contact Information */}
              <div className="contact-section">
                <h3>Contact Information</h3>
                <ul className="contact-list">
                  <li>
                    <i className="bi bi-geo-alt"></i>
                    <span>H-6080 Deopuri, Raipur, Chattisgarh 492015 </span>
                  </li>
                  <li>
                    <i className="bi bi-envelope"></i>
                    <span>alcuaradgarp@gmai.com</span>
                  </li>
                  <li>
                    <i className="bi bi-phone"></i>
                    <span>(+91) 9770812260</span>
                  </li>
                  <li>
                    <i className="bi bi-linkedin"></i>
                    <span>TRILOK S. BISHT</span>
                  </li>
                </ul>
              </div>

              {/* Technical Skills */}
              <div className="skills-section">
                <h3>Technical Skills</h3>
                
                <div className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">Web Development</span>
                    <span className="skill-percentage">95%</span>
                  </div>
                  <div className="progress">
                    <div className="progress-bar" style={{width: '95%'}}></div>
                  </div>
                </div>

                <div className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">UI/UX Design</span>
                    <span className="skill-percentage">85%</span>
                  </div>
                  <div className="progress">
                    <div className="progress-bar" style={{width: '85%'}}></div>
                  </div>
                </div>

                <div className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">Cloud Architecture</span>
                    <span className="skill-percentage">90%</span>
                  </div>
                  <div className="progress">
                    <div className="progress-bar" style={{width: '90%'}}></div>
                  </div>
                </div>

                <div className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">Project Management</span>
                    <span className="skill-percentage">80%</span>
                  </div>
                  <div className="progress">
                    <div className="progress-bar" style={{width: '80%'}}></div>
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* RIGHT COLUMN - Timeline Layout */}
          <div className="col-lg-8" data-aos="fade-up" data-aos-delay="200">
            
            {/* Professional Experience */}
            <div className="timeline-section">
              <h2 className="section-heading">
                <i className="bi bi-briefcase"></i>
                Professional Experience
              </h2>

              <div className="timeline">
                {/* Senior Software Architect */}
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h4>Senior Software Architect</h4>
                      <span className="timeline-date">2022 - Present</span>
                    </div>
                    <p className="timeline-company">
                      <i className="bi bi-building"></i>
                      Tech Innovations Inc.
                    </p>
                    <ul className="timeline-list">
                      <li>Lead the architectural design and implementation of enterprise-scale applications</li>
                      <li>Mentor team of 12 developers and establish technical best practices</li>
                      <li>Drive adoption of microservices architecture and cloud-native solutions</li>
                      <li>Reduce system downtime by 75% through improved architecture and monitoring</li>
                    </ul>
                  </div>
                </div>

                {/* Lead Developer */}
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h4>Lead Developer</h4>
                      <span className="timeline-date">2019 - 2022</span>
                    </div>
                    <p className="timeline-company">
                      <i className="bi bi-building"></i>
                      Digital Solutions Corp.
                    </p>
                    <ul className="timeline-list">
                      <li>Spearheaded development of company's flagship product reaching 1M+ users</li>
                      <li>Implemented CI/CD pipeline reducing deployment time by 60%</li>
                      <li>Managed team of 8 developers across multiple projects</li>
                      <li>Increased code test coverage from 45% to 90%</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Education Section */}
            <div className="timeline-section">
              <h2 className="section-heading">
                <i className="bi bi-mortarboard"></i>
                Education
              </h2>

              <div className="timeline">
                {/* Master's Degree */}
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h4>Master of Science in Computer Science</h4>
                      <span className="timeline-date">2017 - 2019</span>
                    </div>
                    <p className="timeline-company">
                      <i className="bi bi-bank"></i>
                      Stanford University
                    </p>
                    <p className="timeline-description">
                      Specialized in Artificial Intelligence and Machine Learning. Graduated with honors.
                    </p>
                  </div>
                </div>

                {/* Bachelor's Degree */}
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h4>Bachelor of Science in Software Engineering</h4>
                      <span className="timeline-date">2013 - 2017</span>
                    </div>
                    <p className="timeline-company">
                      <i className="bi bi-bank"></i>
                      MIT
                    </p>
                    <p className="timeline-description">
                      Dean's List all semesters. Led university's coding club.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications Section */}
            <div className="timeline-section">
              <h2 className="section-heading">
                <i className="bi bi-award"></i>
                Certifications
              </h2>

              <div className="timeline">
                {/* AWS Certification */}
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h4>AWS Certified Solutions Architect - Professional</h4>
                      <span className="timeline-date">2023</span>
                    </div>
                  </div>
                </div>

                {/* Google Cloud Certification */}
                <div className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h4>Google Cloud Professional Architect</h4>
                      <span className="timeline-date">2022</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

    </section>
  )
}
