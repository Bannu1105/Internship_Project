// src/components/NewsCard.jsx
import { format } from 'date-fns';
import { BookmarkIcon as BookmarkIconOutline } from '@heroicons/react/24/outline';
import { BookmarkIcon as BookmarkIconSolid } from '@heroicons/react/24/solid';

const NewsCard = ({ item, isBookmarked, onBookmark, darkMode, onOpen }) => {
  const handleBookmarkClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onBookmark(item.id);
  };

  const handleCardClick = () => {
    if (onOpen) onOpen();
  };

  return (
    <div 
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      className={`rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl ${
        darkMode 
          ? 'bg-gray-800 hover:bg-gray-750 border border-gray-700' 
          : 'bg-white hover:bg-gray-50 border border-gray-100'
      }`}
    >
      <div className="relative">
        <img 
          src={item.urlToImage} 
          alt={item.title}
          className="w-full h-48 object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x200?text=News+Image';
          }}
        />
        <button
          onClick={handleBookmarkClick}
          className={`absolute top-2 right-2 p-2 rounded-full ${
            darkMode ? 'bg-gray-800/80 hover:bg-gray-700/90' : 'bg-white/80 hover:bg-white'
          }`}
          aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark article'}
        >
          {isBookmarked ? (
            <BookmarkIconSolid className="h-6 w-6 text-yellow-400" />
          ) : (
            <BookmarkIconOutline className="h-6 w-6 text-gray-600" />
          )}
        </button>
      </div>
      <div className="p-6">
        <div className="flex justify-between items-center mb-2">
          <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
            darkMode 
              ? 'bg-blue-900/50 text-blue-300' 
              : 'bg-blue-100 text-blue-800'
          }`}>
            {item.category}
          </span>
          <span className={`text-xs ${
            darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            {item.readTime} min read
          </span>
        </div>
        <h3 className="text-xl font-bold mb-2 line-clamp-2">{item.title}</h3>
        <p className={`text-sm mb-4 line-clamp-3 ${
          darkMode ? 'text-gray-300' : 'text-gray-600'
        }`}>
          {item.summary}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center text-xs font-semibold mr-2">
              {item.author.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-medium">{item.author}</p>
              <p className={`text-xs ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                {format(new Date(item.publishedAt), 'MMM d, yyyy')}
              </p>
            </div>
          </div>
          <a 
            href={item.url} 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={`text-sm font-medium ${
              darkMode 
                ? 'text-blue-400 hover:text-blue-300' 
                : 'text-blue-600 hover:text-blue-500'
            }`}
          >
            Read more →
          </a>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;