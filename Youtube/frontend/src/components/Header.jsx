import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaYoutube, FaBell, FaSearch, FaPlus, FaMicrophone } from "react-icons/fa";
import DarkModeToggle from "./DarkModeToggle";

const Header = ({ onSearch, darkMode, setDarkMode, selectedCategory, setSelectedCategory }) => {
  const [query, setQuery] = useState("");
  const [user, setUser] = useState(null);
  const [listening, setListening] = useState(false);
  const recognitionRef = React.useRef(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState(() => {
    try {
      const raw = localStorage.getItem('notifications');
      return raw ? JSON.parse(raw) : [
        { id: 1, text: 'Welcome to the YouTube clone!', read: false },
        { id: 2, text: 'New features: voice search and notifications', read: false }
      ];
    } catch (e) {
      return [
        { id: 1, text: 'Welcome to the YouTube clone!', read: false },
        { id: 2, text: 'New features: voice search and notifications', read: false }
      ];
    }
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem("user");
      if (raw) setUser(JSON.parse(raw));
    } catch (e) {
      setUser(null);
    }
  }, []);

  const categories = [
    "all",
    "gaming",
    "thrillers",
    "podcasts",
    "dramedy",
    "music",
    "comedy",
    "education",
    "news",
    "sports",
    "Entertainment",
    "Devotional"

  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() !== "" && onSearch) onSearch(query);
  };

  const toggleListening = () => {
    if (listening) {
      try { recognitionRef.current && recognitionRef.current.stop(); } catch (e) {}
      setListening(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition not supported in this browser. Use Chrome or Edge on desktop for best support.');
      return;
    }

    const rec = new SpeechRecognition();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onerror = (e) => { console.error('Speech recognition error', e); setListening(false); };
    rec.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      if (onSearch) onSearch(transcript);
    };

    recognitionRef.current = rec;
    try { rec.start(); } catch (e) { console.warn('Could not start speech recognition', e); }
  };

  const toggleNotifications = () => {
    setShowNotifications((s) => !s);
  };

  const markRead = (id) => {
    const updated = notifications.map(n => n.id === id ? { ...n, read: true } : n);
    setNotifications(updated);
    try { localStorage.setItem('notifications', JSON.stringify(updated)); } catch (e) {}
  };

  const clearNotifications = () => {
    const updated = [];
    setNotifications(updated);
    try { localStorage.setItem('notifications', JSON.stringify(updated)); } catch (e) {}
  };

  return (
    <>
      <header className="flex items-center justify-between p-3 bg-white dark:bg-gray-900 shadow sticky top-0 z-50">

        <div className="flex items-center gap-2">
          <FaYoutube className="text-red-600 text-3xl" />
          <span className="text-xl font-bold text-black dark:text-white">YouTube</span>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex border border-gray-300 rounded-full overflow-hidden"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="pl-4 pr-2 py-1 outline-none w-64 dark:bg-gray-800 dark:text-white"
          />
          <button
            type="submit"
            className="flex items-center justify-center px-4 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
          >
            <FaSearch className="text-gray-600 dark:text-gray-300" />
          </button>

          <button
            type="button"
            onClick={toggleListening}
            className={`p-2 ml-2 rounded-full transition ${listening ? 'bg-red-100 dark:bg-red-700' : 'hover:bg-gray-200 dark:hover:bg-gray-700'}`}
            aria-pressed={listening}
            title={listening ? 'Stop listening' : 'Start voice search'}
          >
            <FaMicrophone className={`text-xl ${listening ? 'text-red-600 dark:text-red-300' : 'text-gray-600 dark:text-gray-300'}`} />
          </button>
        </form>

          <div className="flex items-center gap-4">

          <button
            className="flex items-center gap-1 px-3 py-1 rounded-full border border-gray-300 
                       hover:bg-gray-200 dark:border-gray-600 dark:hover:bg-gray-700 transition"
            title="Create"
          >
            <FaPlus className="text-sm" />
            <span className="text-sm font-medium">Create</span>
          </button>
          <div className="relative">
            <button onClick={toggleNotifications} className="relative">
              <FaBell className="text-2xl text-black dark:text-white cursor-pointer" />
              {notifications.some(n => !n.read) && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full w-4 h-4 text-xs flex items-center justify-center">{notifications.filter(n=>!n.read).length}</span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded shadow-lg z-50 p-2">
                <div className="flex items-center justify-between mb-2">
                  <strong>Notifications</strong>
                  <button onClick={clearNotifications} className="text-sm text-gray-500 hover:underline">Clear</button>
                </div>
                <div className="space-y-2 max-h-60 overflow-auto">
                  {notifications.length === 0 && <div className="text-sm text-gray-600">No notifications</div>}
                  {notifications.map(n => (
                    <div key={n.id} className={`p-2 rounded ${n.read ? 'bg-gray-50 dark:bg-gray-900' : 'bg-gray-100 dark:bg-gray-700'}`}>
                      <div className="flex items-start justify-between">
                        <div className="text-sm">{n.text}</div>
                        {!n.read && <button onClick={() => markRead(n.id)} className="text-xs text-blue-600 ml-2">Mark read</button>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        

          {/* Always show dark mode toggle; show avatar beside it when available */}
          <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
          {user && user.Avatar && (
            <img
              src={user.Avatar}
              alt="avatar"
              className="w-9 h-9 rounded-full object-cover border border-gray-200"
            />
          )}
        </div>
      </header>

      <div className="bg-white dark:bg-gray-900 shadow-sm sticky top-12 z-40">
        <div className="flex gap-2 overflow-x-auto p-2 px-4">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory && setSelectedCategory(cat)}
                className={`whitespace-nowrap px-3 py-1 rounded-full text-sm font-medium border ${
                  active
                    ? "bg-gray-900 text-white border-gray-900 dark:bg-gray-100 dark:text-black"
                    : "bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-200"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Header;