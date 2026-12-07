import { useState, useEffect } from 'react';

function Footer() {
  const [sysInfo, setSysInfo] = useState({ platform: '', userAgent: '' });

  useEffect(() => {
    const info = {
      platform: navigator.platform,
      userAgent: navigator.userAgent
    };
    
    // Зберігаємо в localStorage
    localStorage.setItem('sysInfo', JSON.stringify(info));
    
    // Зчитуємо з localStorage
    const saved = JSON.parse(localStorage.getItem('sysInfo'));
    if (saved) setSysInfo(saved);
  }, []);

  return (
    <footer className="text-center text-gray-500 py-6 text-sm flex flex-col items-center gap-2">
      <p>
        © 2026 Роман Іванчук ·{" "}
        <a href="https://github.com/karaya-7" target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">
          GitHub
        </a>
      </p>
      <p className="text-xs text-gray-400">
        ОС: {sysInfo.platform} | Браузер: {sysInfo.userAgent?.substring(0, 50)}...
      </p>
    </footer>
  );
}

export default Footer;