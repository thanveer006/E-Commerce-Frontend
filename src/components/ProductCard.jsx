import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

export default function ProductCard({ product }) {
  const getImageUrl = (imagePath) => {
    if (!imagePath) return "/placeholder.png";
    if (imagePath.startsWith("http")) return imagePath;
    const baseUrl = import.meta.env.VITE_API_BASE_URL || "";
    return `${baseUrl}/${imagePath.replace(/\\/g, "/")}`;
  };

  return (
    <Link to={`/product/${product._id}`} className="block h-full cursor-pointer">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="group relative flex flex-col h-full bg-gray-950 transition-all duration-300 hover:-translate-y-1"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-900 rounded-2xl mb-4">
          <img
            src={getImageUrl(product.image)}
            alt={product.title}
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
          />
          {product.category && (
            <div className="absolute top-4 left-4 z-10">
              <span className="px-3 py-1.5 bg-black/60 backdrop-blur-md text-[10px] font-bold tracking-widest uppercase text-white rounded-full shadow-sm">
                {product.category}
              </span>
            </div>
          )}
          
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.02] transition-colors duration-300" />
          
          <div className="absolute bottom-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
            <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg hover:scale-110 active:scale-95 transition-transform">
              <ShoppingBag size={16} />
            </button>
          </div>
        </div>

        <div className="flex flex-col flex-1 px-1">
          <h3 className="font-medium text-gray-300 text-sm md:text-base mb-1 line-clamp-1 group-hover:text-white transition-colors">
            {product.title}
          </h3>
          <p className="text-gray-500 font-medium text-sm md:text-base mt-auto">
            ₹{product.price?.toLocaleString() || product.price}
          </p>
        </div>
      </motion.div>
    </Link>
  );
}
