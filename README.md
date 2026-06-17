# 🎨 SnapFolio Portfolio - Complete Setup Guide

## 📋 Overview

This is a **fully functional portfolio website** built with React and Vite, based on the SnapFolio Bootstrap template. Every file includes detailed comments to help you understand and customize the code easily.

---

## 🚀 Quick Start Guide

### **Step 1: Install Dependencies**

```bash
cd fixed_portfolio
npm install
```

This will install all required packages (React, Vite, etc.)

### **Step 2: Start Development Server**

```bash
npm run dev
```

Your portfolio will open at `http://localhost:3000`

### **Step 3: Build for Production**

```bash
npm run build
```

This creates optimized files in the `dist` folder ready for deployment.

---

## 📁 Project Structure Explained

```
fixed_portfolio/
│
├── public/                          # Static files (served as-is)
│   ├── assets/                      # All template assets
│   │   ├── css/
│   │   │   └── main.css            # Template styles (DON'T EDIT - use custom.css)
│   │   ├── js/
│   │   │   └── main.js             # Template JavaScript
│   │   ├── img/                    # Images folder
│   │   │   └── (place your images here)
│   │   └── vendor/                 # Third-party libraries (Bootstrap, AOS, etc.)
│   └── forms/                       # Contact form PHP handler
│
├── src/                             # React source code
│   ├── components/                  # All page sections
│   │   ├── Header.jsx              # Sidebar navigation
│   │   ├── Hero.jsx                # Landing/intro section
│   │   ├── About.jsx               # About section
│   │   ├── Resume.jsx              # Experience & skills
│   │   ├── Portfolio.jsx           # Projects showcase
│   │   ├── Services.jsx            # Services offered
│   │   └── Contact.jsx             # Contact form
│   │
│   ├── styles/
│   │   └── custom.css              # YOUR CUSTOM STYLES (edit this!)
│   │
│   ├── App.jsx                     # Main app component (combines all sections)
│   └── main.jsx                    # App entry point
│
├── index.html                       # HTML template
├── package.json                     # Dependencies list
├── vite.config.js                  # Vite configuration
└── README.md                        # This file

```

---

## ✏️ How to Customize Your Portfolio

### **1. Change Personal Information**

#### **Name and Title (Hero Section)**
📁 File: `src/components/Hero.jsx`

```jsx
// Line 27 - Change your name
<h2>John Doe</h2>  // ← CHANGE THIS

// Line 30 - Change your roles (typing animation)
<span className="typed" data-typed-items="Designer, Developer, Freelancer, Photographer"></span>
// ← CHANGE: "Your Role 1, Your Role 2, Your Role 3"
```

#### **About Section Details**
📁 File: `src/components/About.jsx`

```jsx
// Line 32 - Job title
<h2>UI/UX Designer &amp; Web Developer.</h2>  // ← CHANGE THIS

// Lines 40-57 - Personal info
<li><strong>Birthday:</strong> <span>1 May 1995</span></li>  // ← CHANGE
<li><strong>Phone:</strong> <span>+123 456 7890</span></li>  // ← CHANGE
<li><strong>Email:</strong> <span>email@example.com</span></li>  // ← CHANGE
// ... etc
```

---

### **2. Change Colors (Theme)**

📁 File: `src/styles/custom.css`

```css
/* Add these to change colors */
:root {
  --accent-color: #ff6b6b;        /* Main brand color */
  --background-color: #1a1a1a;    /* Background */
  --default-color: #ffffff;       /* Text color */
  --heading-color: #ffffff;       /* Headings */
}
```

**Popular Color Schemes:**
- **Blue Theme**: `--accent-color: #3498db;`
- **Purple Theme**: `--accent-color: #9b59b6;`
- **Green Theme**: `--accent-color: #2ecc71;`
- **Orange Theme**: `--accent-color: #e74c3c;`

---

### **3. Replace Images**

