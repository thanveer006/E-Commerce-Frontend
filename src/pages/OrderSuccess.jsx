import React, { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { 
    CheckCircle2, 
    ShoppingBag, 
    ArrowRight, 
    Download, 
    Share2, 
    Star,
    Truck,
    ShieldCheck
} from "lucide-react";
import Lottie from "lottie-react";
import confettiAnimation from "../assets/confetti.json"; 
import Header from "../components/Header";
import Footer from "../components/Footer";
import api from "../utils/api";

const OrderSuccess = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const orderId = searchParams.get("orderId");
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const verifyPayment = async () => {
            if (!orderId) {
                navigate("/");
                return;
            }
            try {
                const { data } = await api.get(`/api/orders/${orderId}`);
                setOrder(data);
            } catch (error) {
                console.error("Order verification failed", error);
            } finally {
                setLoading(false);
            }
        };

        verifyPayment();
    }, [orderId, navigate]);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="w-8 h-8 border-2 border-gray-200 border-t-black rounded-full animate-spin" />
        </div>
    );

    return (
        <div className="min-h-screen bg-white relative overflow-hidden selection:bg-black selection:text-white">
            <Header />

            <main className="max-w-4xl mx-auto px-4 pt-40 pb-32 relative z-10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-20 grayscale">
                    <Lottie animationData={confettiAnimation} loop={false} />
                </div>

                <div className="bg-white border border-gray-200 p-8 md:p-16 text-center">
                    <div className="mx-auto w-16 h-16 flex items-center justify-center mb-8 border-2 border-black rounded-none">
                        <CheckCircle2 size={32} className="text-black" />
                    </div>

                    <h1 className="text-4xl md:text-5xl font-black text-black tracking-tighter uppercase leading-none mb-4">
                        Order <br /> Confirmed.
                    </h1>
                    
                    <p className="text-gray-500 text-sm font-bold uppercase tracking-widest max-w-lg mx-auto mb-16 leading-relaxed">
                        Thank you. Your order <span className="text-black">#{orderId?.slice(-8).toUpperCase()}</span> has been placed.
                    </p>

                    <div className="grid md:grid-cols-3 gap-6 mb-16 border-t border-b border-gray-200 py-12">
                        <div className="text-center">
                            <Truck className="mx-auto mb-4 text-black" size={24} />
                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Status</p>
                            <p className="text-sm font-black text-black uppercase tracking-widest">Processing</p>
                        </div>
                        <div className="text-center">
                            <ShieldCheck className="mx-auto mb-4 text-black" size={24} />
                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Payment</p>
                            <p className="text-sm font-black text-black uppercase tracking-widest">Secured</p>
                        </div>
                        <div className="text-center">
                            <ArrowRight className="mx-auto mb-4 text-black" size={24} />
                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Estimated</p>
                            <p className="text-sm font-black text-black uppercase tracking-widest">3-5 Days</p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link 
                            to={`/order/${orderId}`}
                            className="px-10 py-5 bg-black text-white font-bold text-xs uppercase tracking-widest transition-colors hover:bg-gray-900"
                        >
                            View Order Details
                        </Link>
                        <Link 
                            to="/"
                            className="px-10 py-5 bg-white text-black border border-black font-bold text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors flex items-center justify-center gap-2"
                        >
                            Continue Shopping <ShoppingBag size={16} />
                        </Link>
                    </div>

                    <div className="mt-20 pt-12 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex items-center gap-4 text-left">
                            <div className="w-12 h-12 flex items-center justify-center text-black border border-gray-200">
                                <Share2 size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-black uppercase tracking-widest text-black mb-1">Share your style</p>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Tag us on socials for 10% off</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6">
                            <button className="text-gray-500 hover:text-black transition-colors"><Download size={20} /></button>
                            <button className="text-gray-500 hover:text-black transition-colors font-bold text-xs uppercase tracking-widest">Need Help?</button>
                        </div>
                    </div>
                </div>

                <div className="mt-16 text-center">
                    <div className="flex items-center justify-center gap-2 text-black mb-4 px-4 py-3 border border-gray-200 w-fit mx-auto cursor-pointer hover:bg-gray-50 transition-colors">
                        <Star size={16} fill="currentColor" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Rate Your Experience</span>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default OrderSuccess;
