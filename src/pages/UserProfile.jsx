import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { 
    User, 
    MapPin, 
    Camera, 
    ShieldCheck, 
    Zap, 
    Settings, 
    Bell,
    LogOut,
    ChevronRight,
    Edit3,
    Check
} from "lucide-react";
import { logout, updateUser } from "../redux/slices/userAuthSlice";
import toast from "react-hot-toast";
import api from "../utils/api";
import Header from "../components/Header";
import Footer from "../components/Footer";

const UserProfile = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.userAuth);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || "",
        email: user?.email || "",
        phone: user?.phone || "",
        address: user?.address || "",
    });
    const [loading, setLoading] = useState(false);

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const { data } = await api.put("/api/users/profile", formData);
            dispatch(updateUser(data));
            setIsEditing(false);
            toast.success("Profile updated successfully");
        } catch (error) {
            toast.error(error.response?.data?.message || "Update failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 flex flex-col font-sans selection:bg-white selection:text-black">
            <Header />

            <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 w-full">
                <div className="grid lg:grid-cols-12 gap-12 items-start">
                    
                    {/* Sidebar / Overview */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-gray-900 border border-gray-800 p-8 text-center relative overflow-hidden rounded-2xl">
                            <div className="relative mt-4">
                                <div className="w-32 h-32 bg-gray-950 mx-auto overflow-hidden border border-gray-800 rounded-full group">
                                    {user?.avatar ? (
                                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-600">
                                            <User size={48} />
                                        </div>
                                    )}
                                    <button className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                                        <Camera size={24} />
                                    </button>
                                </div>
                                <div className="absolute bottom-0 right-1/2 translate-x-12 p-2 bg-white text-black border-2 border-gray-950 rounded-full">
                                    <ShieldCheck size={16} />
                                </div>
                            </div>

                            <div className="mt-6">
                                <h3 className="text-2xl font-black text-white tracking-tight">{user?.name}</h3>
                                <p className="text-gray-400 font-bold text-xs uppercase tracking-widest mt-2">{user?.email}</p>
                            </div>

                            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-gray-800 pt-8">
                                <div className="text-center">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Orders</p>
                                    <p className="text-2xl font-black text-white">12</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Spent</p>
                                    <p className="text-2xl font-black text-white">₹8.4k</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-900 border border-gray-800 divide-y divide-gray-800 rounded-2xl overflow-hidden">
                            {[
                                { icon: Settings, label: "Account Settings", active: true },
                                { icon: Bell, label: "Notifications" },
                                { icon: MapPin, label: "Addresses" },
                                { icon: LogOut, label: "Logout", color: "text-red-600 hover:text-red-700", action: () => dispatch(logout()) }
                            ].map((item, idx) => (
                                <button 
                                    key={idx}
                                    onClick={item.action}
                                    className={`w-full flex items-center justify-between p-6 transition-colors ${
                                        item.active ? 'bg-gray-800 text-white border-l-4 border-l-white' : 'hover:bg-gray-800 text-gray-400 border-l-4 border-l-transparent'
                                    }`}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`${item.active ? 'text-white' : 'text-gray-500'}`}>
                                            <item.icon size={20} />
                                        </div>
                                        <span className={`font-bold text-xs uppercase tracking-widest ${item.color || ''}`}>{item.label}</span>
                                    </div>
                                    <ChevronRight size={16} className={`${item.active ? 'text-white' : 'text-gray-600'}`} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-8 space-y-8">
                        <div className="bg-gray-900 border border-gray-800 p-8 md:p-12 relative rounded-2xl">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 border-b border-gray-800 pb-8">
                                <div>
                                    <h2 className="text-3xl font-black text-white tracking-tighter uppercase mb-2">Personal Details</h2>
                                    <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Manage your info and security</p>
                                </div>
                                {!isEditing ? (
                                    <button 
                                        onClick={() => setIsEditing(true)}
                                        className="px-6 py-3 border border-gray-600 text-white flex items-center gap-2 font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-colors rounded-lg"
                                    >
                                        <Edit3 size={16} /> Edit Profile
                                    </button>
                                ) : (
                                    <div className="flex gap-3">
                                        <button 
                                            onClick={() => setIsEditing(false)}
                                            className="px-6 py-3 border border-gray-800 text-gray-400 font-bold text-xs uppercase tracking-widest hover:bg-gray-800 hover:text-white transition-colors rounded-lg"
                                        >
                                            Cancel
                                        </button>
                                        <button 
                                            onClick={handleUpdate}
                                            disabled={loading}
                                            className="px-6 py-3 bg-white text-black flex items-center gap-2 font-bold text-xs uppercase tracking-widest hover:bg-gray-200 transition-colors disabled:opacity-50 rounded-lg"
                                        >
                                            <Check size={16} /> {loading ? "Saving..." : "Save Changes"}
                                        </button>
                                    </div>
                                )}
                            </div>

                            <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                                    <input 
                                        type="text"
                                        readOnly={!isEditing}
                                        className={`w-full px-4 py-3 font-bold text-white border transition-colors rounded-lg ${
                                            isEditing ? 'bg-gray-950 border-gray-600 focus:outline-none focus:border-white' : 'bg-gray-950/50 border-transparent outline-none cursor-default text-gray-300'
                                        }`}
                                        value={formData.name}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                                    <input 
                                        type="email"
                                        readOnly={true}
                                        className="w-full px-4 py-3 bg-gray-950/50 border-transparent font-bold text-gray-500 outline-none cursor-not-allowed rounded-lg"
                                        value={formData.email}
                                    />
                                    <p className="text-[10px] text-white font-bold flex items-center gap-1 uppercase tracking-widest mt-2">
                                        <ShieldCheck size={12} className="text-green-400" /> Verified
                                    </p>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Phone Number</label>
                                    <input 
                                        type="text"
                                        readOnly={!isEditing}
                                        placeholder="+91 00000 00000"
                                        className={`w-full px-4 py-3 font-bold text-white border transition-colors rounded-lg ${
                                            isEditing ? 'bg-gray-950 border-gray-600 focus:outline-none focus:border-white' : 'bg-gray-950/50 border-transparent outline-none cursor-default text-gray-300'
                                        }`}
                                        value={formData.phone}
                                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Default Address</label>
                                    <input 
                                        type="text"
                                        readOnly={!isEditing}
                                        placeholder="Add your address"
                                        className={`w-full px-4 py-3 font-bold text-white border transition-colors rounded-lg ${
                                            isEditing ? 'bg-gray-950 border-gray-600 focus:outline-none focus:border-white' : 'bg-gray-950/50 border-transparent outline-none cursor-default text-gray-300'
                                        }`}
                                        value={formData.address}
                                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                                    />
                                </div>
                            </form>

                            <div className="mt-16 p-8 bg-gray-950 border border-gray-800 text-white relative overflow-hidden group rounded-2xl">
                                <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 text-white transition-transform duration-500">
                                    <Zap size={80} fill="currentColor" />
                                </div>
                                <div className="relative z-10">
                                    <h4 className="text-xl font-black uppercase tracking-widest mb-4">Member Rewards</h4>
                                    <p className="text-gray-400 text-sm max-w-sm mb-8 leading-relaxed">
                                        You have <span className="text-white font-bold">1,450 points</span> available. Redeem them for exclusive discounts on your next purchase.
                                    </p>
                                    <button className="px-8 py-4 bg-white text-black rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-gray-200 transition-colors">
                                        Redeem Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default UserProfile;
