import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const isMenuOpen=useSelector(store => store.app.isMenuOpen);
  if(!isMenuOpen)return null;
  return (
    <div className="w-64 h-screen shadow-xl rounded-2xl p-6 flex flex-col space-y-6 sidebar">
      {/* Navigation */}
      <div>
        <h2 className="uppercase text-xs font-semibold mb-3">
          Menu
        </h2>
        <ul className="space-y-2">
          <li className=" p-2 rounded-lg cursor-pointer  font-medium">
            🏠 Dashboard
          </li>
          <li className=" p-2 rounded-lg cursor-pointer  font-medium">
            📑 Projects
          </li>
          <li className=" p-2 rounded-lg cursor-pointer  font-medium">
            💬 Messages
          </li>
          <li className=" p-2 rounded-lg cursor-pointer  font-medium">
            ⚙️ Settings
          </li>
        </ul>
      </div>

      {/* Your Section */}
      <div>
        <h2 className="uppercase text-xs font-semibold mb-3">
          Your Stuff
        </h2>
        <ul className="space-y-2">
          <li className=" p-2 rounded-lg cursor-pointer  font-medium">
            ⭐ Favorites
          </li>
          <li className=" p-2 rounded-lg cursor-pointer  font-medium">
            📂 Collections
          </li>
          <li className=" p-2 rounded-lg cursor-pointer  font-medium">
            🕒 Recent
          </li>
        </ul>
      </div>

      {/* Subscription Section */}
      <div>
        <h2 className="uppercase text-xs font-semibold mb-3">
          Explore
        </h2>
        <ul className="space-y-2">
          <li className=" p-2 rounded-lg cursor-pointer  font-medium">
            🎵 Music
          </li>
          <li className=" p-2 rounded-lg cursor-pointer  font-medium">
            🎮 Gaming
          </li>
          <li className=" p-2 rounded-lg cursor-pointer  font-medium">
            🎬 Movies
          </li>
          <li className=" p-2 rounded-lg cursor-pointer  font-medium">
            🏀 Sports
          </li>
        </ul>
      </div>

      {/* Footer */}
      <div className="mt-auto">
        <button className="w-full py-2 rounded-xl shadow-md hover:scale-[1.02] transition-transform font-semibold sidebar-button">
          Upgrade 🚀
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
