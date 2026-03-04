import { Search, ShoppingBag, User, LogOut, Package, ChevronDown, X, Menu } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { logout } from "../redux/slices/userAuthSlice";
import toast from "react-hot-toast";
import Logo from "./Logo";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { isAuthenticated } = useSelector((state) => state.userAuth);
  const { totalQuantity } = useSelector((state) => state.cart);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  
  const [search, setSearch] = useState("");
  const inputRef = useRef(null);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/?search=${encodeURIComponent(search)}`);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logged out successfully");
    setIsDropdownOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-950/90 backdrop-blur-xl border-b border-gray-800 transition-all duration-300">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4 md:gap-8">

          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <Link to="/" className="block hover:opacity-80 transition-opacity">
              <Logo light={true} />
            </Link>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-xl mx-auto flex-col items-center justify-center relative">
            <form onSubmit={handleSearchSubmit} className="w-full relative group">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none z-10">
                <Search className="w-4 h-4 text-gray-500" />
              </div>
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search premium products..."
                className="w-full h-11 pl-11 pr-11 rounded-full bg-gray-900 border border-gray-800 shadow-sm text-sm text-white placeholder:text-gray-500 font-medium focus:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-300"
              />
              {search && (
                <button
                  type="button"
                  className="absolute inset-y-0 right-4 flex items-center justify-center z-10"
                  onClick={() => setSearch("")}
                >
                  <X className="w-4 h-4 text-gray-500 hover:text-white" />
                </button>
              )}
            </form>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 sm:gap-6 flex-shrink-0">
            {/* Mobile Search Toggle */}
            <button
              className="md:hidden p-2 text-gray-400 hover:bg-gray-800 hover:text-white rounded-full transition-colors"
              onClick={() => {
                const mobileSearch = document.getElementById('mobile-search-container');
                if (mobileSearch) {
                  mobileSearch.classList.toggle('hidden');
                  if (!mobileSearch.classList.contains('hidden')) {
                    document.getElementById('mobile-search-input')?.focus();
                  }
                }
              }}
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Cart */}
            <Link to="/cart" className="relative group p-2 rounded-full hover:bg-gray-800 transition-colors">
              <ShoppingBag className="w-5 h-5 text-gray-300 group-hover:text-white transition-colors" />
              {totalQuantity > 0 && (
                <span className="absolute 0 top-0 right-0 bg-white text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-md animate-in zoom-in">
                  {totalQuantity}
                </span>
              )}
            </Link>

            {/* User Profile */}
            <div className="relative" ref={dropdownRef}>
              {isAuthenticated ? (
                <>
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="group relative flex items-center gap-2 h-10 px-2 rounded-full hover:bg-gray-800 border border-transparent transition-all"
                  >
                    <div className="w-8 h-8 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-300 group-hover:bg-gray-700 transition-colors">
                      <User className="w-4 h-4" />
                    </div>
                    <ChevronDown className={`hidden sm:block w-3 h-3 text-gray-500 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute top-12 right-0 w-48 bg-white border border-gray-100 rounded-2xl shadow-xl shadow-black/5 py-2 overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                       <div className="px-4 py-2 border-b border-gray-100 mb-1">
                          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Account</p>
                       </div>
                      <Link
                        to="/profile"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-black transition-colors"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        <User className="w-4 h-4" /> My Profile
                      </Link>
                      <Link
                        to="/my-orders"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-black transition-colors"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        <Package className="w-4 h-4" /> My Orders
                      </Link>
                      <Link
                        to="/order-history"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-black transition-colors"
                        onClick={() => setIsDropdownOpen(false)}
                      >
                        <Package className="w-4 h-4" /> Order History
                      </Link>
                      <div className="h-px bg-gray-100 my-1" />
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors text-left"
                      >
                        <LogOut className="w-4 h-4" /> Logout
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <button
                  onClick={() => navigate("/login")}
                  className="group flex items-center gap-2 px-6 py-2 rounded-full font-bold text-sm transition-all bg-white text-black hover:bg-gray-200 active:scale-95"
                >
                  <span>Log In</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Search Container */}
        <div id="mobile-search-container" className="hidden md:hidden pb-4 px-1 animate-in slide-in-from-top-2">
          <form onSubmit={handleSearchSubmit} className="w-full relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none z-10">
              <Search className="w-4 h-4 text-gray-500" />
            </div>
            <input
              id="mobile-search-input"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search premium products..."
              className="w-full h-11 pl-11 pr-11 rounded-full bg-gray-900 border border-gray-800 text-sm text-white placeholder:text-gray-500 font-medium focus:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-white transition-all duration-300"
            />
            {search && (
              <button
                type="button"
                className="absolute inset-y-0 right-4 flex items-center justify-center z-10"
                onClick={() => setSearch("")}
              >
                <X className="w-4 h-4 text-gray-500 hover:text-white" />
              </button>
            )}
          </form>
        </div>
      </div>
    </header>
  );
}
