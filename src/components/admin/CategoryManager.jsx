import { useState, useEffect } from "react";
import { Plus, Trash2, Tag, Loader2, ArrowLeft } from "lucide-react";
import api from "../../utils/api";
import toast from "react-hot-toast";
import ConfirmDialog from "./ConfirmDialog";
import ProductList from "./ProductList";

export default function CategoryManager() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newCategory, setNewCategory] = useState("");
    const [adding, setAdding] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);

    const [modal, setModal] = useState({
        isOpen: false,
        categoryId: null,
        name: ""
    });

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const { data } = await api.get("/api/categories");
            setCategories(data);
        } catch {
            toast.error("Failed to load categories");
        } finally {
            setLoading(false);
        }
    };

    const handleAddCategory = async (e) => {
        e.preventDefault();
        if (!newCategory.trim()) return;

        setAdding(true);
        try {
            await api.post(
                "/api/categories",
                { name: newCategory }
            );
            toast.success("Category added");
            setNewCategory("");
            fetchCategories();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to add category");
        } finally {
            setAdding(false);
        }
    };

    const promptDelete = (category) => {
        setModal({
            isOpen: true,
            categoryId: category._id,
            name: category.name
        });
    };

    const executeDelete = async () => {
        try {
            await api.delete(`/api/categories/${modal.categoryId}`);
            toast.success("Category removed");
            fetchCategories();
        } catch {
            toast.error("Failed to delete category");
        } finally {
            setModal({ ...modal, isOpen: false });
        }
    };

    if (loading) return <div className="p-8 text-center text-neutral-500">Loading categories...</div>;

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 text-white">
            <div className="flex justify-between items-start mb-8">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white mb-1">
                        {selectedCategory ? selectedCategory.name : "Categories"}
                    </h2>
                    <p className="text-neutral-400">
                        {selectedCategory
                            ? `Managing products in ${selectedCategory.name}`
                            : "Manage product categories"}
                    </p>
                </div>

                {selectedCategory && (
                    <button
                        onClick={() => setSelectedCategory(null)}
                        className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-400 hover:text-white bg-neutral-900 border border-neutral-800 px-4 py-2.5 rounded-lg transition-colors shadow-sm"
                    >
                        <ArrowLeft size={16} />
                        Back to Categories
                    </button>
                )}
            </div>

            {selectedCategory ? (
                <ProductList categoryFilter={selectedCategory.name} />
            ) : (
                <>

                    {}
                    <div className="bg-neutral-900 p-6 rounded-xl border border-neutral-800 shadow-sm mb-8">
                        <form onSubmit={handleAddCategory} className="flex gap-4">
                            <input
                                value={newCategory}
                                onChange={(e) => setNewCategory(e.target.value)}
                                placeholder="e.g. Shoes, Electronics..."
                                className="flex-1 bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium tracking-wide"
                            />
                            <button
                                type="submit"
                                disabled={adding || !newCategory.trim()}
                                className="flex items-center justify-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-neutral-200 disabled:opacity-50 transition-all shadow-lg shadow-white/5 whitespace-nowrap"
                            >
                                {adding ? <Loader2 className="animate-spin" size={20} /> : <Plus size={20} />}
                                Add Category
                            </button>
                        </form>
                    </div>

                    {}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {categories.map((cat) => (
                            <div
                                key={cat._id}
                                onClick={() => setSelectedCategory(cat)}
                                className="group flex items-center justify-between p-4 bg-neutral-900 border border-neutral-800 rounded-xl cursor-pointer hover:border-indigo-500/50 hover:bg-neutral-800/50 transition-all shadow-sm"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                                        <Tag size={18} />
                                    </div>
                                    <span className="font-bold tracking-wider text-white capitalize">{cat.name}</span>
                                </div>

                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        promptDelete(cat);
                                    }}
                                    className="p-2 text-neutral-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                    title="Delete Category"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))}

                        {categories.length === 0 && (
                            <div className="col-span-full py-12 text-center font-bold tracking-widest uppercase text-xs text-neutral-500 bg-neutral-900/50 rounded-xl border border-dashed border-neutral-800">
                                No categories found. Add one above!
                            </div>
                        )}
                    </div>
                </>
            )}

            <ConfirmDialog
                isOpen={modal.isOpen}
                onClose={() => setModal({ ...modal, isOpen: false })}
                onConfirm={executeDelete}
                title="Delete Category"
                message={`Are you sure you want to delete "${modal.name}"? Products in this category will not be deleted but may differ.`}
                confirmText="Delete Category"
                isDestructive={true}
            />
        </div>
    );
}
