import { useState, useEffect } from 'react';
import Header from "./components/Header";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Reviews from "./components/Reviews";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    // Перевірка часу при завантаженні
    const hour = new Date().getHours();
    if (hour < 7 || hour >= 21) {
      setTheme('dark');
    }
  }, []);

  return (
    // Застосовуємо клас 'dark' до головного контейнера, якщо тема темна
    <div className={`min-h-screen font-sans transition-colors duration-300 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-slate-100 text-black'}`}>
      
      {/* Кнопка перемикання теми */}
      <button 
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        className="fixed top-4 right-4 bg-blue-600 text-white p-3 rounded-full shadow-lg z-50 hover:bg-blue-700"
        title="Змінити тему"
      >
        {theme === 'light' ? '🌙' : '☀️'}
      </button>

      <Header />
      
      <main className="max-w-4xl mx-auto px-4 py-6">
        <About />
        <Skills />
        <Experience />
        <Reviews />
      </main>
      
      <Footer />
      
      {/* Модальне вікно */}
      <ContactForm />
    </div>
  );
}

export default App;