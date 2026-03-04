import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../utils/api";
import { fetchProducts } from "../redux/slices/productsSlice";
import Lottie from "lottie-react";

import searchAnimation from "../assets/search imm.json";
import GlobalLoading from "../components/GlobalLoading";

import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import CategorySection from "../components/CategorySection";
import ProductGrid from "../components/ProductGrid";
import Footer from "../components/Footer";

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation(); 

  const searchParams = new URLSearchParams(location.search);
  const urlSearch = searchParams.get('search');

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  const [search, setSearch] = useState("");
  const [aiResults, setAiResults] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  const handleAISearchDirect = async (query) => {
    if (!query?.trim()) return;
    try {
      setAiLoading(true);
      setActiveCategory(null);
      const res = await api.post("/api/search-ai", { message: query });
      setAiResults(res.data.products);
    } catch (error) {
      console.error(error);
    } finally {
      setAiLoading(false);
    }
  };

  useEffect(() => {
    if (urlSearch) {
      setSearch(urlSearch);
      handleAISearchDirect(urlSearch);
    }
  }, [urlSearch]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await api.get("/api/categories");
        setCategories(data.map(c => c.name));
      } catch (err) {
        console.error("Failed to fetch categories", err);
      }
    };
    fetchCategories();
  }, []);

  const displayCategories = useMemo(() => {
    return categories.slice(0, 7);
  }, [categories]);

  const handleResetSearch = () => {
    setSearch("");
    setAiResults(null);
    setAiLoading(false);
    setActiveCategory(null);
  };

  const productsToShow = useMemo(() => {
    if (aiResults) return aiResults;

    let filtered = products;

    if (activeCategory) {
      const active = activeCategory.toLowerCase().trim();
      filtered = filtered.filter(p => {
        if (!p.category) return false;
        if (Array.isArray(p.category)) {
          return p.category.some(c => c.toLowerCase().trim() === active);
        }
        return typeof p.category === 'string' && p.category.toLowerCase().trim() === active;
      });
    }

    if (search) {
      filtered = filtered.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
    }

    return filtered;
  }, [products, aiResults, activeCategory, search]);


  return (
    <div className="min-h-screen bg-gray-950">
      <Header />

      <main className="pt-20">
        <HeroSection />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24" id="products-grid">
          <CategorySection
            categories={displayCategories}
            activeCategory={activeCategory}
            onSelect={setActiveCategory}
          />

          <div id="products-section" className="scroll-mt-32">
            {(activeCategory || search || aiResults) && (
              <div className="mb-10 flex flex-col md:flex-row items-baseline justify-between border-b border-gray-900 pb-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-black text-white tracking-tight">
                    Results for <span className="text-gray-500">"{activeCategory || search}"</span>
                  </h3>
                </div>
                <button
                  onClick={() => {
                    setActiveCategory(null);
                    setSearch("");
                    handleResetSearch();
                    navigate('/');
                  }}
                  className="mt-4 md:mt-0 text-sm font-bold text-gray-500 hover:text-white uppercase tracking-widest transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}

            <GlobalLoading isLoading={loading || aiLoading} message={aiLoading ? "Curating results..." : "Loading products..."} />

            {error && (
              <div className="text-center py-24 bg-gray-900 rounded-3xl border border-gray-800">
                <p className="text-gray-400 font-bold uppercase tracking-widest">Failed to load products</p>
              </div>
            )}

            <ProductGrid products={productsToShow} className="grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8" />

            {!loading && productsToShow.length === 0 && (
              <div className="flex flex-col items-center justify-center py-32 text-center">
                <Lottie
                  animationData={searchAnimation}
                  loop={false}
                  className="w-48 h-48 opacity-20 invert grayscale mb-8"
                />
                <h3 className="text-2xl font-black text-white tracking-tight mb-2">No matching products</h3>
                <p className="text-gray-400 font-medium max-w-sm mb-8">
                  Try adjusting your filters or search terms for <span className="text-white">"{activeCategory || search}"</span>.
                </p>

                {(activeCategory || search) && (
                  <button
                    onClick={() => {
                      setActiveCategory(null);
                      setSearch("");
                      handleResetSearch();
                    }}
                    className="px-8 py-3 bg-white text-black rounded-full text-sm font-bold tracking-widest uppercase hover:bg-gray-200 transition-colors"
                  >
                    Reset Everything
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
