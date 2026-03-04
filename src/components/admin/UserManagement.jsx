import { useEffect, useState } from "react";
import { User, Ban, CheckCircle } from "lucide-react";
import api from "../../utils/api";
import toast from "react-hot-toast";
import GlobalLoading from "../GlobalLoading";
import ConfirmDialog from "./ConfirmDialog";

export default function UserManagement() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    
    const [modal, setModal] = useState({
        isOpen: false,
        userId: null,
        isBanned: false,
        name: ""
    });
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const { data } = await api.get("/api/admin/users");
            setUsers(data);
        } catch (error) {
            toast.error("Failed to load users");
        } finally {
            setLoading(false);
        }
    };

    
    const promptBan = (user) => {
        setModal({
            isOpen: true,
            userId: user._id,
            isBanned: user.isBanned,
            name: user.name
        });
    };

    
    const executeBan = async () => {
        try {
            await api.put(
                `/api/admin/users/${modal.userId}/ban`,
                {}
            );

            toast.success(modal.isBanned ? "User unbanned" : "User banned");
            fetchUsers();
        } catch (error) {
            toast.error("Failed to update user status");
        } finally {
            setModal({ ...modal, isOpen: false });
        }
    };

    const filteredUsers = users.filter(user => {
        if (filter === "active") return !user.isBanned;
        if (filter === "banned") return user.isBanned;
        return true;
    });

    if (loading) return <GlobalLoading isLoading={true} message="Loading Users..." />;

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 text-white">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                    <h2 className="text-3xl font-bold text-white mb-1 tracking-tight">User Management</h2>
                    <p className="text-neutral-400">View and manage registered users</p>
                </div>

                <div className="flex bg-neutral-900 p-1 rounded-lg border border-neutral-800">
                    {["all", "active", "banned"].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-1.5 rounded-md text-sm font-bold uppercase tracking-widest transition-all ${filter === f
                                ? "bg-white text-black shadow-lg shadow-white/10"
                                : "text-neutral-500 hover:bg-neutral-800/50 hover:text-white"
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-neutral-800 bg-neutral-800/50">
                                <th className="p-4 text-left text-xs font-bold text-neutral-400 uppercase tracking-widest">User</th>
                                <th className="p-4 text-left text-xs font-bold text-neutral-400 uppercase tracking-widest">Role</th>
                                <th className="p-4 text-left text-xs font-bold text-neutral-400 uppercase tracking-widest">Status</th>
                                <th className="p-4 text-left text-xs font-bold text-neutral-400 uppercase tracking-widest">Joined</th>
                                <th className="p-4 text-right text-xs font-bold text-neutral-400 uppercase tracking-widest">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-800/50">
                            {filteredUsers.map((user) => (
                                <tr key={user._id} className="hover:bg-neutral-800/50 transition-colors">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${user.isBanned ? "bg-red-500/10 text-red-500" : "bg-indigo-500/10 text-indigo-400"
                                                }`}>
                                                <User size={20} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm text-white">{user.name}</p>
                                                <p className="text-xs text-neutral-500">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4 text-sm font-bold tracking-widest text-neutral-400 uppercase">Customer</td>
                                    <td className="p-4">
                                        <span className={`px-2.5 py-1 text-xs font-bold tracking-wider uppercase rounded-full border ${user.isBanned
                                            ? "bg-red-500/10 text-red-400 border-red-500/20"
                                            : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                            }`}>
                                            {user.isBanned ? "Banned" : "Active"}
                                        </span>
                                    </td>
                                    <td className="p-4 text-sm text-neutral-500">
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="p-4 text-right">
                                        <button
                                            onClick={() => promptBan(user)}
                                            className={`text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ml-auto border ${user.isBanned
                                                ? "border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-500/40"
                                                : "border-red-500/20 text-red-400 hover:bg-red-500/10 hover:border-red-500/40"
                                                }`}
                                        >
                                            {user.isBanned ? (
                                                <><CheckCircle size={14} /> Unban</>
                                            ) : (
                                                <><Ban size={14} /> Ban User</>
                                            )}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {users.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="p-8 text-center text-neutral-500">No users found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <ConfirmDialog
                isOpen={modal.isOpen}
                onClose={() => setModal({ ...modal, isOpen: false })}
                onConfirm={executeBan}
                title={modal.isBanned ? "Unban User" : "Ban User"}
                message={modal.isBanned
                    ? `Are you sure you want to restore access for ${modal.name}? They will be able to login and make purchases again.`
                    : `Are you sure you want to ban ${modal.name}? They will no longer be able to login to their account.`
                }
                confirmText={modal.isBanned ? "Unban User" : "Ban User"}
                isDestructive={!modal.isBanned}
            />
        </div>
    );
}
