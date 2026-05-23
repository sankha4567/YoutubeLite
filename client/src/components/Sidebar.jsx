import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const isMenuOpen=useSelector(store => store.app.isMenuOpen);
  if(!isMenuOpen)return null;
  return (
    <div className="w-56 flex-shrink-0 h-screen shadow-xl p-4 flex flex-col gap-5 sidebar overflow-y-auto scrollbar-hide">
      {/* Navigation */}
      <div>
        <h2 className="uppercase text-[10px] font-bold tracking-widest mb-2 opacity-50" style={{ color: "var(--text-color)" }}>
          Menu
        </h2>
        <ul className="space-y-1">
          {[["🏠","Home"],["📑","Subscriptions"],["💬","Messages"],["⚙️","Settings"]].map(([icon, label]) => (
            <li key={label} className="flex items-center gap-3 p-2 rounded-xl cursor-pointer font-medium text-sm transition-colors hover:bg-[var(--hover-bg)]" style={{ color: "var(--text-color)" }}>
              <span className="text-base">{icon}</span>{label}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-[var(--border-color)]" />

      {/* Your Stuff */}
      <div>
        <h2 className="uppercase text-[10px] font-bold tracking-widest mb-2 opacity-50" style={{ color: "var(--text-color)" }}>
          Your Stuff
        </h2>
        <ul className="space-y-1">
          {[["⭐","Favorites"],["📂","Collections"],["🕒","Recent"]].map(([icon, label]) => (
            <li key={label} className="flex items-center gap-3 p-2 rounded-xl cursor-pointer font-medium text-sm transition-colors hover:bg-[var(--hover-bg)]" style={{ color: "var(--text-color)" }}>
              <span className="text-base">{icon}</span>{label}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-[var(--border-color)]" />

      {/* Explore */}
      <div>
        <h2 className="uppercase text-[10px] font-bold tracking-widest mb-2 opacity-50" style={{ color: "var(--text-color)" }}>
          Explore
        </h2>
        <ul className="space-y-1">
          {[["🎵","Music"],["🎮","Gaming"],["🎬","Movies"],["🏀","Sports"]].map(([icon, label]) => (
            <li key={label} className="flex items-center gap-3 p-2 rounded-xl cursor-pointer font-medium text-sm transition-colors hover:bg-[var(--hover-bg)]" style={{ color: "var(--text-color)" }}>
              <span className="text-base">{icon}</span>{label}
            </li>
          ))}
        </ul>
      </div>

      {/* Footer */}
      <div className="mt-auto pt-2">
        <button className="w-full py-2 rounded-xl font-semibold text-sm transition-all hover:opacity-90 hover:scale-[1.02] sidebar-button">
          Upgrade 🚀
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
