import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
    ChevronLeft, 
    Calendar, 
    CreditCard, 
    Truck, 
    MapPin, 
    ShieldCheck, 
    Package, 
    FileText,
    Clock,
    CheckCircle2,
    XCircle,
    ArrowRight,
    CornerUpLeft
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import api from '../utils/api';
import toast from 'react-hot-toast';

const OrderDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrderDetails = async () => {
            try {
                const { data } = await api.get(`/api/orders/${id}`);
                setOrder(data);
            } catch (error) {
                toast.error("Failed to load order details");
            } finally {
                setLoading(false);
            }
        };
        fetchOrderDetails();
    }, [id]);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-gray-950">
            <div className="w-8 h-8 border-2 border-gray-800 border-t-white rounded-full animate-spin" />
        </div>
    );

    if (!order) return <div className="text-center py-40 uppercase tracking-widest font-black text-white">Order not found</div>;

    const steps = [
        { label: 'Placed', icon: Clock, completed: true, status: 'pending' },
        { label: 'Processing', icon: Package, completed: ['processing', 'shipped', 'delivered'].includes((order.orderStatus || '').toLowerCase()), status: 'processing' },
        { label: 'Shipped', icon: Truck, completed: ['shipped', 'delivered'].includes((order.orderStatus || '').toLowerCase()), status: 'shipped' },
        { label: 'Delivered', icon: CheckCircle2, completed: (order.orderStatus || '').toLowerCase() === 'delivered', status: 'delivered' }
    ];

    return (
        <div className="min-h-screen bg-gray-950 font-sans selection:bg-white selection:text-black">
            <Header />

            <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-32">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-gray-800 pb-8">
                    <div className="flex items-center gap-6">
                        <button 
                            onClick={() => navigate('/my-orders')}
                            className="p-3 border border-gray-800 bg-gray-900 text-white hover:bg-gray-800 transition-colors rounded-lg"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <div>
                            <h1 className="text-3xl md:text-4xl font-black text-white tracking-tighter uppercase">Order #{order._id.slice(-8).toUpperCase()}</h1>
                            <div className="flex items-center gap-3 mt-2">
                                <span className="flex items-center gap-1.5 text-gray-400 text-xs font-bold uppercase tracking-widest">
                                    <Calendar size={14} />
                                    {new Date(order.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                                </span>
                                <span className="w-1 h-1 bg-gray-600 rounded-full" />
                                <span className="px-3 py-1 border border-white text-[10px] font-black uppercase tracking-widest text-white rounded-full">
                                    {order.orderStatus || 'Pending'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="flex items-center gap-2 px-6 py-3 border border-gray-800 bg-gray-900 text-white font-bold text-xs uppercase tracking-widest hover:bg-gray-800 transition-colors rounded-lg">
                            <FileText size={16} /> Invoice
                        </button>
                        {order.orderStatus !== 'cancelled' && order.orderStatus !== 'delivered' && (
                            <button className="flex items-center gap-2 px-6 py-3 border border-red-900 bg-red-950/30 text-red-500 font-bold text-xs uppercase tracking-widest hover:bg-red-900/50 transition-colors rounded-lg">
                                <XCircle size={16} /> Cancel
                            </button>
                        )}
                    </div>
                </div>

                <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-start">
                    {/* Main Timeline and Items */}
                    <div className="lg:col-span-8 space-y-12">
                        
                        {order.orderStatus !== 'cancelled' && (
                        <div className="bg-gray-900 border border-gray-800 p-8 md:p-12 relative rounded-2xl">
                            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-10">Order Status</h3>
                            <div className="flex justify-between relative">
                                <div className="absolute top-6 left-[10%] right-[10%] h-0.5 bg-gray-800 z-0">
                                    <div 
                                        className="h-full bg-white transition-all duration-1000"
                                        style={{ width: `${(steps.filter(s => s.completed).length - 1) * 33.33}%` }}
                                    />
                                </div>

                                {steps.map((step, idx) => {
                                    const Icon = step.icon;
                                    return (
                                        <div key={idx} className="relative z-10 flex flex-col items-center gap-6">
                                            <div className={`w-12 h-12 flex items-center justify-center transition-all duration-500 bg-gray-900 rounded-full ${
                                                step.completed 
                                                ? 'border-2 border-white text-white' 
                                                : 'border border-gray-800 text-gray-600'
                                            }`}>
                                                <Icon size={20} strokeWidth={step.completed ? 3 : 2} />
                                            </div>
                                            <div className="text-center">
                                                <p className={`text-[10px] font-black uppercase tracking-widest ${step.completed ? 'text-white' : 'text-gray-500'}`}>
                                                    {step.label}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                        )}

                        {/* Items */}
                        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
                            <div className="p-8 border-b border-gray-800 flex items-center justify-between">
                                <h3 className="text-xl font-black text-white uppercase tracking-widest flex items-center gap-3">
                                    <Package className="text-white" /> Line Items
                                </h3>
                                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                                    {order.orderItems.length} Products
                                </span>
                            </div>
                            <div className="divide-y divide-gray-800">
                                {order.orderItems.map((item, i) => (
                                    <div key={i} className="p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 group hover:bg-gray-800 transition-colors">
                                        <div className="w-24 h-32 bg-gray-950 flex items-center justify-center p-2 border border-gray-800 flex-shrink-0 rounded-lg overflow-hidden">
                                            <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain mix-blend-screen group-hover:scale-105 transition-transform duration-500" />
                                        </div>
                                        <div className="flex-1 w-full flex flex-col md:flex-row md:items-center justify-between gap-6">
                                            <div>
                                                <h4 className="text-base font-bold text-white group-hover:underline transition-all">{item.name}</h4>
                                                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-2 flex items-center gap-4">
                                                    <span>Size: {item.selectedSize}</span>
                                                    <span>Qty: {item.quantity}</span>
                                                </p>
                                            </div>
                                            <div className="text-left md:text-right">
                                                <p className="text-xl font-black text-white">₹{(item.price || 0).toLocaleString()}</p>
                                            </div>
                                        </div>
                                        <div className="w-full md:w-auto flex flex-row md:flex-col gap-4">
                                            <Link to={`/product/${item.product}`} className="flex-1 text-center py-3 px-6 border border-gray-600 text-white font-bold text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-colors rounded-lg">
                                                View Product
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            
                            <div className="bg-gray-950 p-8 space-y-4 border-t border-gray-800">
                                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-400">
                                    <span>Subtotal</span>
                                    <span className="text-white">₹{(order.itemsPrice || 0).toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-400">
                                    <span>Shipping</span>
                                    <span className="text-white">₹{(order.shippingPrice || 0).toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-400">
                                    <span>Tax Amount (5%)</span>
                                    <span className="text-white">₹{(order.taxPrice || 0).toLocaleString()}</span>
                                </div>
                                <div className="pt-6 mt-2 border-t border-gray-800 flex justify-between items-baseline">
                                    <span className="text-sm font-black text-white uppercase tracking-widest">Amount Paid</span>
                                    <span className="text-3xl lg:text-4xl font-black text-white tracking-tighter">₹{(order.totalAmount || 0).toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Details */}
                    <div className="lg:col-span-4 space-y-8 mt-12 lg:mt-0">
                        {/* Delivery Info */}
                        <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl">
                            <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-3 mb-8">
                                <MapPin className="text-white" /> Delivery Address
                            </h3>
                            <div className="space-y-2">
                                <p className="font-bold text-white uppercase tracking-widest text-xs">{order.user.name}</p>
                                <p className="text-gray-400 text-xs font-medium leading-loose uppercase tracking-widest">
                                    {order.shippingAddress.address}<br />
                                    {order.shippingAddress.city}, {order.shippingAddress.postalCode}<br />
                                    {order.shippingAddress.country}
                                </p>
                            </div>
                        </div>

                        {/* Payment Info */}
                        <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl">
                            <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-3 mb-8">
                                <CreditCard className="text-white" /> Payment Status
                            </h3>
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-8 border border-gray-800 bg-gray-950 flex items-center justify-center text-[8px] font-black uppercase tracking-widest text-white rounded">
                                        {order.paymentMethod === 'PhonePe' ? 'UPI' : 'COD'}
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-widest text-white">{order.paymentMethod}</p>
                                    </div>
                                </div>
                                <div className={`flex items-center gap-3 p-4 border rounded-lg text-[10px] font-black uppercase tracking-widest ${
                                    order.paymentStatus === 'paid' ? 'border-gray-600 text-white bg-gray-800' : 'border-red-900 text-red-500 bg-red-950/30'
                                }`}>
                                    {order.paymentStatus === 'paid' ? <ShieldCheck size={14} /> : <XCircle size={14} />}
                                    {order.paymentStatus === 'paid' ? `Paid • ${new Date(order.createdAt).toLocaleDateString()}` : 'Payment Pending'}
                                </div>
                            </div>
                        </div>

                        {/* Support */}
                        <div className="bg-black text-white border border-gray-800 p-8 rounded-2xl group overflow-hidden relative">
                            <div className="absolute -top-4 -right-4 text-white/5 group-hover:scale-110 transition-transform duration-700">
                                <ShieldCheck size={120} />
                            </div>
                            <h3 className="text-sm font-black uppercase tracking-widest mb-4 relative z-10">Need Help?</h3>
                            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest leading-loose mb-8 relative z-10">
                                Contact our luxury concierge for support regarding this order.
                            </p>
                            <button className="w-full py-4 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-gray-200 transition-colors rounded-lg relative z-10">
                                Contact Support
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default OrderDetails;
