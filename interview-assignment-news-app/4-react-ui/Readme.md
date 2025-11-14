# 📖 News App – React UI

A modern and responsive News Application UI built using React, Vite, and Tailwind CSS. This project is part of an interview assignment demonstrating clean UI, modular components, API integration structure, and reusable utilities.

## 🚀 Features

- 📰 Clean and responsive news listing interface
- 🔍 Search bar for filtering news articles
- 🗂️ Category-based news browsing
- 🌙 Dark mode toggle for better user experience
- ⚡ Fast UI powered by Vite
- 🎨 Beautiful styling with Tailwind CSS
- ♻️ Reusable and modular React components
- 📦 Well-organized folder structure
- 🎯 Detailed news article view

## 🏗️ Tech Stack

| Component | Technology |
|-----------|------------|
| UI Framework | React (with Hooks & Components) |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Package Manager | npm |
| Icons | Heroicons |
| Utilities | date-fns |

## 📂 Folder Structure

```text
project-root/
├── public/
├── src/
│   ├── components/
│   │   ├── CategoryFilter.jsx       # Category selection component
│   │   ├── NewsCard.jsx             # Individual news item card
│   │   ├── NewsDetail.jsx           # Detailed news article view
│   │   ├── NewsList.jsx             # News list container
│   │   ├── SearchBar.jsx            # Search functionality
│   │   └── ThemeToggle.jsx          # Dark/Light mode toggle
│   ├── data/
│   │   └── dummyData.js             # Mock news data
│   ├── App.jsx                      # Main App component
│   ├── main.jsx                     # Entry point
│   ├── App.css                      # App styles
│   └── index.css                    # Global styles
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── Readme.md
```

## 📦 Installation

Install project dependencies using npm:

```bash
npm install
```

## ▶️ Run in Development

Start the development server with Vite:

```bash
npm run dev
```

This will start Vite's fast development server with hot module replacement (HMR).

## 🛠️ Build for Production

Build the project for production:

```bash
npm run build
```

## 🌐 Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## 🧩 Key Components

1. **NewsCard.jsx** - Renders individual news items with image, title, description, and link
2. **NewsList.jsx** - Container component that displays the list of news articles
3. **SearchBar.jsx** - Search functionality to filter news articles by keyword
4. **CategoryFilter.jsx** - Allows users to filter news by different categories
5. **NewsDetail.jsx** - Detailed view component for individual articles
6. **ThemeToggle.jsx** - Dark/Light mode toggle button for user preference

## 🎨 Styling

The project uses Tailwind CSS for styling with utility classes handling:

- Layout and spacing
- Grid system for responsive design
- Typography and font styling
- Shadows and visual effects
- Responsive behavior for mobile, tablet, and desktop

Tailwind configuration is managed in `tailwind.config.js` with PostCSS integration via `postcss.config.js`.

## 📊 Data Structure

The project includes mock news data in `src/data/dummyData.js` that can be easily replaced with real API calls (NewsAPI, custom backend, etc.).

### Dummy Data Format

```javascript
{
  id: unique_id,
  title: "Article Title",
  description: "Article description",
  content: "Full article content",
  image: "image_url",
  source: "Source Name",
  date: "2024-01-15",
  category: "general" | "sports" | "technology" | "business" | "health"
}
```

## 🧭 How to Extend

- Add pagination for news articles
- Integrate with real news API (NewsAPI, etc.)
- Add user preferences and saved articles
- Implement filtering by date range
- Add sharing functionality for articles
- Create user profiles and bookmarks
- Deploy to production platforms (Vercel/Netlify)

## 🚀 Deployment

### Deploy on Vercel

```bash
vercel deploy
```

### Deploy on Netlify

```bash
npm run build
```

Then drag-and-drop the `/dist` folder to Netlify dashboard.

## 📜 License

This project is for interview assignment and demo purposes. Feel free to modify and reuse as needed.
