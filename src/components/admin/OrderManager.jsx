import { useState, useEffect } from "react";
import api from "../../utils/api";
import { Search, Filter, ChevronLeft, ChevronRight, Eye, Truck, CheckCircle, XCircle, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import GlobalLoading from "../GlobalLoading";

export default function OrderManager() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [updatingStatus, setUpdatingStatus] = useState(false);

    
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const { data } = await api.get("/api/orders/admin/all");
            setOrders(data);
        } catch (error) {
            console.error("Error fetching orders:", error);
            toast.error("Failed to fetch orders");
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (orderId, newStatus) => {
        setUpdatingStatus(true);
        try {
            await api.put(
                `/api/orders/admin/${orderId}/status`,
                { status: newStatus }
            );

            
            setOrders(prev => prev.map(order =>
                order._id === orderId ? { ...order, orderStatus: newStatus } : order
            ));

            if (selectedOrder && selectedOrder._id === orderId) {
                setSelectedOrder(prev => ({ ...prev, orderStatus: newStatus }));
            }

            toast.success(`Order marked as ${newStatus}`);
        } catch (error) {
            console.error(error);
            toast.error("Failed to update status");
        } finally {
            setUpdatingStatus(false);
        }
    };

    
    const filteredOrders = orders.filter(order => {
        const matchesSearch = order._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.user?.name?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === "all" || order.orderStatus === statusFilter;
        return matchesSearch && matchesStatus;
    });

    
    const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
    const paginatedOrders = filteredOrders.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const getStatusColor = (status) => {
        switch (status) {
            case "delivered": return "bg-green-100 text-green-700 border-green-200";
            case "shipped": return "bg-purple-100 text-purple-700 border-purple-200";
            case "processing": return "bg-blue-100 text-blue-700 border-blue-200";
            case "cancelled": return "bg-red-100 text-red-700 border-red-200";
            default: return "bg-amber-100 text-amber-700 border-amber-200";
        }
    };

    return (
        <div className="space-y-6 text-white">
            {}
            <GlobalLoading isLoading={loading && orders.length === 0} message="Fetching Orders..." />

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-white mb-1">Order Management</h2>
                    <p className="text-neutral-400 text-sm">Track and manage customer orders.</p>
                </div>

                <div className="flex gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search Order ID or User..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-white transition-all"
                        />
                    </div>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-white transition-all"
                    >
                        <option value="all">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                </div>
            </div>

            {}
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-neutral-800/50 border-b border-neutral-800 text-neutral-400 uppercase tracking-widest font-bold text-xs">
                            <tr>
                                <th className="px-6 py-4">Order ID</th>
                                <th className="px-6 py-4">Customer</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Total</th>
                                <th className="px-6 py-4">Payment</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-800/50">
                            {paginatedOrders.map((order) => (
                                <tr key={order._id} className="hover:bg-neutral-800/50 transition-colors group border-b border-neutral-800/50">
                                    <td className="px-6 py-4 font-mono font-bold text-neutral-400">
                                        #{order._id.slice(-6).toUpperCase()}
                                    </td>
                                    <td className="px-6 py-4 font-bold text-white">
                                        {order.user?.name || "Unknown"}
                                    </td>
                                    <td className="px-6 py-4 text-neutral-500">
                                        {new Date(order.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 font-bold text-white">
                                        ₹{order.totalAmount.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest border ${order.paymentStatus === 'paid' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                                            }`}>
                                            {order.paymentStatus}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase border ${getStatusColor(order.orderStatus)}
                                            ${order.orderStatus === 'delivered' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                                order.orderStatus === 'shipped' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' :
                                                order.orderStatus === 'processing' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                                                order.orderStatus === 'cancelled' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                                'bg-amber-500/10 text-amber-400 border-amber-500/20'}
                                        `}>
                                            {order.orderStatus}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => setSelectedOrder(order)}
                                            className="p-2 hover:bg-neutral-800 rounded-lg text-neutral-500 hover:text-white transition-colors"
                                        >
                                            <Eye className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {}
                {!loading && paginatedOrders.length === 0 && (
                    <div className="p-10 text-center text-neutral-500">
                        No orders found matching your criteria.
                    </div>
                )}
            </div>

            {}
            {totalPages > 1 && (
                <div className="flex justify-end items-center gap-2">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(p => p - 1)}
                        className="p-2 border border-neutral-800 rounded-lg disabled:opacity-50 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-bold text-neutral-400">
                        Page {currentPage} of {totalPages}
                    </span>
                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(p => p + 1)}
                        className="p-2 border border-neutral-800 rounded-lg disabled:opacity-50 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            )}

            {}
            <AnimatePresence>
                {selectedOrder && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedOrder(null)}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            onClick={e => e.stopPropagation()}
                            className="bg-neutral-950 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl border border-neutral-800"
                        >
                            <div className="p-6 border-b border-neutral-800 flex justify-between items-center bg-neutral-900/50">
                                <div>
                                    <h3 className="text-lg font-bold text-white">Order Details</h3>
                                    <p className="text-sm text-neutral-500 font-mono">ID: #{selectedOrder._id}</p>
                                </div>
                                <button onClick={() => setSelectedOrder(null)} className="p-2 hover:bg-neutral-800 rounded-full text-neutral-500 hover:text-white transition-colors">
                                    <XCircle className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="p-6 space-y-6">
                                {}
                                <div className="bg-neutral-900 p-4 rounded-xl border border-neutral-800">
                                    <p className="text-xs font-bold tracking-widest text-neutral-500 uppercase mb-3">Update Status</p>
                                    <div className="flex flex-wrap gap-2">
                                        {['processing', 'shipped', 'delivered', 'cancelled'].map(status => (
                                            <button
                                                key={status}
                                                disabled={selectedOrder.orderStatus === status || updatingStatus}
                                                onClick={() => handleUpdateStatus(selectedOrder._id, status)}
                                                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all border ${selectedOrder.orderStatus === status
                                                    ? "bg-white text-black border-white shadow-lg shadow-white/10"
                                                    : "bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-indigo-500/50 hover:text-indigo-400"
                                                    }`}
                                            >
                                                {status}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <p className="text-xs font-bold tracking-widest text-neutral-500 uppercase mb-1">Shipping Address</p>
                                        <div className="text-sm text-neutral-300">
                                            <p className="font-bold text-white">{selectedOrder.user?.name}</p>
                                            <p>{selectedOrder.shippingAddress.address}</p>
                                            <p>{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.postalCode}</p>
                                            <p>{selectedOrder.shippingAddress.country}</p>
                                            <p className="mt-1 text-neutral-500">{selectedOrder.shippingAddress.phone}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold tracking-widest text-neutral-500 uppercase mb-1">Payment Info</p>
                                        <div className="text-sm text-neutral-300 space-y-1">
                                            <p className="flex justify-between items-center"><span className="text-neutral-500">Method:</span> <span className="font-bold text-white uppercase tracking-widest">{selectedOrder.paymentMethod}</span></p>
                                            <p className="flex justify-between items-center mt-1">
                                                <span className="text-neutral-500">Status:</span>
                                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase border ${selectedOrder.paymentStatus === 'paid' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}`}>
                                                    {selectedOrder.paymentStatus}
                                                </span>
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-xs font-bold tracking-widest text-neutral-500 uppercase mb-3">Order Items</p>
                                    <div className="space-y-3">
                                        {selectedOrder.orderItems.map((item, i) => (
                                            <div key={i} className="flex items-center gap-4 p-3 bg-neutral-900 rounded-xl border border-neutral-800">
                                                <img src={item.image} alt="" className="w-12 h-12 rounded-lg object-cover bg-neutral-800" />
                                                <div className="flex-1">
                                                    <p className="font-bold text-sm text-white">{item.name}</p>
                                                    <p className="text-xs text-neutral-500">Qty: <span className="text-neutral-300">{item.qty}</span> × ₹{item.price.toLocaleString()}</p>
                                                </div>
                                                <p className="font-bold text-white">₹{(item.qty * item.price).toLocaleString()}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 bg-neutral-900/50 border-t border-neutral-800 flex justify-between items-center">
                                <span className="font-bold tracking-widest uppercase text-xs text-neutral-500">Total Amount</span>
                                <span className="text-3xl font-black text-white tracking-tight">₹{selectedOrder.totalAmount.toLocaleString()}</span>
                            </div>

                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
