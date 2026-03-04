import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
    Trash2,
    Plus,
    Minus,
    ShoppingBag,
    ArrowRight,
    ArrowLeft,
    ShieldCheck,
    X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import {
    removeItemFromCart,
    updateCartItemQuantity
} from '../redux/slices/cartSlice';

const Cart = () => {
    const { cartItems, totalQuantity, totalPrice } = useSelector((state) => state.cart);
    const { isAuthenticated } = useSelector((state) => state.userAuth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [itemToDelete, setItemToDelete] = useState(null);

    React.useEffect(() => {
        if (!isAuthenticated) {
            navigate("/login");
        }
    }, [isAuthenticated, navigate]);

    if (!isAuthenticated) return null;

    const shippingCost = totalPrice > 500 ? 0 : 20;
    const finalTotal = totalPrice + shippingCost;

    const confirmDelete = () => {
        if (itemToDelete) {
            dispatch(removeItemFromCart({ id: itemToDelete._id, selectedSize: itemToDelete.selectedSize }));
            setItemToDelete(null);
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 font-sans selection:bg-white selection:text-black">
            <Header />

            <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-32">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-gray-800 pb-8">
                    <div>
                        <button
                            onClick={() => navigate(-1)}
                            className="text-sm font-bold text-gray-400 hover:text-white hover:underline flex items-center gap-2 tracking-widest uppercase transition-colors mb-6"
                        >
                            <ArrowLeft size={16} /> Back
                        </button>
                        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase">Cart</h1>
                        <p className="text-gray-400 font-medium mt-2">
                            {totalQuantity} items in your bag
                        </p>
                    </div>

                    {totalQuantity > 0 && (
                        <button
                            className="hidden md:flex items-center gap-2 px-6 py-3 border border-gray-800 text-white font-bold text-xs uppercase tracking-widest hover:border-white transition-all"
                            onClick={() => navigate('/')}
                        >
                            Continue Shopping
                        </button>
                    )}
                </div>

                {cartItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 text-center max-w-2xl mx-auto">
                        <ShoppingBag className="w-16 h-16 text-gray-800 mb-6" />
                        <h2 className="text-3xl font-black text-white tracking-tight mb-4 uppercase">Your cart is empty</h2>
                        <p className="text-gray-400 text-lg mb-10">
                            Discover our latest collection and find the perfect match for your style.
                        </p>

                        <Link
                            to="/"
                            className="inline-flex items-center gap-3 bg-white text-black px-10 py-4 font-bold text-sm uppercase tracking-widest hover:bg-gray-200 transition-colors"
                        >
                            Start Exploring
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                ) : (
                    <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-start">
                        {/* Cart Items List */}
                        <div className="lg:col-span-8 space-y-0 border-t border-gray-800">
                            {cartItems.map((item) => (
                                <div
                                    key={`${item._id}-${item.selectedSize}`}
                                    className="group flex gap-4 sm:gap-8 py-8 border-b border-gray-800"
                                >
                                    {/* Product Image */}
                                    <div className="w-24 h-32 sm:w-32 sm:h-40 flex-shrink-0 bg-gray-900 p-2 border border-gray-800 flex items-center justify-center rounded-xl overflow-hidden">
                                        <Link to={`/product/${item._id}`}>
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="max-w-full max-h-full object-contain mix-blend-screen group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </Link>
                                    </div>

                                    {/* Details */}
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div>
                                            <div className="flex justify-between items-start gap-4">
                                                <div>
                                                    <h3 className="text-lg sm:text-2xl font-black text-white leading-none mb-2">
                                                        <Link to={`/product/${item._id}`} className="hover:underline">
                                                            {item.name}
                                                        </Link>
                                                    </h3>
                                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                                                        {item.category}
                                                    </p>
                                                </div>
                                                <button
                                                    onClick={() => setItemToDelete(item)}
                                                    className="p-2 text-gray-500 hover:text-white transition-colors"
                                                    title="Remove item"
                                                >
                                                    <X size={20} />
                                                </button>
                                            </div>

                                            {item.selectedSize && (
                                                <div className="mt-4">
                                                    <span className="text-xs font-bold text-gray-500 uppercase">Size: </span>
                                                    <span className="text-sm font-bold text-white">{item.selectedSize}</span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex items-end justify-between mt-6">
                                            {/* Quantity Controls */}
                                            <div className="flex items-center gap-3 border border-gray-800 p-1 bg-gray-900 rounded-lg">
                                                <button
                                                    onClick={() => dispatch(updateCartItemQuantity({ id: item._id, selectedSize: item.selectedSize, quantity: item.quantity - 1 }))}
                                                    disabled={item.quantity <= 1}
                                                    className="p-1 sm:p-2 text-gray-500 hover:text-white disabled:opacity-30 transition-colors"
                                                >
                                                    <Minus size={14} />
                                                </button>
                                                <span className="w-8 text-center font-bold text-white tabular-nums text-sm">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => dispatch(updateCartItemQuantity({ id: item._id, selectedSize: item.selectedSize, quantity: item.quantity + 1 }))}
                                                    className="p-1 sm:p-2 text-gray-500 hover:text-white transition-colors"
                                                >
                                                    <Plus size={14} />
                                                </button>
                                            </div>

                                            <div className="text-right">
                                                <p className="text-xl sm:text-2xl font-black text-white tracking-tighter">
                                                    ₹{(item.price * item.quantity).toLocaleString()}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-4 mt-12 lg:mt-0">
                            <div className="sticky top-28 bg-gray-900 p-8 border border-gray-800 rounded-2xl">
                                <h2 className="text-xl font-black text-white uppercase tracking-widest mb-8">Summary</h2>

                                <div className="space-y-6">
                                    <div className="flex justify-between text-sm">
                                        <span className="font-bold text-gray-400 uppercase tracking-wider">Subtotal</span>
                                        <span className="font-bold text-white">₹{totalPrice.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="font-bold text-gray-400 uppercase tracking-wider">Shipping</span>
                                        {shippingCost === 0 ? (
                                            <span className="font-bold text-white">Free</span>
                                        ) : (
                                            <span className="font-bold text-white">₹{shippingCost.toLocaleString()}</span>
                                        )}
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="font-bold text-gray-400 uppercase tracking-wider">Tax (5%)</span>
                                        <span className="font-bold text-white">₹{Math.floor(totalPrice * 0.05).toLocaleString()}</span>
                                    </div>

                                    <div className="pt-6 border-t border-gray-800">
                                        <div className="flex justify-between items-baseline mb-8">
                                            <span className="text-sm font-black text-white uppercase tracking-widest">Total</span>
                                            <span className="text-3xl font-black text-white tracking-tighter">
                                                ₹{Math.floor(finalTotal + totalPrice * 0.05).toLocaleString()}
                                            </span>
                                        </div>

                                        <button
                                            onClick={() => navigate('/place-order')}
                                            className="w-full bg-white text-black py-4 font-bold text-sm uppercase tracking-widest hover:bg-gray-200 transition-colors flex items-center justify-center gap-3 rounded-lg"
                                        >
                                            Checkout <ArrowRight size={18} />
                                        </button>
                                    </div>

                                    <div className="flex items-center justify-center gap-2 text-gray-500 text-xs font-bold uppercase tracking-widest mt-6">
                                        <ShieldCheck size={16} /> Secure Checkout
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            {/* Delete Modal */}
            <AnimatePresence>
                {itemToDelete && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                            onClick={() => setItemToDelete(null)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="relative bg-gray-900 w-full max-w-sm p-8 text-center border border-gray-800 rounded-2xl"
                        >
                            <h3 className="text-2xl font-black text-white uppercase tracking-widest mb-4">Remove Item</h3>
                            <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                                Are you sure you want to remove <span className="font-bold text-white">"{itemToDelete.name}"</span>?
                            </p>

                            <div className="flex gap-4">
                                <button
                                    onClick={() => setItemToDelete(null)}
                                    className="flex-1 py-3 border border-gray-800 rounded-lg font-bold text-xs uppercase tracking-widest text-white hover:bg-gray-800 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={confirmDelete}
                                    className="flex-1 py-3 bg-white text-black rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-gray-200 transition-colors"
                                >
                                    Confirm
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Cart;
