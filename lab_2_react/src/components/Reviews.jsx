import { useState, useEffect } from 'react';

function Reviews() {
  const [comments, setComments] = useState([]);
  
  // ВАЖЛИВО: Замінити 1 на свій номер варіанта
  const variantNumber = 1; 

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${variantNumber}/comments`)
      .then(response => response.json())
      .then(data => setComments(data))
      .catch(error => console.error("Помилка:", error));
  }, []);

  return (
    <section className="bg-white p-6 rounded-xl shadow-md mb-6 border border-gray-100 hover:shadow-lg transition-shadow">
      <h2 className="text-2xl font-bold text-slate-800 border-b-2 border-blue-500 pb-2 mb-4">Відгуки роботодавців</h2>
      <div className="space-y-4">
        {comments.map(comment => (
          <div key={comment.id} className="bg-gray-50 p-4 border-l-4 border-blue-500 rounded">
            <p className="font-bold text-slate-700">{comment.name}</p>
            <p className="text-sm text-gray-500 mb-2">{comment.email}</p>
            <p className="text-gray-600">{comment.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;