import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../utils/api";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { fetchProducts } from "../../redux/slices/productsSlice";
import { Upload, X, Plus, Image as ImageIcon, Check } from "lucide-react";

export default function ProductForm({ onClose, productToEdit = null }) {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    title: "",
    price: "",
    categories: [], 
    tags: [],
    stock: "",
    description: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [availableCategories, setAvailableCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);

  
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await api.get("/api/categories");
        setAvailableCategories(data);
      } catch (error) {
        console.error("Failed to load categories");
      }
    };
    fetchCategories();

    if (productToEdit) {
      setForm({
        title: productToEdit.title,
        price: productToEdit.price,
        categories: Array.isArray(productToEdit.category)
          ? productToEdit.category
          : [productToEdit.category], 
        tags: productToEdit.tags || [],
        stock: productToEdit.stock,
        description: productToEdit.description || "",
      });

      
      if (productToEdit.image) {
        const baseUrl = import.meta.env.VITE_API_BASE_URL || "";
        const imgUrl = productToEdit.image.startsWith("http")
          ? productToEdit.image
          : `${baseUrl}/${productToEdit.image.replace(/\\/g, "/")}`;
        setImagePreview(imgUrl);
      }
    }
  }, [productToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  
  const toggleCategory = (catName) => {
    const lowerName = catName.toLowerCase();
    if (form.categories.includes(lowerName)) {
      setForm({
        ...form,
        categories: form.categories.filter((c) => c !== lowerName),
      });
    } else {
      setForm({
        ...form,
        categories: [...form.categories, lowerName],
      });
    }
  };

  const removeCategory = (catName) => {
    setForm({
      ...form,
      categories: form.categories.filter((c) => c !== catName),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.price || form.categories.length === 0 || !form.stock) {
      toast.error("Please fill all required fields");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("adminToken");
      const data = new FormData();
      data.append("title", form.title);
      data.append("price", form.price);
      data.append("stock", form.stock);
      data.append("description", form.description);

      
      data.append("category", JSON.stringify(form.categories));

      
      data.append("tags", JSON.stringify(form.tags));

      if (imageFile) {
        data.append("image", imageFile);
      }

      if (productToEdit) {
        
        await api.put(
          `/api/products/${productToEdit._id}`,
          data
        );
        toast.success("Product updated successfully");
      } else {
        
        if (!imageFile) {
          toast.error("Product image is required");
          setLoading(false);
          return;
        }
        await api.post(
          "/api/products",
          data
        );
        toast.success("Product created successfully");
      }

      dispatch(fetchProducts());
      onClose();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Operation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-neutral-950 text-white">
      {}
      <div className="flex items-center justify-between p-6 border-b border-neutral-800 bg-neutral-950/50 backdrop-blur-sm sticky top-0 z-10">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            {productToEdit ? "Edit Product" : "Add New Product"}
          </h2>
          <p className="text-neutral-400 text-sm mt-1">
            {productToEdit ? "Update product details" : "Create a new item for your store"}
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-full hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      {}
      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {}
        <div className="flex flex-col gap-4">
          <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Product Image</label>
          <div
            onClick={() => fileInputRef.current?.click()}
            className={`
              relative aspect-video w-full rounded-2xl border-2 border-dashed border-neutral-800 
              flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden
              group hover:border-indigo-500/50 hover:bg-indigo-500/5
              ${imagePreview ? 'bg-black/50' : 'bg-neutral-900/50'}
            `}
          >
            {imagePreview ? (
              <>
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="absolute inset-0 w-full h-full object-contain p-4 z-0"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                  <p className="text-white font-medium flex items-center gap-2">
                    <Upload size={18} /> Change Image
                  </p>
                </div>
              </>
            ) : (
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-indigo-500/10 text-indigo-400 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <ImageIcon size={32} />
                </div>
                <p className="text-lg font-bold text-white tracking-wide">Click to upload image</p>
                <p className="text-xs font-bold text-neutral-400 mt-1 uppercase tracking-widest">SVG, PNG, JPG or GIF (max. 800x400px)</p>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>
        </div>

        {}
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Product Name</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Wireless Headphones"
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Price (₹)</label>
            <input
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              placeholder="0.00"
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
            />
          </div>
        </div>

        {}
        <div className="space-y-2 relative">
          <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Categories</label>

          <div
            className="w-full min-h-[50px] bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 cursor-pointer focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500 transition-all flex flex-wrap gap-2"
            onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
          >
            {form.categories.length === 0 && (
              <span className="text-neutral-500">Select categories...</span>
            )}

            {form.categories.map(cat => (
              <span key={cat} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-bold border border-indigo-500/20">
                <span className="capitalize tracking-wider">{cat}</span>
                <X
                  size={14}
                  className="cursor-pointer hover:text-destructive transition-colors relative z-20"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeCategory(cat);
                  }}
                />
              </span>
            ))}
          </div>

          <AnimatePresence>
            {isCategoryDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute w-full mt-2 bg-neutral-900 border border-neutral-800 rounded-xl shadow-2xl z-50 max-h-[200px] overflow-y-auto p-1 text-neutral-200"
              >
                {availableCategories.length === 0 ? (
                  <div className="p-3 text-center text-sm text-muted-foreground">
                    No categories found. Create one first.
                  </div>
                ) : (
                  availableCategories.map(cat => {
                    const isSelected = form.categories.includes(cat.name.toLowerCase());
                    return (
                      <div
                        key={cat._id}
                        onClick={() => toggleCategory(cat.name)}
                        className={`
                          flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer text-sm transition-colors
                          ${isSelected
                            ? 'bg-blue-600/20 text-blue-400'
                            : 'hover:bg-neutral-800 text-neutral-300'}
                        `}
                      >
                        <span className="capitalize">{cat.name}</span>
                        {isSelected && <Check size={16} />}
                      </div>
                    )
                  })
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {}
          {isCategoryDropdownOpen && (
            <div
              className="fixed inset-0 z-10"
              onClick={() => setIsCategoryDropdownOpen(false)}
            ></div>
          )}
        </div>

        {}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Search Tags (Hidden keywords)</label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Add a tag and press Enter (e.g. shoes, running)"
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  const val = e.currentTarget.value.trim();
                  if (val && !form.tags.includes(val)) {
                    setForm({ ...form, tags: [...form.tags, val] });
                    e.currentTarget.value = "";
                  }
                }
              }}
            />
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {form.tags && form.tags.map(tag => (
              <span key={tag} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-neutral-800 text-neutral-300 text-sm border border-neutral-700">
                #{tag}
                <X
                  size={14}
                  className="cursor-pointer hover:text-destructive ml-1"
                  onClick={() => setForm({ ...form, tags: form.tags.filter(t => t !== tag) })}
                />
              </span>
            ))}
          </div>
          <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">These tags help in search but won't be visible to customers.</p>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Stock Quantity</label>
          <input
            name="stock"
            type="number"
            value={form.stock}
            onChange={handleChange}
            placeholder="0"
            className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-neutral-400">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe your product..."
            rows={4}
            className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all resize-none"
          />
        </div>
      </div>

      {}
      <div className="p-6 border-t border-neutral-800 bg-neutral-950/50 backdrop-blur-sm sticky bottom-0 z-10 flex gap-4">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 py-3 px-4 rounded-xl font-bold uppercase text-xs tracking-widest text-neutral-400 hover:bg-neutral-800 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="flex-1 flex items-center justify-center gap-2 bg-white text-black py-3 rounded-xl font-bold text-xs tracking-widest uppercase shadow-lg shadow-white/10 hover:bg-neutral-200 transition-all disabled:opacity-50"
        >
          {loading
            ? (productToEdit ? "Updating..." : "Creating...")
            : (productToEdit ? "Save Changes" : "Create Product")
          }
        </button>
      </div>
    </div>
  );
}
