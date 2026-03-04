import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { 
    MapPin, 
    CreditCard, 
    ShoppingBag, 
    ChevronLeft, 
    Truck, 
    ShieldCheck, 
    CheckCircle2,
    Calendar,
    ArrowRight,
    Zap
} from 'lucide-react';
import toast from 'react-hot-toast';
import Header from '../components/Header';
import Footer from '../components/Footer';
import api from '../utils/api';
import { clearCart } from '../redux/slices/cartSlice';

const PlaceOrder = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { cartItems, totalPrice, totalQuantity } = useSelector((state) => state.cart);
    const { userInfo } = useSelector((state) => state.userAuth);

    const [shippingData, setShippingData] = useState({
        address: userInfo?.address || "",
        city: userInfo?.city || "",
        postalCode: userInfo?.postalCode || "",
        country: userInfo?.country || "India",
    });

    const [paymentMethod, setPaymentMethod] = useState("PhonePe");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (cartItems.length === 0) {
            navigate('/cart');
        }
    }, [cartItems, navigate]);

    const handleChange = (e) => {
        setShippingData({ ...shippingData, [e.target.name]: e.target.value });
    };

    const shippingPrice = totalPrice > 500 ? 0 : 20;
    const taxPrice = Number((0.05 * totalPrice).toFixed(2));
    const finalTotal = totalPrice + shippingPrice + taxPrice;

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        
        if (!shippingData.address || !shippingData.city || !shippingData.postalCode) {
            toast.error("Please fill all shipping details");
            return;
        }

        try {
            setLoading(true);
            const orderData = {
                orderItems: cartItems.map(item => ({
                    product: item._id,
                    name: item.name,
                    quantity: item.quantity,
                    image: item.image,
                    price: item.price,
                    selectedSize: item.selectedSize
                })),
                shippingAddress: shippingData,
                paymentMethod,
                itemsPrice: totalPrice,
                shippingPrice,
                taxPrice,
                totalAmount: finalTotal,
            };

            const { data } = await api.post('/api/orders', orderData);
            
            if (data.redirectUrl) {
                toast.loading("Redirecting to payment gateway...");
                window.location.href = data.redirectUrl;
            } else {
                toast.success("Order Placed Successfully!");
                dispatch(clearCart());
                navigate(`/payment/success/${data._id}`);
            }
            
        } catch (error) {
            toast.error(error.response?.data?.message || "Order placement failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 font-sans selection:bg-white selection:text-black">
            <Header />

            <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-32">
                <div className="flex items-center gap-4 mb-10 pb-6 border-b border-gray-800">
                    <button 
                        onClick={() => navigate('/cart')}
                        className="text-gray-400 hover:text-white transition-colors"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <div>
                        <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase">Checkout</h1>
                        <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mt-2">Step 2 of 2: Shipping & Payment</p>
                    </div>
                </div>

                <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-start">
                    <div className="lg:col-span-7 space-y-12">
                        
                        {/* Shipping */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <h3 className="text-xl font-black text-white uppercase tracking-widest">Shipping Address</h3>
                            </div>

                            <form className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-900 border border-gray-800 p-8 rounded-2xl">
                                <div className="md:col-span-2 space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Street Address</label>
                                    <input 
                                        type="text" 
                                        name="address"
                                        value={shippingData.address}
                                        onChange={handleChange}
                                        placeholder="123 Luxury Street"
                                        className="w-full px-4 py-3 bg-gray-950 border border-gray-800 focus:outline-none focus:border-white transition-colors font-medium text-white placeholder:text-gray-600 rounded-lg"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400">City</label>
                                    <input 
                                        type="text" 
                                        name="city"
                                        value={shippingData.city}
                                        onChange={handleChange}
                                        placeholder="Mumbai"
                                        className="w-full px-4 py-3 bg-gray-950 border border-gray-800 focus:outline-none focus:border-white transition-colors font-medium text-white placeholder:text-gray-600 rounded-lg"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Postal Code</label>
                                    <input 
                                        type="text" 
                                        name="postalCode"
                                        value={shippingData.postalCode}
                                        onChange={handleChange}
                                        placeholder="400001"
                                        className="w-full px-4 py-3 bg-gray-950 border border-gray-800 focus:outline-none focus:border-white transition-colors font-medium text-white placeholder:text-gray-600 rounded-lg"
                                    />
                                </div>
                            </form>
                        </div>

                        {/* Payment */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <h3 className="text-xl font-black text-white uppercase tracking-widest">Payment Method</h3>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {["PhonePe", "Cash On Delivery"].map(method => (
                                    <button
                                        key={method}
                                        onClick={() => setPaymentMethod(method)}
                                        className={`p-6 border-2 transition-colors text-left bg-gray-900 rounded-xl ${
                                            paymentMethod === method 
                                            ? 'border-white' 
                                            : 'border-gray-800 hover:border-gray-600'
                                        }`}
                                    >
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="text-white">
                                                {method === "Cash On Delivery" ? <Truck size={24} /> : <CreditCard size={24} />}
                                            </div>
                                            {paymentMethod === method && (
                                                <div className="w-4 h-4 rounded-full bg-white"></div>
                                            )}
                                        </div>
                                        <p className="font-black text-white uppercase tracking-widest text-sm">{method}</p>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                                            {method === "PhonePe" ? "UPI / Card / NetBanking" : "Pay when you receive"}
                                        </p>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-5 mt-12 lg:mt-0 lg:sticky lg:top-28">
                        <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl">
                            <h3 className="text-xl font-black text-white uppercase tracking-widest mb-8">Summary</h3>

                            <div className="space-y-4 pr-2 py-2">
                                {cartItems.map((item, idx) => (
                                    <div key={idx} className="flex gap-4">
                                        <div className="w-16 h-20 bg-gray-950 border border-gray-800 flex items-center justify-center p-1 rounded-md overflow-hidden">
                                            <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain mix-blend-screen" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-bold text-sm text-white leading-tight mb-1">{item.name}</h4>
                                            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">
                                                Qty: {item.quantity} • {item.selectedSize}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-black text-white">₹{(item.price * item.quantity).toLocaleString()}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 pt-8 border-t border-gray-800 space-y-4">
                                <div className="flex justify-between text-gray-400 text-sm font-bold uppercase tracking-wider">
                                    <span>Subtotal</span>
                                    <span className="text-white">₹{totalPrice.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-gray-400 text-sm font-bold uppercase tracking-wider">
                                    <span>Shipping</span>
                                    <span className="text-white">Free</span>
                                </div>
                                <div className="flex justify-between text-gray-400 text-sm font-bold uppercase tracking-wider">
                                    <span>Tax Estimate (5%)</span>
                                    <span className="text-white">₹{taxPrice.toLocaleString()}</span>
                                </div>
                                <div className="pt-6 border-t border-gray-800 flex justify-between items-baseline">
                                    <span className="text-sm font-black uppercase tracking-widest text-white">Total</span>
                                    <span className="text-4xl font-black tracking-tighter text-white">₹{finalTotal.toLocaleString()}</span>
                                </div>
                            </div>

                            <button
                                onClick={handlePlaceOrder}
                                disabled={loading}
                                className="w-full mt-8 bg-white text-black py-4 font-bold text-sm uppercase tracking-widest hover:bg-gray-200 transition-colors disabled:opacity-50 flex items-center justify-center gap-3 rounded-lg"
                            >
                                {loading ? "Processing..." : (
                                    <>Place Order <ArrowRight size={18} /></>
                                )}
                            </button>

                            <div className="mt-8 flex items-center justify-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-widest">
                                <ShieldCheck size={16} /> Secure Checkout
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default PlaceOrder;
