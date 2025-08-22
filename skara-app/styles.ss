/* 🏛️ Skara.js Website Styles - Ancient meets Modern */

@import url('https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;1,400&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

:root {
  /* Colors */
  --stone-50: hsl(48, 20%, 98%);
  --stone-100: hsl(48, 15%, 95%);
  --stone-200: hsl(48, 10%, 88%);
  --stone-300: hsl(38, 15%, 75%);
  --stone-400: hsl(38, 20%, 65%);
  --stone-500: hsl(38, 20%, 55%);
  --stone-600: hsl(38, 25%, 45%);
  --stone-700: hsl(38, 30%, 35%);
  --stone-800: hsl(38, 35%, 25%);
  --stone-900: hsl(38, 40%, 15%);
  --stone-950: hsl(20, 14.3%, 4.1%);
  
  /* Ancient colors */
  --ancient-teal: hsl(178, 100%, 29%);
  --ancient-amber: hsl(43, 96%, 56%);
  
  /* Fonts */
  --font-sans: 'Inter', sans-serif;
  --font-serif: 'Crimson Text', serif;
  --font-mono: 'JetBrains Mono', monospace;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-sans);
  background-color: var(--stone-50);
  color: var(--stone-800);
  line-height: 1.6;
  font-size: 16px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* App Layout */
.app {
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* Navigation Styles */
nav {
  backdrop-filter: blur(16px);
  border-bottom: 1px solid transparent;
  transition: all 0.3s ease;
}

.nav-scrolled {
  background-color: rgba(255, 255, 255, 0.9);
  border-bottom-color: var(--stone-200);
}

.nav-transparent {
  background-color: transparent;
}

.logo-icon {
  width: 2rem;
  height: 2rem;
  background: linear-gradient(135deg, var(--stone-600), var(--stone-700));
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-text {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--stone-900);
}

.nav-link {
  color: var(--stone-600);
  background: none;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  transition: all 0.2s ease;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
}

.nav-link:hover {
  color: var(--stone-900);
  background-color: var(--stone-100);
}

.github-button {
  background-color: var(--stone-900);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.2s ease;
}

.github-button:hover {
  background-color: var(--stone-800);
  transform: translateY(-1px);
}

/* Hero Section */
.hero-section {
  position: relative;
  min-height: 100vh;
  padding-top: 4rem;
  background: linear-gradient(135deg, var(--stone-100) 0%, var(--stone-200) 50%, var(--stone-300) 100%);
  overflow: hidden;
}

.hero-background {
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: 
    radial-gradient(circle at 25% 25%, hsla(38, 25%, 45%, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 75% 75%, hsla(38, 20%, 55%, 0.08) 0%, transparent 50%);
}

.hero-container {
  position: relative;
  max-width: 1200px;
  margin: 0 auto;
  padding: 5rem 1rem 8rem;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
}

@media (max-width: 768px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

.version-badge {
  display: inline-flex;
  align-items: center;
  background-color: var(--stone-700);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
}

.hero-title {
  font-family: var(--font-serif);
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 600;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  color: var(--stone-900);
}

.text-ancient-teal {
  color: var(--ancient-teal);
}

.hero-description {
  font-size: 1.25rem;
  color: var(--stone-700);
  line-height: 1.6;
  margin-bottom: 2rem;
  max-width: 32rem;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

/* Button Styles */
.btn-primary {
  background-color: var(--ancient-teal);
  color: white;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
  display: inline-block;
}

.btn-primary:hover {
  background-color: hsl(178, 100%, 25%);
  transform: scale(1.05);
}

.btn-secondary {
  background-color: var(--stone-900);
  color: white;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-secondary:hover {
  background-color: var(--stone-800);
  transform: scale(1.05);
}

.btn-outline {
  background-color: transparent;
  color: var(--stone-700);
  padding: 0.75rem 1.5rem;
  border: 1px solid var(--stone-300);
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
  display: inline-block;
}

.btn-outline:hover {
  background-color: var(--stone-100);
  border-color: var(--stone-400);
}

/* Code Demo */
.hero-code-section {
  position: relative;
}

.code-demo-container {
  background: white;
  padding: 1.5rem;
  border-radius: 0.75rem;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  max-width: 24rem;
  margin-left: auto;
  margin-top: 2rem;
}

.code-demo-header {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.code-demo {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--stone-700);
  background: none;
  border: none;
  white-space: pre-wrap;
  overflow-x: auto;
}

/* Section Styles */
section {
  padding: 4rem 0;
}

.section-title {
  font-family: var(--font-serif);
  font-size: 2.5rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 3rem;
  color: var(--stone-900);
}

/* Philosophy Section */
.philosophy-section {
  background-color: white;
}

.philosophy-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1000px;
  margin: 0 auto;
}

.philosophy-card {
  background: linear-gradient(135deg, hsla(48, 20%, 95%, 0.8) 0%, hsla(48, 15%, 88%, 0.9) 100%);
  backdrop-filter: blur(10px);
  border: 1px solid hsla(38, 25%, 45%, 0.1);
  padding: 2rem;
  border-radius: 1rem;
  transition: all 0.3s ease;
}

.philosophy-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px -12px rgba(0, 0, 0, 0.15);
}

.card-title {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: var(--stone-900);
}

.card-description {
  color: var(--stone-700);
  line-height: 1.6;
}

/* Features Section */
.features-section {
  background-color: var(--stone-100);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  max-width: 1000px;
  margin: 0 auto;
}

.feature-card {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  text-align: center;
  transition: all 0.3s ease;
  border: 1px solid var(--stone-200);
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px -12px rgba(0, 0, 0, 0.15);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: var(--stone-900);
}

.feature-description {
  color: var(--stone-700);
  line-height: 1.6;
}

/* Examples Section */
.examples-section {
  background-color: white;
}

.examples-grid {
  max-width: 800px;
  margin: 0 auto;
}

.example-card {
  background: linear-gradient(135deg, var(--stone-950) 0%, var(--stone-900) 100%);
  border: 1px solid hsla(38, 25%, 45%, 0.2);
  padding: 2rem;
  border-radius: 1rem;
  margin-bottom: 2rem;
}

.example-title {
  color: var(--ancient-amber);
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.code-block {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--stone-200);
  background: none;
  border: none;
  white-space: pre-wrap;
  overflow-x: auto;
}

/* API Section */
.api-section {
  background-color: var(--stone-100);
}

.api-grid {
  max-width: 800px;
  margin: 0 auto;
}

.api-card {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  border: 1px solid var(--stone-200);
}

.api-title {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: var(--stone-900);
}

.api-list {
  list-style: none;
  padding: 0;
}

.api-list li {
  padding: 0.5rem 0;
  color: var(--stone-700);
  border-bottom: 1px solid var(--stone-200);
}

.api-list li:last-child {
  border-bottom: none;
}

/* File Extensions Section */
.file-extensions-section {
  background-color: white;
}

.extensions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.extension-card {
  background: var(--stone-100);
  padding: 2rem;
  border-radius: 1rem;
  border: 1px solid var(--stone-200);
}

.extension-title {
  font-family: var(--font-mono);
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: var(--ancient-teal);
}

.extension-description {
  color: var(--stone-700);
  line-height: 1.6;
}

/* Getting Started Section */
.getting-started-section {
  background-color: var(--stone-100);
}

.getting-started-content {
  max-width: 600px;
  margin: 0 auto;
}

.steps-list {
  background: white;
  padding: 2rem;
  border-radius: 1rem;
  border: 1px solid var(--stone-200);
  font-family: var(--font-mono);
}

.steps-list li {
  padding: 1rem 0;
  color: var(--stone-700);
  border-bottom: 1px solid var(--stone-200);
  font-size: 1.1rem;
}

.steps-list li:last-child {
  border-bottom: none;
}

/* Footer */
.footer {
  background-color: var(--stone-900);
  color: white;
  padding: 2rem 0;
  text-align: center;
}

.footer-text {
  font-size: 0.875rem;
  opacity: 0.8;
}

/* Utility Classes */
.ml-2 { margin-left: 0.5rem; }
.w-3 { width: 0.75rem; }
.h-3 { height: 0.75rem; }
.bg-red-500 { background-color: #ef4444; }
.bg-yellow-500 { background-color: #eab308; }
.bg-green-500 { background-color: #22c55e; }
.rounded-full { border-radius: 9999px; }

/* Page Styles for other routes */
.page {
  min-height: 100vh;
  padding: 6rem 2rem 2rem;
  text-align: center;
}

.page h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: var(--stone-900);
}

.page p {
  font-size: 1.25rem;
  color: var(--stone-700);
}