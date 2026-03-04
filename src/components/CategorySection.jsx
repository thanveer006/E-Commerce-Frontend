import {
  Headphones,
  Smartphone,
  Laptop,
  Watch,
  ShoppingBag,
  Footprints,
  Package,
  Home,
  Shirt,
  Armchair,
  Gamepad2,
  Camera,
  Utensils
} from "lucide-react";
import { motion } from "framer-motion";

const getCategoryIcon = (categoryName) => {
  const name = categoryName.toLowerCase();

  const iconMap = {
    'shoes': Footprints,
    'footwear': Footprints,
    'sneakers': Footprints,
    'headphones': Headphones,
    'audio': Headphones,
    'mobile': Smartphone,
    'mobiles': Smartphone,
    'phones': Smartphone,
    'electronics': Smartphone,
    'laptop': Laptop,
    'laptops': Laptop,
    'computer': Laptop,
    'computers': Laptop,
    'watch': Watch,
    'watches': Watch,
    'accessories': ShoppingBag,
    'bags': ShoppingBag,
    'clothing': Shirt,
    'clothes': Shirt,
    'fashion': Shirt,
    'furniture': Armchair,
    'decor': Armchair,
    'gaming': Gamepad2,
    'games': Gamepad2,
    'camera': Camera,
    'cameras': Camera,
    'food': Utensils,
    'grocery': Utensils,
    'kitchen': Utensils,
  };

  return iconMap[name] || Package;
};

export default function CategorySection({ categories, activeCategory, onSelect }) {
  const categoriesToRender = categories && categories.length > 0 ? categories : [];

  if (categoriesToRender.length === 0) return null;

  return (
    <section className="mb-12 md:mb-20">
      <div className="flex items-end justify-between mb-8 md:mb-12 px-2">
        <div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase">
            Categories
          </h2>
          <p className="text-sm md:text-base text-gray-400 font-medium mt-2">
            Explore our curated collections.
          </p>
        </div>

        {activeCategory && (
          <button
            onClick={() => onSelect(null)}
            className="text-sm font-bold text-gray-500 hover:text-white transition-colors uppercase tracking-widest"
          >
            Clear Filter &times;
          </button>
        )}
      </div>

      <motion.div
        className="flex overflow-x-auto pb-6 gap-3 md:gap-4 md:flex-wrap no-scrollbar"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, staggerChildren: 0.1 }}
      >
        {categoriesToRender.map((categoryName) => {
          const Icon = getCategoryIcon(categoryName);
          const isActive = activeCategory === categoryName;

          return (
            <motion.button
              key={categoryName}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(isActive ? null : categoryName)}
              className={`
                relative group flex items-center justify-center gap-2 md:gap-3 px-6 py-3 md:px-8 md:py-4 rounded-full transition-all duration-300
                border flex-shrink-0 w-auto
                ${isActive
                  ? "bg-white text-black border-white shadow-md"
                  : "bg-gray-900 text-gray-400 border-gray-800 hover:border-gray-600 hover:text-white hover:bg-gray-800 hover:shadow-sm"
                }
              `}
            >
              <Icon
                className={`w-4 h-4 md:w-5 md:h-5 ${isActive ? "text-black" : "text-gray-500 group-hover:text-white transition-colors"}`}
              />
              <span className="font-bold text-xs md:text-sm tracking-widest uppercase whitespace-nowrap">
                {categoryName}
              </span>
            </motion.button>
          );
        })}
      </motion.div>
    </section>
  );
}
