// src/components/NewsList.jsx
import { useState } from 'react';
import NewsCard from './NewsCard';

const NewsList = ({ news, darkMode }) => {
  const [bookmarked, setBookmarked] = useState({});

  const handleBookmark = (id) => {
    setBookmarked(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {news.map((item) => (
        <NewsCard 
          key={item.id} 
          item={item} 
          isBookmarked={!!bookmarked[item.id]}
          onBookmark={handleBookmark}
          darkMode={darkMode}
        />
      ))}
    </div>
  );
};

export default NewsList;