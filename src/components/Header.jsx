import React from 'react';

function Header() {
  return (
    <header className="py-8">
      <div className="container mx-auto">
        <div className="flex justify-between items-center">
          {/* Text Logo */}
          <a
            href="#"
            className="text-3xl font-bold text-purple-100 hover:text-purple-100 transition-colors duration-300"
          >
            Rajahbae
          </a>

          {/* Button */}
          <button className="px-5 py-2 rounded-3xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold shadow-lg shadow-purple-700/40 hover:scale-110 hover:shadow-purple-700/70 transition-all duration-300">
            Work with me
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