#### **Profile/Hero Image**
1. Prepare your image (recommended: 800x800px)
2. Save it as: `public/assets/img/hero-img.png`
3. It will automatically appear in the Hero section

#### **About Section Profile Image**
1. Prepare your photo (recommended: 600x800px)
2. Save it as: `public/assets/img/profile-img.jpg`

#### **Portfolio Project Images**
1. Place images in: `public/assets/img/portfolio/`
2. Name them: `app-1.jpg`, `product-1.jpg`, etc.
3. Update references in `src/components/Portfolio.jsx`

**Image Naming Convention:**
- Hero: `hero-img.png`
- Profile: `profile-img.jpg`
- Portfolio: `app-1.jpg`, `product-2.jpg`, `branding-1.jpg`, etc.

---

### **4. Update Resume/Experience**

📁 File: `src/components/Resume.jsx`

#### **Education Section (Lines 24-44)**
```jsx
<div className="resume-item">
  <h4>Your Degree Name</h4>               // ← CHANGE
  <h5>2015 - 2016</h5>                   // ← CHANGE dates
  <p><em>Your University Name</em></p>    // ← CHANGE
  <p>Description of your education</p>    // ← CHANGE
</div>
```

#### **Work Experience (Lines 51-81)**
```jsx
<div className="resume-item">
  <h4>Your Job Title</h4>                 // ← CHANGE
  <h5>2019 - Present</h5>                // ← CHANGE dates
  <p><em>Company Name, Location</em></p>  // ← CHANGE
  <ul>
    <li>Your responsibility 1</li>        // ← CHANGE
    <li>Your responsibility 2</li>        // ← CHANGE
  </ul>
</div>
```

#### **Skills (Lines 91-145)**
```jsx
<div className="progress-item">
  <span className="skill"><span>HTML</span> <i className="val">100%</i></span>
  // ← CHANGE skill name and percentage
  <div className="progress-bar" aria-valuenow="100"></div>
  // ← CHANGE aria-valuenow to match percentage
</div>
```

---

### **5. Update Portfolio Projects**

📁 File: `src/components/Portfolio.jsx`

Each project follows this structure:

```jsx
<div className="col-lg-4 col-md-6 portfolio-item isotope-item filter-app">
  <div className="portfolio-content h-100">
    {/* Project image */}
    <img src="/assets/img/portfolio/app-1.jpg" className="img-fluid" alt="App 1" />
    
    <div className="portfolio-info">
      {/* Project title */}
      <h4>App 1</h4>                        // ← CHANGE title
      
      {/* Project description */}
      <p>Mobile application design</p>       // ← CHANGE description
      
      {/* Lightbox link (click to zoom image) */}
      <a href="/assets/img/portfolio/app-1.jpg" className="glightbox preview-link">
        <i className="bi bi-zoom-in"></i>
      </a>
      
      {/* Details page link */}
      <a href="portfolio-details.html" className="details-link">
        <i className="bi bi-link-45deg"></i>
      </a>
    </div>
  </div>
</div>
```

**Filter Categories:**
- `filter-app` - Web/Mobile apps
- `filter-product` - Physical products
- `filter-branding` - Branding/Identity
- `filter-books` - Editorial/Books

---

### **6. Update Services**

📁 File: `src/components/Services.jsx`

```jsx
<div className="col-lg-4 col-md-6 service-item d-flex">
  <div className="icon flex-shrink-0">
    <i className="bi bi-easel"></i>        // ← CHANGE icon
  </div>
  <div>
    <h4 className="title">Web Design</h4>  // ← CHANGE service name
    <p className="description">            // ← CHANGE description
      Creating visually stunning websites...
    </p>
  </div>
</div>
```

**Icon Options** (from Bootstrap Icons):
- `bi-easel` - Design
- `bi-code-slash` - Development
- `bi-phone` - Mobile
- `bi-palette` - Creative
- `bi-camera` - Photography
- `bi-graph-up` - Marketing

