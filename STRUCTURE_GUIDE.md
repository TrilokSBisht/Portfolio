# 📐 Complete Structure Guide

## Understanding the File Organization

This guide explains EXACTLY what each file does and how they work together.

---

## 🗂️ Root Level Files

### `package.json`
**Purpose:** Lists all the libraries your project needs

**Key Sections:**
- `dependencies`: Libraries needed for the app to run
- `devDependencies`: Libraries needed only during development
- `scripts`: Commands you can run (dev, build, preview)

**When to edit:** When adding new npm packages

---

### `vite.config.js`
**Purpose:** Configuration for Vite (the build tool)

**What it controls:**
- Which plugins to use (React plugin)
- Development server settings
- Build optimization

**When to edit:** Rarely needed for basic usage

---

### `index.html`
**Purpose:** The main HTML file that loads your React app

**Structure:**
```html
<head>
  <!-- Fonts, vendor CSS -->
</head>
<body>
  <div id="root"></div>        <!-- React mounts here -->
  <script src="/src/main.jsx"></script>  <!-- React entry point -->
  <!-- Vendor JavaScript libraries -->
</body>
```

**When to edit:**
- Changing page title
- Adding new fonts
- Adding external scripts/libraries

---

## 📁 src/ Folder (React Source Code)

### `main.jsx` - Entry Point
**Purpose:** The first JavaScript file that runs

**Flow:**
1. Imports React and ReactDOM
2. Imports App component
3. Imports custom CSS
4. Renders App into `<div id="root">`

```jsx
ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)
```

**When to edit:** Rarely (only for global setup)

---

### `App.jsx` - Main Container
**Purpose:** Combines all sections into one page

**Structure:**
```jsx
function App() {
  // Setup (useEffect for AOS)
  
  return (
    <>
      <Header />   <!-- Sidebar navigation -->
      <main>
        <Hero />     <!-- Each section -->
        <About />
        <Resume />
        <!-- etc -->
      </main>
    </>
  )
}
```

**When to edit:**
- Adding/removing sections
- Changing section order
- Adding global functionality

---

## 📦 src/components/ Folder

Each file is a complete section of your portfolio:

### `Header.jsx` - Navigation Sidebar
**What it contains:**
- Logo/Brand name
- Navigation menu (Home, About, Resume, etc.)
- Social media links
- Mobile menu toggle

**Styling:** Controlled by template CSS

**When to edit:**
- Changing menu items
- Updating social media links
- Modifying navigation structure

---

### `Hero.jsx` - Landing Section
**What it contains:**
- Your name/brand
- Typing animation (roles/titles)
- Profile image
- Social links
- Call-to-action buttons

**Key features:**
- Typed.js animation (auto-typing effect)
- Two-column layout (text + image)
- Decorative background circles

**When to edit:**
- Personal information
- Typing animation text
- Profile image path
- Social media URLs

---

### `About.jsx` - Personal Info Section
**What it contains:**
- Profile photo
- Personal details (birthday, phone, email, etc.)
- Biography/description
- Statistics counters (clients, projects, etc.)

**Key features:**
- Two-column layout
- PureCounter animation (number counting)
- Responsive grid for details

**When to edit:**
- Personal information
- Bio text
- Statistics numbers
- Profile image

---

### `Resume.jsx` - Experience & Skills
**What it contains:**
- Professional summary
- Education history
- Work experience timeline
- Skills with progress bars

**Key features:**
- Timeline design for experience
- Animated progress bars
- Two-column layout (education | experience)

**When to edit:**
- Work experience entries
- Education history
- Skills and percentages
- Timeline descriptions

---

### `Portfolio.jsx` - Projects Showcase
**What it contains:**
- Filter buttons (All, App, Product, etc.)
- Project grid (images + info)
- Lightbox for image viewing
- Links to project details

**Key features:**
- Isotope.js filtering (click buttons to filter)
- GLightbox for image gallery
- Masonry grid layout

**When to edit:**
- Project images
- Project descriptions
- Filter categories
- Project links

---

### `Services.jsx` - Services Offered
**What it contains:**
- Grid of service cards
- Icons for each service
- Service descriptions
- Links to service details

**Key features:**
- Responsive grid (3 columns → 2 → 1)
- Bootstrap Icons
- Hover effects

**When to edit:**
- Service titles
- Service descriptions
- Icons
- Number of services

---

### `Contact.jsx` - Contact Form & Info
**What it contains:**
- Contact information (address, phone, email)
- Google Maps embed
- Contact form
- Form validation

**Key features:**
- PHP form handling
- Bootstrap form styling
- Google Maps integration

**When to edit:**
- Contact details
- Map location
- Form fields
- Form submission handler

---

## 🎨 src/styles/ Folder

### `custom.css`
**Purpose:** YOUR custom CSS overrides

**Why separate file:**
- Template CSS shouldn't be edited
- Custom file ensures your changes persist
- Easier to track your modifications

**Common customizations:**
```css
/* Colors */
:root {
  --accent-color: #yourcolor;
}

/* Spacing */
.section {
  padding: 80px 0;
}

/* Fonts */
body {
  font-family: "YourFont", sans-serif;
}

/* Custom classes */
.my-custom-class {
  /* your styles */
}
```

