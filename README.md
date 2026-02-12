# Mini Single Page Application (SPA) Using Vanilla JavaScript

## 📌 Project Overview
This project demonstrates how to build a **Mini Single Page Application (SPA)** using **Vanilla JavaScript**, without any frontend framework.

The application dynamically updates page content without reloading the browser.  
It uses the **History API (pushState & popstate)** to manage navigation and browser history, providing a real SPA experience.

---

## 📂 Project Structure
mini-spa/
│
├── index.html
├── style.css
├── views.js
├── router.js
├── app.js
└── README.md

---

## 🎯 Objectives
- Create a basic HTML layout with navigation and a dynamic content container
- Build multiple views (Home, About, Contact) using JavaScript
- Prevent default page reload behavior
- Inject content dynamically using DOM manipulation
- Implement client-side routing using the History API
- Handle browser back and forward buttons
- Modularize routing and view logic
- Add loading indicators for better UX
- Maintain state consistency across navigation

---

## 🧱 Technologies Used
- **HTML**
- **CSS**
- **JavaScript (Vanilla JS)**
- **History API**

---

## ✨ Features Implemented
- Fully dynamic page content
- No page reload navigation
- Clean client-side routing system
- URL updates using `pushState()`
- Back/Forward browser support using `popstate`
- Modular JavaScript structure
- Simulated loading indicator
- Responsive modern UI design

---

## 🧠 Key Concepts Used

### 1️⃣ Single Page Application (SPA)
An SPA loads a single HTML file and dynamically updates content using JavaScript instead of loading new pages.

### 2️⃣ History API
- `history.pushState()` → Updates the URL without page reload
- `window.onpopstate` → Handles browser back/forward navigation

### 3️⃣ Client-Side Routing
Routing logic maps URLs to view functions dynamically.

### 4️⃣ Modular JavaScript
- `views.js` → Contains UI templates
- `router.js` → Handles route mapping
- `app.js` → Controls navigation and rendering

### 5️⃣ Dynamic DOM Injection
Content is injected into a container element instead of loading new HTML files.

---

## 🔄 Navigation Flow
1. User clicks a navigation link
2. Default reload behavior is prevented
3. `pushState()` updates the URL
4. Correct view function renders dynamically
5. Browser back/forward buttons maintain state

---

## 🎨 UI Enhancements
- Modern gradient background
- Glassmorphism header effect
- Smooth content fade-in animation
- Responsive navigation layout
- Clean and centered content container

---

## 🧪 Testing & Validation
- Tested navigation between views
- Verified URL updates without reload
- Checked back/forward button functionality
- Tested refresh behavior on active routes
- Tested responsiveness using browser device simulation

---

## 🧠 Learning Outcomes
Through this project, I learned:
- How Single Page Applications work
- How client-side routing functions
- How to use the History API
- How to modularize JavaScript code
- How to manage state in a frontend-only application
- How to build SPA behavior without frameworks

---

## 👤 Author
**Jyotirmoy Mahapatra**  
  Intern- Elevate Labs
  