[View all icons →](https://icons.getbootstrap.com/)

---

### **7. Update Contact Information**

📁 File: `src/components/Contact.jsx`

```jsx
// Lines 21-36 - Contact details
<p>A108 Adam Street, New York, NY 535022</p>  // ← Address
<p>+1 5589 55488 55</p>                       // ← Phone
<p>info@example.com</p>                       // ← Email
```

#### **Update Map Location**
Replace the Google Maps iframe `src` URL (Line 42) with your location:
1. Go to [Google Maps](https://maps.google.com)
2. Search for your address
3. Click "Share" → "Embed a map"
4. Copy the iframe URL
5. Replace the existing URL in the code

---

### **8. Update Social Media Links**

#### **Header Sidebar**
📁 File: `src/components/Header.jsx`

```jsx
// Lines 30-36 - Update URLs
<a href="#" className="twitter">     // ← Add your Twitter URL
<a href="#" className="facebook">    // ← Add your Facebook URL
<a href="#" className="instagram">   // ← Add your Instagram URL
<a href="#" className="linkedin">    // ← Add your LinkedIn URL
```

#### **Hero Section**
📁 File: `src/components/Hero.jsx`

```jsx
// Lines 34-38 - Update URLs
<a href="#"><i className="bi bi-twitter-x"></i></a>   // ← Add URL
<a href="#"><i className="bi bi-facebook"></i></a>    // ← Add URL
<a href="#"><i className="bi bi-instagram"></i></a>   // ← Add URL
<a href="#"><i className="bi bi-linkedin"></i></a>    // ← Add URL
```

---

## 🎨 Advanced Customization

### **Change Fonts**

📁 File: `index.html` (Line 11-12)

Replace the Google Fonts URL with your chosen fonts:

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap" rel="stylesheet">
```

Then update `src/styles/custom.css`:

```css
:root {
  --default-font: "YourFont", sans-serif;
}
```

### **Adjust Spacing**

📁 File: `src/styles/custom.css`

```css
/* Section padding */
.section {
  padding: 100px 0;  /* Top/bottom spacing */
}

/* Container width */
.container {
  max-width: 1200px;  /* Change site width */
}
```

### **Add Custom Animations**

📁 File: `src/styles/custom.css`

```css
/* Hover effects */
.portfolio-item:hover {
  transform: scale(1.05);
  transition: transform 0.3s ease;
}

/* Custom animation */
@keyframes slideIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
```

---

## 🐛 Common Issues & Solutions

### **Issue 1: Images Not Showing**

**Problem:** Images display as broken links

**Solution:**
1. Check file paths: Images must be in `public/assets/img/`
2. Verify file names match exactly (case-sensitive)
3. Check file extensions (.jpg, .png, etc.)
4. Restart dev server: `npm run dev`

### **Issue 2: Animations Not Working**

**Problem:** Scroll animations (AOS) don't trigger

**Solution:**
1. Check browser console for errors (F12)
2. Ensure AOS library is loaded (check Network tab)
3. Clear browser cache (Ctrl+Shift+R)

### **Issue 3: Contact Form Not Sending**

**Problem:** Form submits but no email received

**Solution:**
1. Update `public/forms/contact.php` with your email
2. Ensure your web host supports PHP mail()
3. Consider using EmailJS or Formspree for easy setup

### **Issue 4: Portfolio Filter Not Working**

**Problem:** Clicking filter buttons doesn't filter items

**Solution:**
1. Ensure Isotope library is loaded
2. Check console for JavaScript errors
3. Verify `data-filter` attributes match between buttons and items

### **Issue 5: Slow Page Load**

**Problem:** Website loads slowly

**Solution:**
1. Optimize images (use TinyPNG or similar)
2. Use WebP format for better compression
3. Lazy load images
4. Run `npm run build` for production optimization

---

## 📝 Development Workflow

### **Typical Editing Process:**

1. **Make changes** to component files (`.jsx`)
2. **Save** - Vite auto-reloads the browser
3. **Check** the result in browser
4. **Repeat** until satisfied
5. **Build** for production: `npm run build`

### **Best Practices:**

✅ **DO:**
- Edit files in `src/components/` for content changes
- Add custom CSS to `src/styles/custom.css`
- Place images in `public/assets/img/`
- Test on mobile devices (responsive design)
- Commit changes to Git regularly

❌ **DON'T:**
- Edit `public/assets/css/main.css` (template CSS)
- Edit `node_modules/` folder
- Delete `public/assets/vendor/` libraries
- Forget to save before testing

---

## 🚀 Deployment Guide

### **Option 1: Netlify (Easiest)**

1. Build your site: `npm run build`
2. Sign up at [Netlify](https://netlify.com)
3. Drag and drop the `dist` folder
4. Done! Your site is live

### **Option 2: Vercel**

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts
4. Your site is deployed!

### **Option 3: GitHub Pages**

1. Install gh-pages: `npm install -D gh-pages`
2. Add to `package.json`:
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```
3. Run: `npm run deploy`

### **Option 4: Traditional Hosting**

1. Run: `npm run build`
2. Upload `dist/` folder contents to your server
3. Point domain to the uploaded files

---

## 📚 Understanding the Code Structure

### **Component Architecture**

Each section is a separate component:

```
App.jsx (Main Container)
  ├── Header.jsx (Navigation)
  └── main.main (Content Area)
      ├── Hero.jsx
      ├── About.jsx
      ├── Resume.jsx
      ├── Portfolio.jsx
      ├── Services.jsx
      └── Contact.jsx
```

### **How Sections Work**

```jsx
// Each component is a function that returns JSX (HTML-like syntax)
export default function SectionName() {
  return (
    <section id="section-name" className="section-class">
      {/* Your content here */}
    </section>
  )
}
```

### **Comment Markers Explained**

```jsx
// ============================================
// SECTION TITLE - Brief Description
// ============================================
// Detailed explanation of what this section does
// and what features it includes

/* TODO: Action items for customization */
/* ← CHANGE THIS - Inline hints for editing */
```

---

## 🎓 Learning Resources

### **React Basics**
- [React Official Docs](https://react.dev) - Best place to learn React
- [React Tutorial](https://react.dev/learn) - Step-by-step guide

### **CSS Customization**
- [CSS Variables Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [Bootstrap Icons](https://icons.getbootstrap.com/)

### **Vite Build Tool**
- [Vite Guide](https://vitejs.dev/guide/)

---

## 💡 Tips for Success

1. **Start Small:** Change one thing at a time
2. **Use Browser DevTools:** Press F12 to inspect and debug
3. **Save Often:** Vite auto-reloads on save
4. **Test Responsive:** Use mobile view in DevTools
5. **Read Comments:** Every file has helpful comments
6. **Ask for Help:** Check GitHub issues or Stack Overflow

---

## 📞 Need Help?

- **Check comments in code** - Every file is documented
- **Browser console** - Press F12 to see errors
- **Re-read this README** - Most answers are here

---

## ✨ Credits

- **Template:** SnapFolio by BootstrapMade
- **Framework:** React
- **Build Tool:** Vite
- **Icons:** Bootstrap Icons
- **Animations:** AOS (Animate On Scroll)

---

## 📄 License

This project uses the SnapFolio template by BootstrapMade.
- Template URL: https://bootstrapmade.com/snapfolio-bootstrap-portfolio-template/
- License: https://bootstrapmade.com/license/

---

**🎉 You're all set! Start customizing your portfolio now!**

**Quick Start Reminder:**
```bash
npm install
npm run dev
```

Then open your browser to `http://localhost:3000`

Happy coding! 🚀
