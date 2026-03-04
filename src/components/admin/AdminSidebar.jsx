import { LayoutDashboard, ShoppingBag, Users, Settings, LogOut, ChevronRight, Tag, Truck, X } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../Logo";

export default function AdminSidebar({ activeTab, setActiveTab, onLogout, isOpen, onClose }) {
    const menuItems = [
        { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
        { id: "products", label: "Products", icon: ShoppingBag },
        { id: "orders", label: "Orders", icon: Truck },
        { id: "categories", label: "Categories", icon: Tag },
        { id: "users", label: "Users", icon: Users },
    ];

    return (
        <div className={`w-64 h-screen bg-neutral-900 border-r border-neutral-800 flex flex-col fixed left-0 top-0 z-50 shadow-[4px_0_24px_rgba(0,0,0,0.5)] transition-transform duration-300 md:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
            {}
            <div className="flex items-center justify-between p-4 border-b border-neutral-800 h-20">
                <Link to="/" className="flex items-center justify-center flex-1">
                    <Logo className="h-10 text-white" />
                </Link>
                <button onClick={onClose} className="md:hidden p-2 text-neutral-400 hover:bg-neutral-800 rounded-lg">
                    <X size={20} />
                </button>
            </div>

            {}
            <nav className="flex-1 px-4 space-y-2 mt-4">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${activeTab === item.id ? "bg-white text-black shadow-lg shadow-white/10" : "text-neutral-400 hover:bg-neutral-800 hover:text-white"}`}
                    >
                        <item.icon size={20} className={activeTab === item.id ? "animate-pulse" : ""} />
                        <span className="font-bold tracking-wide uppercase text-xs">{item.label}</span>
                        {activeTab === item.id && (
                            <ChevronRight size={16} className="ml-auto opacity-50" />
                        )}
                    </button>
                ))}
            </nav>

            {}
            <div className="p-4 border-t border-neutral-800 space-y-2">
                <button
                    onClick={() => setActiveTab("settings")}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === "settings" ? "bg-neutral-800 text-white" : "text-neutral-400 hover:bg-neutral-800 hover:text-white"}`}
                >
                    <Settings size={20} />
                    <span className="font-bold tracking-wide uppercase text-xs">Settings</span>
                </button>

                <button
                    onClick={onLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all font-bold tracking-wide uppercase text-xs"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
}
