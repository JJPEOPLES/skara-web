/* 🏛️ Skara.js Styles - Ancient meets Modern */

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  color: white;
  min-height: 100vh;
  background: linear-gradient(
    to bottom right,
    #0c4a6e,
    #701a75,
    #0369a1
  );
  background-attachment: fixed;
}

.glass-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  padding: 24px;
  transition: all 0.3s ease;
}

.neon-button {
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s ease;
  cursor: pointer;
  background: linear-gradient(to right, #38bdf8, #e879f9);
  border: 1px solid rgba(56, 189, 248, 0.3);
  color: white;
  text-decoration: none;
  display: inline-block;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.neon-button:hover {
  background: linear-gradient(to right, #7dd3fc, #f0abfc);
  transform: scale(1.05);
}

.neon-button.red {
  background: linear-gradient(to right, #ef4444, #ec4899);
}

.ancient-text {
  background: linear-gradient(to right, #fbbf24, #f59e0b, #fbbf24);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: bold;
}

.hero-title {
  font-size: clamp(3rem, 8vw, 6rem);
  font-weight: 900;
  text-align: center;
  margin-bottom: 32px;
  background: linear-gradient(to right, #38bdf8, #e879f9, #f0abfc);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.demo-section {
  max-width: 400px;
  margin: 0 auto;
  text-align: center;
}

.counter-display {
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 16px;
  color: #38bdf8;
  text-shadow: 0 0 20px currentColor;
}

.message-display {
  font-size: 1.2rem;
  margin-bottom: 20px;
  color: #fbbf24;
  font-weight: 500;
}

.button-group {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
  max-width: 1200px;
  margin: 0 auto;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.text-center { text-align: center; }
.text-xl { font-size: 1.25rem; }
.text-2xl { font-size: 1.5rem; }
.font-bold { font-weight: bold; }
.leading-relaxed { line-height: 1.625; }
.min-h-screen { min-height: 100vh; }
.p-8 { padding: 32px; }
.mb-16 { margin-bottom: 64px; }
.mb-8 { margin-bottom: 32px; }
.mb-4 { margin-bottom: 16px; }
.mt-16 { margin-top: 64px; }
.max-w-3xl { max-width: 768px; }
.mx-auto { margin-left: auto; margin-right: auto; }
.flex { display: flex; }
.gap-4 { gap: 16px; }