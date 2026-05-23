import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import { cacheResults } from "../utils/searchSlice";
import { toggleTheme } from "../utils/themeSlice";
import { Menu, Sun, Moon, Search } from "lucide-react";
import { Link } from "react-router-dom";
const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const Head = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestion, setSuggestion] = useState([]);
  const [showSuggestion, setShowSuggestion] = useState(false);
  const searchCache = useSelector((store) => store.search);
  const theme = useSelector((store) => store.theme.theme);
  const dispatch = useDispatch();
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchCache[searchQuery]) {
        setSuggestion(searchCache[searchQuery]);
      } else {
        getSearchSuggestions();
      }
    }, 200);
    return () => {
      clearInterval(timer);
    };
  }, [searchQuery]);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);
  const getSearchSuggestions = async () => {
    if (!searchQuery) return;
    try {
      const res = await fetch(
        `${VITE_BACKEND_URL}/api/search?q=${searchQuery}`
      );
      const json = await res.json();
      console.log("Suggestions:", json);
      setSuggestion(json[1]);
      dispatch(
        cacheResults({
          [searchQuery]: json[1],
        })
      );
    } catch (error) {
      console.error("Error fetching search suggestions:", error);
    }
  };



  const toggleMenuHandeler = () => {
    dispatch(toggleMenu());
  };
  return (
    <div className="flex items-center px-4 py-3 shadow-lg header">
      {/* Left — hamburger + logo */}
      <div className="flex items-center gap-2 w-56 flex-shrink-0">
        <button
          className="h-9 w-9 flex items-center justify-center rounded-full hover:bg-[var(--hover-bg)] transition-colors cursor-pointer"
          onClick={() => toggleMenuHandeler()}
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" style={{ color: "var(--text-color)" }} />
        </button>
        <Link to="/" className="flex items-center gap-2">
          <img src="/youtube_logo.jpeg" alt="YouTube" className="h-9 rounded-lg" />
          <span className="youtube-text">YouTube</span>
        </Link>
      </div>

      {/* Center — search bar, truly centered */}
      <div className="flex-1 flex justify-center">
        <div className="relative w-full max-w-xl">
          <div className="flex items-center border rounded-full px-5 py-2 gap-3 input-border" style={{ backgroundColor: "var(--card-bg)" }}>
            <input
              type="text"
              className="flex-1 bg-transparent outline-none text-sm"
              style={{ color: "var(--text-color)" }}
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowSuggestion(true)}
              onBlur={() => setShowSuggestion(false)}
            />
            <button className="cursor-pointer hover:opacity-70 transition-opacity flex-shrink-0" aria-label="Search">
              <Search className="h-4 w-4" style={{ color: "var(--text-color)" }} />
            </button>
          </div>
          {showSuggestion && suggestion?.length > 0 && (
            <div className="absolute top-full mt-1 px-2 py-2 w-full shadow-lg rounded-xl z-50 suggestions">
              <ul>
                {suggestion.map((suggest, index) => (
                  <li className="py-2 px-3 rounded-lg cursor-pointer flex items-center gap-2" key={index}>
                    <Search className="h-3 w-3 opacity-50 flex-shrink-0" style={{ color: "var(--text-color)" }} />
                    {suggest}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Right — theme toggle + avatar */}
      <div className="flex items-center gap-3 w-24 justify-end flex-shrink-0">
        <button
          onClick={() => dispatch(toggleTheme())}
          className="h-9 w-9 cursor-pointer rounded-full flex items-center justify-center border border-[var(--border-color)] hover:bg-[var(--hover-bg)] transition-colors"
          aria-label="Toggle theme"
        >
          {theme === "light" ? (
            <Moon className="h-5 w-5" style={{ color: "var(--text-color)" }} />
          ) : (
            <Sun className="h-5 w-5" style={{ color: "var(--text-color)" }} />
          )}
        </button>
        <div className="w-8 h-8 rounded-full overflow-hidden border border-[var(--border-color)]">
          <img
            src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
            alt="user-icon"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Head;
