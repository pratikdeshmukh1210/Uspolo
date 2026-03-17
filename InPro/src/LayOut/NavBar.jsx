import React, { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../featuer/AuthSlice";
import { FaSearch } from "react-icons/fa";
import { RiMicAiFill } from "react-icons/ri";

const NavBar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/home');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/home?search=${encodeURIComponent(searchTerm)}`);
    } else {
      navigate('/home');
    }
  };

  const handleVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Your browser does not support voice search.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setSearchTerm(transcript);
      navigate(`/home?search=${encodeURIComponent(transcript)}`);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
    };
  };

  return (
    <>
      <nav className="sticky top-0 z-50 flex justify-between items-center bg-gray-900 text-white px-4 sm:px-8 py-4 shadow-md">
        <Link to="/" className="hidden md:block text-xl font-bold hover:text-gray-300 transition-colors">MyShop</Link>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-4 rounded-full bg-white flex justify-between items-center px-4 py-2 shadow-inner group focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
          <button type="submit" className="text-gray-500 hover:text-indigo-600 transition-colors p-2">
            <FaSearch size={20} />
          </button>

          <input
            className="flex-1 border-none outline-none bg-transparent placeholder-gray-400 text-gray-800 px-2"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for products..."
          />

          <button type="button" onClick={handleVoiceSearch} className="text-gray-500 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-gray-100" title="Voice Search">
            <RiMicAiFill size={24} />
          </button>
        </form>

        <div className="flex justify-around items-center gap-4">
          <Link to="/home" className="hover:text-gray-300 transition-colors font-medium hidden sm:block">Products</Link>
          <Link to="/cart" className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-full font-medium transition-colors shadow-sm flex items-center gap-2">
            Cart
          </Link>
          <div className="flex gap-4 items-center">
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium hidden md:block">Hello, {user?.name || user?.email || 'User'}</span>
                <button onClick={handleLogout} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full font-medium transition-colors shadow-sm">Logout</button>
              </div>
            ) : (
              <>
                <Link to="/login" className="hover:text-gray-300 transition-colors font-medium">Login</Link>
                <Link to="/register" className="hover:text-gray-300 transition-colors font-medium">Register</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <Outlet />
    </>
  );
};

export default NavBar;
