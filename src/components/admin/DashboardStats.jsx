import { useEffect, useState } from "react";
import { Activity, DollarSign, Package, Users, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import api from "../../utils/api";

export default function DashboardStats() {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalProducts: 0,
        totalRevenue: 0,
        activeUsers: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem("adminToken");
                const { data } = await api.get(
                    "/api/admin/stats",
                    { headers: { Authorization: `Bearer ${token}` } }
                );
                setStats(data);
            } catch (error) {
                console.error("Failed to fetch stats", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const statCards = [
        {
            label: "Total Revenue",
            value: `₹${stats.totalRevenue.toLocaleString()}`,
            change: "Potential Value",
            positive: true,
            icon: DollarSign,
            color: "bg-emerald-50 text-emerald-600",
        },
        {
            label: "Active Users",
            value: stats.activeUsers,
            change: `${stats.totalUsers} Registered`,
            positive: true,
            icon: Users,
            color: "bg-blue-50 text-blue-600",
        },
        {
            label: "Total Products",
            value: stats.totalProducts,
            change: "In Inventory",
            positive: true,
            icon: Package,
            color: "bg-purple-50 text-purple-600",
        },
        {
            label: "Users Banned",
            value: stats.totalUsers - stats.activeUsers,
            change: "Restricted",
            positive: false,
            icon: Activity, 
            color: "bg-amber-50 text-amber-600",
        },
    ];

    if (loading) return <div className="p-8 text-center text-neutral-400">Loading dashboard...</div>;

    return (
        <div className="space-y-8 animate-in fade-in duration-500 text-white">
            <div>
                <h2 className="text-3xl font-bold text-white">Dashboard Overview</h2>
                <p className="text-neutral-400 mt-1">Welcome back, here's what's happening today.</p>
            </div>

            {}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-neutral-900 p-6 rounded-2xl border border-neutral-800 shadow-sm hover:shadow-lg hover:border-neutral-700 transition-all"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-xl ${stat.color.replace('bg-', 'bg-opacity-20 bg-')}`}>
                                <stat.icon size={22} className={stat.color.split(' ')[1]} />
                            </div>
                            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${stat.positive ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
                                }`}>
                                {stat.change}
                            </span>
                        </div>
                        <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
                        <p className="text-sm text-neutral-400 mt-1">{stat.label}</p>
                    </motion.div>
                ))}
            </div>

            {}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {}
                <div className="lg:col-span-2 bg-neutral-900 p-8 rounded-3xl border border-neutral-800 shadow-sm">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-lg font-bold text-white">Revenue Analytics</h3>
                        <select className="bg-neutral-800 border-none text-neutral-300 text-sm font-medium rounded-lg px-3 py-2 outline-none">
                            <option>This Week</option>
                            <option>This Month</option>
                            <option>This Year</option>
                        </select>
                    </div>
                    <div className="h-64 flex items-end justify-between gap-2">
                        {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95].map((h, i) => (
                            <motion.div
                                key={i}
                                initial={{ height: 0 }}
                                animate={{ height: `${h}%` }}
                                transition={{ duration: 1, delay: i * 0.05 }}
                                className="w-full bg-primary/10 rounded-t-lg hover:bg-primary/20 transition-colors relative group"
                            >
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    {h}%
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-neutral-500 font-medium">
                        <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                        <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
                    </div>
                </div>

                {}
                <div className="bg-neutral-900 p-8 rounded-3xl border border-neutral-800 shadow-sm">
                    <h3 className="text-lg font-bold text-white mb-6">Recent Activity</h3>
                    <div className="space-y-6">
                        {[1, 2, 3, 4, 5].map((_, i) => (
                            <div key={i} className="flex gap-4 items-center">
                                <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center border border-neutral-700">
                                    <Activity size={16} className="text-neutral-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-white">New order placed</p>
                                    <p className="text-xs text-neutral-500">2 mins ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
