# 🔧 Troubleshooting Guide

## Common Errors and How to Fix Them

### Error 1: "Cannot find module 'react'"

**Error Message:**
```
Error: Cannot find module 'react'
```

**Cause:** Dependencies not installed

**Solution:**
```bash
npm install
```

---

### Error 2: "Port 3000 is already in use"

**Error Message:**
```
Port 3000 is already in use
```

**Solution:**
```bash
# Option 1: Kill the process using port 3000
# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# On Mac/Linux:
lsof -ti:3000 | xargs kill -9

# Option 2: Use a different port
npm run dev -- --port 3001
```

---

### Error 3: Images Not Loading

**Symptoms:** Broken image icons

**Checklist:**
- [ ] Image file exists in `public/assets/img/`
- [ ] File name matches exactly (case-sensitive)
- [ ] File extension is correct (.jpg, .png, etc.)
- [ ] Path starts with `/assets/img/` (not `./assets/`)

**Example Fix:**
```jsx
// ❌ Wrong
<img src="assets/img/profile.jpg" />
<img src="./assets/img/profile.jpg" />

// ✅ Correct
<img src="/assets/img/profile.jpg" />
```

---

### Error 4: "Failed to parse source map"

**Error Message:**
```
Failed to parse source map from...
```

**Cause:** Source map warnings from vendor libraries

**Solution:** This is just a warning and can be ignored. To hide it:

Add to `vite.config.js`:
```js
export default defineConfig({
  plugins: [react()],
  build: {
    sourcemap: false
  }
})
```

---

### Error 5: White Screen / Blank Page

**Symptoms:** Page loads but shows nothing

**Debugging Steps:**

1. **Check Browser Console (F12)**
   - Look for red error messages
   - Fix errors one by one from top to bottom

2. **Check if React is Mounting**
   ```jsx
   // Add to App.jsx
   console.log('App component loaded')
   ```

3. **Verify Root Element**
   - Check `index.html` has `<div id="root"></div>`
   - Check `main.jsx` targets correct ID

---

### Error 6: Typing Animation Not Working

**Symptoms:** Typed.js animation doesn't show

**Solution:**

Ensure Typed.js is loaded and initialized:

```html
<!-- In index.html, before closing </body> -->
<script src="/assets/vendor/typed.js/typed.umd.js"></script>
<script src="/assets/js/main.js"></script>
```

The main.js file should initialize Typed.js automatically.

---

### Error 7: Scroll Animations (AOS) Not Working

**Symptoms:** Elements don't animate on scroll

**Solutions:**

1. **Check AOS is loaded:**
```html
<!-- In index.html -->
<link href="/assets/vendor/aos/aos.css" rel="stylesheet">
<script src="/assets/vendor/aos/aos.js"></script>
```

2. **Verify initialization:**
```jsx
// In App.jsx
useEffect(() => {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    })
  }
}, [])
```

3. **Hard refresh browser:** Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

---

### Error 8: Portfolio Filter Buttons Don't Work

**Symptoms:** Clicking filter buttons doesn't filter items

**Solution:**

1. **Ensure Isotope is loaded:**
```html
<!-- In index.html -->
<script src="/assets/vendor/imagesloaded/imagesloaded.pkgd.min.js"></script>
<script src="/assets/vendor/isotope-layout/isotope.pkgd.min.js"></script>
<script src="/assets/js/main.js"></script>
```

2. **Check filter classes match:**
```jsx
// Button data-filter should match item class
<li data-filter=".filter-app">App</li>  // Button
<div className="filter-app">...</div>   // Item
```

---

### Error 9: Contact Form Not Submitting

**Symptoms:** Form submits but nothing happens

**Temporary Solution (Development):**

The contact form requires PHP backend. For testing:

1. **Use FormSubmit (Easy):**
   ```html
   <form action="https://formsubmit.co/your@email.com" method="POST">
   ```

2. **Use EmailJS:**
   - Sign up at emailjs.com
   - Follow their React integration guide

3. **Disable form temporarily:**
   ```jsx
   // In Contact.jsx
   <form onSubmit={(e) => {
     e.preventDefault()
     alert('Form submitted! (Add email service here)')
   }}>
   ```

---

### Error 10: Build Errors

**Error Message:**
```
npm run build fails
```

**Solutions:**

1. **Clear node_modules and reinstall:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

2. **Check for syntax errors:**
   - Missing closing tags
   - Unclosed brackets
   - Typos in imports

3. **Run development mode first:**
```bash
npm run dev
# Fix any errors shown
# Then try build again
```

---

### Error 11: Slow Performance

**Symptoms:** Page loads slowly or lags

**Solutions:**

1. **Optimize Images:**
   - Use WebP format
   - Compress with TinyPNG
   - Resize to appropriate dimensions

2. **Lazy Load Images:**
```jsx
<img src="/path/to/image.jpg" loading="lazy" alt="..." />
```

3. **Check Bundle Size:**
```bash
npm run build
# Check dist folder size
```

---

### Error 12: Styles Not Applying

**Symptoms:** CSS changes don't show

**Solutions:**

1. **Hard Refresh Browser:**
   - Windows: Ctrl + Shift + R
   - Mac: Cmd + Shift + R

2. **Clear Browser Cache:**
   - Chrome: Settings > Privacy > Clear browsing data
   - Firefox: Preferences > Privacy > Clear Data

3. **Check CSS File is Imported:**
```jsx
// In main.jsx
import './styles/custom.css'  // Must be imported
```

4. **Check CSS Specificity:**
```css
/* More specific selector wins */
.section .title { } /* Overrides */
.title { } /* This one */
```

---

## Browser Compatibility Issues

### Issue: Site looks broken in Internet Explorer

**Solution:** IE is not supported. Tell users to use modern browsers:
- Chrome
- Firefox
- Safari
- Edge

---

### Issue: Animations don't work on mobile

**Solution:**

Some animations are disabled on mobile for performance. This is intentional.

To enable:
```css
/* In custom.css */
@media (max-width: 768px) {
  [data-aos] {
    transform: none !important;
    opacity: 1 !important;
  }
}
```

---

## Development Tips

### Tip 1: Use React Developer Tools

Install browser extension:
- Chrome: [React DevTools](https://chrome.google.com/webstore/detail/react-developer-tools)
- Firefox: [React DevTools](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/)

### Tip 2: Console Logging

Add logs to debug:
```jsx
export default function Component() {
  console.log('Component rendered')
  
  return (
    <div>Content</div>
  )
}
```

### Tip 3: Hot Reload Issues

If changes don't appear:
```bash
# Stop server: Ctrl+C
# Clear cache and restart:
rm -rf node_modules/.vite
npm run dev
```

---

## Still Having Issues?

### Debugging Checklist:

- [ ] Run `npm install` to ensure all packages are installed
- [ ] Check browser console (F12) for error messages
- [ ] Try in incognito/private window
- [ ] Clear browser cache
- [ ] Restart development server
- [ ] Check all file paths are correct
- [ ] Verify all imports are correct
- [ ] Read error messages carefully
- [ ] Search error message on Google/Stack Overflow

### Getting Help:

1. **Copy the exact error message**
2. **Note what you were doing when error occurred**
3. **Check browser console for errors**
4. **Search error message online**
5. **Ask on Stack Overflow with:**
   - Error message
   - Code snippet
   - What you've tried

---

## Emergency Reset

If everything is broken and you want to start fresh:

```bash
# Backup your changes first!
# Then:
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

**Remember:** Most issues are simple typos or missing imports. Read error messages carefully!
