import { useState, useEffect } from 'react';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Відкрити через 1 хвилину
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 60000);

    return () => clearTimeout(timer); // Очищення таймера
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-2xl w-11/12 max-w-md">
        <h2 className="text-2xl font-bold mb-4">Зворотний зв'язок</h2>
        
        {/* ВАЖЛИВО: Встав сюди свій Endpoint з Formspree */}
        <form action="https://formspree.io/f/ВАШ_ЕНДПОЙНТ" method="POST" className="flex flex-col gap-3">
          <input type="text" name="name" placeholder="Ваше ім'я" required className="border p-2 rounded" />
          <input type="email" name="email" placeholder="Ваш Email" required className="border p-2 rounded" />
          <input type="tel" name="phone" placeholder="Номер телефону" className="border p-2 rounded" />
          <textarea name="message" placeholder="Повідомлення" required className="border p-2 rounded h-24"></textarea>
          
          <div className="flex gap-2 mt-2">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">Надіслати</button>
            <button type="button" onClick={() => setIsOpen(false)} className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400 transition-colors">Закрити</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;