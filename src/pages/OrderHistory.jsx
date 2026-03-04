import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { Package, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const OrderHistory = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const { data } = await api.get('/api/orders/my-orders');
                setOrders(data);
            } catch (error) {
                toast.error("Failed to load your orders");
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="w-8 h-8 border-2 border-gray-200 border-t-black rounded-full animate-spin" />
        </div>
    );

    return (
        <div className="min-h-screen bg-white">
            <Header />
            <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-32">
                <div className="mb-12 border-b border-gray-200 pb-8 flex items-end justify-between">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-black text-black tracking-tighter uppercase mb-2">Order History</h1>
                        <p className="text-gray-500 font-bold text-xs uppercase tracking-widest">Track and review your past purchases</p>
                    </div>
                </div>

                {orders.length === 0 ? (
                    <div className="text-center py-24 border border-gray-200 bg-gray-50">
                        <Package size={48} className="mx-auto text-gray-300 mb-6" />
                        <p className="text-gray-500 font-bold text-sm uppercase tracking-widest mb-6">No orders found.</p>
                        <Link to="/" className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white font-bold text-xs uppercase tracking-widest hover:bg-gray-900 transition-colors">
                            Start Shopping <ArrowRight size={16} />
                        </Link>
                    </div>
                ) : (
                    <div className="border-t border-gray-200">
                        {orders.map((order) => (
                            <div key={order._id} className="py-8 border-b border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-6 group">
                                <div className="space-y-4 flex-1">
                                    <div className="flex items-center gap-4">
                                        <p className="font-black text-black text-lg">#{order._id.slice(-8).toUpperCase()}</p>
                                        <span className="px-3 py-1 bg-gray-100 text-black text-[10px] font-bold uppercase tracking-widest">
                                            {order.orderStatus || 'Processing'}
                                        </span>
                                    </div>
                                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest text-[10px]">
                                        Placed on: <span className="text-black">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                    </p>
                                    <div className="pt-2">
                                        <p className="text-sm font-bold text-gray-600 leading-relaxed max-w-xl">
                                            Items: {order.orderItems.map(item => item.name).join(', ')}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-col md:items-end gap-6 border-t md:border-t-0 border-gray-100 pt-6 md:pt-0">
                                    <div className="text-left md:text-right">
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Total</p>
                                        <p className="text-2xl font-black text-black">₹{(order.totalAmount || 0).toLocaleString()}</p>
                                    </div>
                                    <Link 
                                        to={`/order/${order._id}`} 
                                        className="inline-flex items-center justify-center px-6 py-3 border border-black text-black font-bold text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
                                    >
                                        Details
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default OrderHistory;
