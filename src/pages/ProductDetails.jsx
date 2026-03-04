import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { 
    ShoppingBag, 
    Zap, 
    RotateCcw, 
    Truck, 
    Star, 
    ArrowLeft,
    Heart,
    Share2,
    Minus,
    Plus
} from 'lucide-react';
import toast from 'react-hot-toast';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { fetchProductDetails } from '../redux/slices/productsSlice';
import { addItemToCart } from '../redux/slices/cartSlice';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    
    const { productDetails, loading, error } = useSelector((state) => state.products);
    const { isAuthenticated } = useSelector((state) => state.userAuth);

    const [selectedSize, setSelectedSize] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [activeImg, setActiveImg] = useState(0);

    useEffect(() => {
        dispatch(fetchProductDetails(id));
    }, [id, dispatch]);

    const images = productDetails?.images || (productDetails?.image ? [productDetails.image] : []);

    const handleAddToCart = () => {
        if (!isAuthenticated) {
            toast.error("Please login to add items to cart");
            navigate("/login");
            return;
        }
        if (productDetails.sizes?.length > 0 && !selectedSize) {
            toast.error("Please select a size first");
            return;
        }
        
        dispatch(addItemToCart({
            _id: productDetails._id,
            name: productDetails.title,
            price: productDetails.price,
            image: images[0],
            category: productDetails.category,
            quantity,
            selectedSize
        }));
        
        toast.success(`${productDetails.title} added to cart!`);
    };

    const handleBuyNow = () => {
        if (!isAuthenticated) {
            toast.error("Please login to continue");
            navigate("/login");
            return;
        }
        if (productDetails.sizes?.length > 0 && !selectedSize) {
            toast.error("Please select a size first");
            return;
        }
        handleAddToCart();
        navigate("/cart");
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-gray-950">
             <div className="w-8 h-8 border-2 border-gray-800 border-t-white rounded-full animate-spin"></div>
        </div>
    );

    if (error) return <div className="min-h-screen pt-32 text-center text-red-500">{error}</div>;
    if (!productDetails) return null;

    return (
        <div className="min-h-screen bg-gray-950">
            <Header />

            <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-32">
                <div className="mb-8 flex items-center gap-4">
                    <button 
                        onClick={() => navigate(-1)}
                        className="text-sm font-bold text-gray-500 hover:text-white hover:underline flex items-center gap-2 tracking-widest uppercase transition-colors"
                    >
                        <ArrowLeft size={16} /> Back
                    </button>
                </div>

                <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-start">
                    {/* Image Gallery */}
                    <div className="lg:col-span-7 space-y-4">
                        <div className="relative group bg-gray-900 rounded-2xl overflow-hidden aspect-[4/5] flex items-center justify-center p-8 border border-gray-800">
                            <motion.img 
                                key={activeImg}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5 }}
                                src={images[activeImg]} 
                                alt={productDetails.title}
                                className="max-h-full max-w-full object-contain mix-blend-screen"
                            />
                            
                            <div className="absolute top-6 right-6 flex flex-col gap-3">
                                <button className="p-3 bg-gray-950 border border-gray-800 rounded-full hover:border-gray-500 text-gray-300 hover:text-white transition-all">
                                    <Heart size={18} />
                                </button>
                                <button className="p-3 bg-gray-950 border border-gray-800 rounded-full hover:border-gray-500 text-gray-300 hover:text-white transition-all">
                                    <Share2 size={18} />
                                </button>
                            </div>

                            {productDetails.badge && (
                                <div className="absolute bottom-6 left-6 px-4 py-2 bg-white text-black text-xs font-bold uppercase tracking-widest">
                                    {productDetails.badge}
                                </div>
                            )}
                        </div>

                        {images.length > 1 && (
                            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                                {images.map((img, idx) => (
                                    <button 
                                        key={idx}
                                        onClick={() => setActiveImg(idx)}
                                        className={`w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-gray-900 flex items-center justify-center p-2 border-2 transition-all ${
                                            activeImg === idx ? 'border-white' : 'border-transparent opacity-60 hover:opacity-100'
                                        }`}
                                    >
                                        <img src={img} alt="" className="max-w-full max-h-full object-contain mix-blend-screen" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div className="lg:col-span-5 mt-12 lg:mt-0 space-y-10">
                        <div>
                            <div className="flex items-center gap-4 mb-4">
                                <span className="px-3 py-1 bg-gray-800 text-white text-[10px] font-bold uppercase tracking-widest">
                                    {productDetails.category}
                                </span>
                                <div className="flex items-center gap-1.5 text-white">
                                    <Star size={14} fill="currentColor" />
                                    <span className="text-xs font-bold">4.8 (240 Reviews)</span>
                                </div>
                            </div>
                            
                            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tighter leading-none">
                                {productDetails.title}
                            </h1>
                            
                            <div className="mt-6 flex items-baseline gap-4">
                                <span className="text-3xl font-black text-white">₹{productDetails.price.toLocaleString()}</span>
                                <span className="text-xl text-gray-500 line-through font-medium">₹{(productDetails.price * 1.5).toLocaleString()}</span>
                            </div>
                        </div>

                        <div className="h-px bg-gray-800 w-full" />

                        {productDetails.sizes?.length > 0 && (
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <h3 className="text-sm font-bold text-white uppercase tracking-widest">Select Size</h3>
                                    <button className="text-gray-400 font-bold text-xs uppercase hover:text-white underline underline-offset-4">Size Guide</button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {productDetails.sizes.map(size => (
                                        <button 
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`min-w-[4rem] px-4 py-3 font-bold text-sm transition-all border ${
                                                selectedSize === size 
                                                ? 'border-white bg-white text-black bg-opacity-100' 
                                                : 'border-gray-800 bg-gray-900 text-gray-400 hover:border-gray-600 hover:text-white'
                                            }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center border border-gray-800 p-1 bg-gray-900 rounded-lg">
                                    <button 
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="p-3 text-gray-400 hover:text-white transition-colors"
                                    >
                                        <Minus size={16} />
                                    </button>
                                    <span className="w-12 text-center font-bold text-lg text-white">{quantity}</span>
                                    <button 
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="p-3 text-gray-400 hover:text-white transition-colors"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>
                                
                                <button 
                                    onClick={handleAddToCart}
                                    className="flex-1 bg-gray-950 text-white border border-gray-800 rounded-lg py-4 px-6 font-bold text-sm uppercase tracking-widest transition-all hover:bg-gray-800 hover:border-gray-600"
                                >
                                    <span className="flex items-center justify-center gap-3">
                                        <ShoppingBag size={18} />
                                        Add to Bag
                                    </span>
                                </button>
                            </div>

                            <button 
                                onClick={handleBuyNow}
                                className="w-full bg-white text-black rounded-lg py-4 px-6 font-bold text-sm uppercase tracking-widest hover:bg-gray-200 transition-colors flex items-center justify-center gap-3"
                            >
                                <Zap size={18} fill="currentColor" />
                                Buy Now
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-800">
                            <div className="flex items-center gap-3">
                                <Truck size={20} className="text-white" />
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Free Shipping</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <RotateCcw size={20} className="text-white" />
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">30 Day Returns</span>
                            </div>
                        </div>

                        <div className="pt-6">
                            <h4 className="font-bold text-white mb-4 uppercase text-sm tracking-widest">Details</h4>
                            <p className="text-gray-400 leading-relaxed text-sm">
                                {productDetails.description}
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default ProductDetails;
