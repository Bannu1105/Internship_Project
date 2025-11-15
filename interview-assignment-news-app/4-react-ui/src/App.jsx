// src/App.jsx
import { useState, useEffect } from 'react';
import { dummyNewsData } from './data/dummyData';
import NewsList from './components/NewsList';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

function App() {
  const [news, setNews] = useState([]);
  const [filteredNews, setFilteredNews] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [darkMode, setDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setNews(dummyNewsData);
      setFilteredNews(dummyNewsData);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let results = [...news];
    
    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      results = results.filter(
        item => 
          item.title.toLowerCase().includes(term) || 
          item.summary.toLowerCase().includes(term) ||
          item.content.toLowerCase().includes(term)
      );
    }
    
    // Apply category filter
    if (category !== 'all') {
      results = results.filter(item => item.category === category);
    }
    
    setFilteredNews(results);
  }, [searchTerm, category, news]);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleCategoryChange = (selectedCategory) => {
    setCategory(selectedCategory);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark', !darkMode);
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="container mx-auto px-4 py-8">
        <header className="flex flex-col md:flex-row justify-between items-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            NewsFlow
          </h1>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <SearchBar onSearch={handleSearch} darkMode={darkMode} />
            <ThemeToggle darkMode={darkMode} onToggle={toggleDarkMode} />
          </div>
        </header>

        <CategoryFilter 
          categories={['all', 'technology', 'business', 'science', 'sports', 'health']}
          selectedCategory={category}
          onSelectCategory={handleCategoryChange}
          darkMode={darkMode}
        />

          {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <NewsList 
            news={filteredNews} 
            darkMode={darkMode} 
              onOpenArticle={(item) => setSelectedArticle(item)}
          />
        )}

        {!isLoading && filteredNews.length === 0 && (
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold">No articles found</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}

        {selectedArticle && (
          <NewsDetail article={selectedArticle} onBack={() => setSelectedArticle(null)} />
        )}
      </div>
    </div>
  );
}

export default App;