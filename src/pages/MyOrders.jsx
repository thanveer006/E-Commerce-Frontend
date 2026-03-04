import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
    Search, 
    Filter, 
    ChevronRight, 
    Box, 
    Truck, 
    CheckCircle2, 
    XCircle, 
    ArrowRight,
    ShoppingBag,
    History,
    Calendar,
    ArrowLeft
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import api from '../utils/api';
import toast from 'react-hot-toast';

const MyOrders = () => {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const { data } = await api.get('/api/orders/mine');
                setOrders(data);
            } catch (error) {
                toast.error("Failed to load your orders");
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const filteredOrders = orders
        .filter(order => {
            if (filter === 'all') return true;
            return (order.orderStatus || '').toLowerCase() === filter.toLowerCase();
        })
        .filter(order => 
            order._id.toLowerCase().includes(search.toLowerCase()) ||
            order.orderItems.some(item => item.name.toLowerCase().includes(search.toLowerCase()))
        );

    const getStatusIcon = (status) => {
        if (!status) return <Box size={14} />;
        switch (status.toLowerCase()) {
            case 'pending': return <Box size={14} />;
            case 'delivered': return <CheckCircle2 size={14} />;
            case 'shipped': return <Truck size={14} />;
            case 'cancelled': return <XCircle size={14} />;
            default: return <Box size={14} />;
        }
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-gray-950">
            <div className="w-8 h-8 border-2 border-gray-800 border-t-white rounded-full animate-spin" />
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-950 font-sans selection:bg-white selection:text-black">
            <Header />

            <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-32">
                
                <div className="mb-12 border-b border-gray-800 pb-8 flex items-end justify-between">
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={() => navigate('/')}
                            className="p-3 border border-gray-800 text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors"
                        >
                            <ArrowLeft size={20} />
                        </button>
                        <div>
                             <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase mb-2">My Orders</h1>
                             <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Track, manage and view your previous purchases</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 border border-gray-800 mb-12 rounded-2xl overflow-hidden">
                    <div className="bg-gray-900 p-8 border-r border-b lg:border-b-0 border-gray-800">
                        <div className="flex items-center gap-3 mb-4 text-white">
                            <ShoppingBag size={18} />
                            <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Total Orders</span>
                        </div>
                        <h3 className="text-3xl font-black text-white">{orders.length}</h3>
                    </div>
                    <div className="bg-gray-900 p-8 border-b lg:border-b-0 lg:border-r border-gray-800">
                        <div className="flex items-center gap-3 mb-4 text-white">
                            <Box size={18} />
                            <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Active</span>
                        </div>
                        <h3 className="text-3xl font-black text-white">
                            {orders.filter(o => !['delivered', 'cancelled'].includes((o.orderStatus || '').toLowerCase())).length}
                        </h3>
                    </div>
                    <div className="bg-gray-900 p-8 border-r lg:border-b-0 border-gray-800">
                        <div className="flex items-center gap-3 mb-4 text-white">
                            <CheckCircle2 size={18} />
                            <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Completed</span>
                        </div>
                        <h3 className="text-3xl font-black text-white">
                            {orders.filter(o => (o.orderStatus || '').toLowerCase() === 'delivered').length}
                        </h3>
                    </div>
                    <div className="bg-gray-900 p-8">
                        <div className="flex items-center gap-3 mb-4 text-white">
                            <History size={18} />
                            <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Total Spent</span>
                        </div>
                        <h3 className="text-3xl font-black text-white">
                            ₹{orders.reduce((acc, o) => acc + (o.paymentStatus === 'paid' ? (o.totalAmount || 0) : 0), 0).toLocaleString()}
                        </h3>
                    </div>
                </div>

                {/* Filters & Search */}
                <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
                    <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                        {['all', 'pending', 'shipped', 'delivered', 'cancelled'].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-6 py-3 text-[10px] font-bold uppercase tracking-widest transition-colors rounded-full ${
                                    filter === f 
                                    ? 'bg-white text-black' 
                                    : 'bg-gray-900 border text-gray-400 border-gray-800 hover:bg-gray-800'
                                }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input 
                            type="text"
                            placeholder="Search orders or items..."
                            className="w-full pl-12 pr-4 py-3 bg-gray-900 border border-gray-800 focus:outline-none focus:border-white transition-colors font-medium text-white placeholder:text-gray-600 rounded-lg"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {filteredOrders.length === 0 ? (
                    <div className="bg-gray-900 border border-gray-800 rounded-2xl py-32 flex flex-col items-center justify-center text-center">
                        <History size={48} className="text-gray-600 mb-6" />
                        <h3 className="text-2xl font-black text-white uppercase tracking-widest">No orders found</h3>
                        <p className="text-gray-400 font-bold text-xs uppercase tracking-widest mt-2">Try adjusting your filters or start shopping</p>
                        <Link to="/" className="mt-8 px-10 py-4 bg-white text-black rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-gray-200 transition-colors">
                            Browse Collection
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {filteredOrders.map((order, idx) => (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                key={order._id}
                                className="group relative bg-gray-900 border border-gray-800 rounded-2xl transition-colors duration-500 overflow-hidden"
                            >
                                <div className="p-6 md:p-8">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-gray-800">
                                        <div className="flex flex-wrap gap-8 md:gap-12">
                                            <div>
                                                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Order Placed</p>
                                                <p className="text-sm font-black text-white flex items-center gap-1.5 uppercase tracking-widest">
                                                    <Calendar size={14} className="text-gray-500" />
                                                    {new Date(order.createdAt).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Order #</p>
                                                <p className="text-sm font-black text-white uppercase tracking-widest truncate max-w-[120px]">{order._id.slice(-8)}</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Total Amount</p>
                                                <p className="text-sm font-black text-white">₹{(order.totalAmount || 0).toLocaleString()}</p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <div className="px-4 py-2 border border-white text-[10px] font-black uppercase tracking-widest flex items-center gap-2 text-white rounded-full">
                                                {getStatusIcon(order.orderStatus || 'pending')}
                                                {order.orderStatus || 'pending'}
                                            </div>
                                            <Link 
                                                to={`/order/${order._id}`}
                                                className="p-3 bg-gray-950 border border-gray-800 text-white rounded-lg hover:bg-white hover:text-black transition-colors"
                                            >
                                                <ChevronRight size={20} />
                                            </Link>
                                        </div>
                                    </div>

                                    <div className="pt-6 flex flex-col md:flex-row items-end justify-between gap-8">
                                        <div className="flex-1 flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                                            {order.orderItems.map((item, i) => (
                                                <div key={i} className="relative group/img flex-shrink-0">
                                                    <div className="w-24 h-28 bg-gray-950 border border-gray-800 rounded-lg overflow-hidden flex items-center justify-center p-2">
                                                        <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain mix-blend-screen group-hover/img:scale-105 transition-transform duration-500" />
                                                    </div>
                                                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-white text-black rounded-full text-[10px] font-bold flex items-center justify-center shadow-lg">
                                                        {item.quantity}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="w-full md:w-auto">
                                             <Link 
                                                to={`/order/${order._id}`}
                                                className="block w-full text-center px-10 py-4 bg-white text-black rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-gray-200 transition-colors"
                                            >
                                                View Details
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default MyOrders;
