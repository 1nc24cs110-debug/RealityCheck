# RealityCheck
# Modern Animated Sign In & Sign Up Page

A sleek, responsive, and animated user authentication interface inspired by the Pinterest design showcase (original concept by BOSS0exe).

![Preview Screenshot](result.png)

## ✨ Features

- **Double Slider Transition**: Smooth `0.6s` sliding overlay animation transitioning seamlessly between "Sign In" and "Create Account" modes.
- **Accurate Color Palette & Typography**:
  - Deep dark charcoal background (`#1b1b1b`).
  - Crisp white container card (`#ffffff`) with 30px rounded corners and soft floating shadows.
  - Vibrant accent red (`rgb(255, 13, 13)` / `#ff0d0d`).
  - Clean typography powered by Google Fonts `Montserrat` (300 to 800 weights).
- **Social Login Buttons**: Clean, squircle-bordered icons for Google, Facebook, GitHub, and LinkedIn (powered by Boxicons).
- **Password Visibility Toggle**: Interactive eye icon inside password fields to toggle visibility (`bx-hide` / `bx-show`).
- **Interactive Feedback**: Built-in toast notifications for login, registration, and password reset actions.
- **Deep Linking / URL Hash Support**: Supports `#signup` and `#signin` URLs to automatically open the intended view on page load.
- **Mobile Responsive**: Adapts gracefully to mobile screens (< 768px) with quick-switch toggles.

---

## 🚀 How to Run

### Method 1: Direct in Browser (No installation needed)
Simply double-click [`index.html`](index.html) or right-click and choose **Open with > Chrome / Edge / Firefox**.

### Method 2: Using Node.js / npx
Open a terminal in this directory and run:
```bash
npx serve . -l 3000
```
Then visit: [http://localhost:3000](http://localhost:3000)

### Method 3: Using Python
If you have Python installed:
```bash
python -m http.server 3000
```
Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 File Structure

```text
loging_page/
├── index.html       # Semantic HTML5 layout with both forms and slider
├── style.css        # Full CSS styling, keyframes, transitions, and responsive queries
├── script.js        # Event listeners, active state toggles, password peek, and toast feedback
├── package.json     # Node script configuration
├── result.png       # Reference preview screenshot
└── README.md        # Documentation and guide
```

---

## 🎨 Customization Guide

- **Change Accent Red Color**: Search for `rgb(255, 13, 13)` or `#ff1a1a` in [`style.css`](style.css) and replace it with your preferred primary color (e.g. `#6366f1` for indigo or `#2563eb` for blue).
- **Change Brand / Welcome Name**: In [`index.html`](index.html), search for `<h1>Welcome To <br> Hyper-S</h1>` and change it to your brand name.
- **Connect Real Backend**: In [`script.js`](script.js), replace the `signInForm` and `signUpForm` `submit` event handlers with your API endpoints (e.g., `fetch('/api/login', { method: 'POST', ... })`).

