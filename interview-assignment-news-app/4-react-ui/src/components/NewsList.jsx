// src/components/NewsList.jsx
import { useState, useEffect } from 'react';
import NewsCard from './NewsCard';

const NewsList = ({ news, darkMode, onOpenArticle }) => {
  const [bookmarked, setBookmarked] = useState(() => {
    try {
      const raw = localStorage.getItem('bookmarks');
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('bookmarks', JSON.stringify(bookmarked));
    } catch (e) {
      // ignore localStorage errors
    }
  }, [bookmarked]);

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
          onOpen={() => onOpenArticle && onOpenArticle(item)}
          darkMode={darkMode}
        />
      ))}
    </div>
  );
};

export default NewsList;