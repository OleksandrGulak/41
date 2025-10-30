import { useEffect, useState } from 'react';
import axios from 'axios';

const fetchMessage = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      axios
        .get('https://jsonplaceholder.typicode.com/posts/1')
        .then((res) => resolve(res.data.title))
        .catch(() => reject('❌ Не вдалося отримати повідомлення'));
    }, 3000);
  });
};

const MessageComponent = () => {
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMessage()
      .then(setMessage)
      .catch(setError);
  }, []);

  if (error) return <p>{error}</p>;
  if (!message) return <p>⏳ Завантаження повідомлення (3 сек)...</p>;

  return (
    <div style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
      <strong>Повідомлення:</strong> {message}
    </div>
  );
};

export default MessageComponent;