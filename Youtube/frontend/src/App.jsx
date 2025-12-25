import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import DarkModeToggle from "./components/DarkModeToggle";
import Home from "./pages/Home";
import Shorts from "./pages/shorts";
import Subscriptions from "./pages/Subscriptions";
import Downloads from "./pages/Downloads";
import SearchResults from "./pages/Searchresults";
import AuthPage from "./pages/AuthPage";


function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch (e) {
      return false;
    }
  });

  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // AppContent is nested so we can use hooks like useNavigate inside Router
  function AppContent() {
    const navigate = useNavigate();

    const handleSearch = (q) => {
      if (!q || !q.trim()) return;
      const encoded = encodeURIComponent(q.trim());
      navigate(`/search/${encoded}`);
    };

    return (
      <div
        className={
          darkMode
            ? "dark bg-gray-900 text-white min-h-screen"
            : "bg-white text-black min-h-screen"
        }
      >
        {/* Header Section */}
        <Header
          onSearch={handleSearch}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        {/* Main Layout */}
        <div className="flex">
          {/* Sidebar */}
          <Sidebar />

          {/* Page Content */}
          <div className="flex-1 p-4">
            <Routes>
              <Route path="/" element={<Home selectedCategory={selectedCategory} />} />
              <Route path="/shorts" element={<Shorts />} />
              <Route path="/subscriptions" element={<Subscriptions />} />
              <Route path="/downloads" element={<Downloads />} />
              <Route path="/search/:query" element={<SearchResults />} />
              <Route path="/login" element={<AuthPage />} />
            </Routes>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