---

## 📂 public/ Folder (Static Assets)

### public/assets/css/main.css
**Purpose:** Template's CSS styles

**⚠️ DON'T EDIT THIS FILE**
- Contains all template styles
- Updates will overwrite changes
- Use `custom.css` instead

**What it includes:**
- CSS variables (colors, fonts)
- Component styles
- Responsive breakpoints
- Animations

---

### public/assets/js/main.js
**Purpose:** Template's JavaScript functionality

**What it does:**
- Initializes Typed.js (typing animation)
- Initializes AOS (scroll animations)
- Handles mobile navigation
- Initializes Isotope (portfolio filter)
- Handles scroll spy
- And more...

**⚠️ Usually don't need to edit**

---

### public/assets/img/
**Purpose:** Store all images

**Recommended structure:**
```
img/
├── hero-img.png           # Hero section image
├── profile-img.jpg        # About section photo
├── portfolio/             # Portfolio images
│   ├── app-1.jpg
│   ├── product-1.jpg
│   └── ...
├── testimonials/          # Client photos
└── blog/                  # Blog post images
```

**Image guidelines:**
- Use descriptive file names
- Optimize before uploading (compress)
- Use WebP for better compression
- Recommended sizes:
  - Hero: 800x800px
  - Profile: 600x800px
  - Portfolio: 800x600px

---

### public/assets/vendor/
**Purpose:** Third-party libraries

**Included libraries:**
- **bootstrap/** - CSS framework
- **bootstrap-icons/** - Icon font
- **aos/** - Animate On Scroll
- **typed.js/** - Typing animation
- **glightbox/** - Image lightbox
- **isotope-layout/** - Portfolio filtering
- **swiper/** - Carousel/slider
- **purecounter/** - Number counting
- And more...

**⚠️ DON'T DELETE OR MODIFY**

---

## 🔄 How Everything Connects

### Loading Flow:

1. **Browser loads `index.html`**
   - Loads CSS files (Bootstrap, AOS, template CSS)
   - Creates `<div id="root"></div>`

2. **Browser runs `main.jsx`**
   - Imports React
   - Imports App component
   - Mounts App into root div

3. **App.jsx renders**
   - Initializes AOS
   - Renders Header component
   - Renders all section components

4. **Each component renders**
   - Hero.jsx creates hero section
   - About.jsx creates about section
   - And so on...

5. **Template JS runs**
   - Initializes Typed.js
   - Initializes Isotope
   - Activates scroll spy
   - Sets up mobile nav

### Data Flow:

```
index.html
    ↓
main.jsx
    ↓
App.jsx
    ↓
├── Header.jsx
└── main
    ├── Hero.jsx
    ├── About.jsx
    ├── Resume.jsx
    ├── Portfolio.jsx
    ├── Services.jsx
    └── Contact.jsx
```

---

## 🎯 Where to Make Common Changes

### Change Colors
📍 `src/styles/custom.css`

### Change Content
📍 `src/components/[SectionName].jsx`

### Change Images
📍 `public/assets/img/` (place files)
📍 `src/components/[SectionName].jsx` (update paths)

### Change Page Title
📍 `index.html` (line 6)

### Add New Section
1. Create `src/components/NewSection.jsx`
2. Import in `App.jsx`
3. Add to JSX return in `App.jsx`

### Change Fonts
1. Update font URL in `index.html`
2. Update CSS variables in `custom.css`

### Add Dependencies
```bash
npm install package-name
```
Updates `package.json` automatically

---

## 📏 File Size Guidelines

**Keep files under:**
- Components: 200 lines
- CSS files: 500 lines
- Images: 500KB each

**If exceeding:**
- Split components
- Split CSS files
- Optimize images

---

## 🗺️ Visual Structure Map

```
Portfolio Website
│
├── Fixed Sidebar (Header)
│   ├── Logo
│   ├── Navigation Menu
│   └── Social Links
│
└── Main Content Area
    │
    ├── Hero Section (full screen)
    │   ├── Name & Title
    │   ├── Profile Image
    │   └── Social Links
    │
    ├── About Section
    │   ├── Profile Photo
    │   ├── Personal Info
    │   └── Statistics
    │
    ├── Resume Section
    │   ├── Education Timeline
    │   ├── Experience Timeline
    │   └── Skills Bars
    │
    ├── Portfolio Section
    │   ├── Filter Buttons
    │   └── Project Grid
    │
    ├── Services Section
    │   └── Service Cards
    │
    └── Contact Section
        ├── Contact Info
        ├── Map
        └── Contact Form
```

---

## 💡 Pro Tips

1. **Component = Section:** One component = one website section
2. **Public = Static:** Files in public/ don't change
3. **Src = Dynamic:** Files in src/ are processed by Vite
4. **Always import CSS:** CSS won't apply if not imported
5. **Path matters:** `/assets/` from public, `./` from src
6. **Comments are your friend:** Read them!

---

This structure keeps everything organized and easy to find. Follow it and you'll never get lost!
