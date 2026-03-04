import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { 
    Mail, 
    Lock, 
    ArrowRight, 
    ShieldCheck, 
    Eye, 
    EyeOff
} from 'lucide-react';
import toast from 'react-hot-toast';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { login, googleLogin } from '../redux/slices/userAuthSlice';
import { GoogleLogin } from '@react-oauth/google';

const UserLogin = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isAuthenticated, loading, error } = useSelector((state) => state.userAuth);

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    useEffect(() => {
        if (error) {
            toast.error(error);
        }
    }, [error]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.email || !formData.password) {
            toast.error("Please fill all fields");
            return;
        }
        dispatch(login(formData));
    };

    return (
        <div className="min-h-screen bg-gray-950 flex flex-col">
            <Header />

            <main className="flex-1 flex flex-col items-center justify-center p-4 py-20 lg:py-32">
                <div className="w-full max-w-md">
                    <div className="text-center mb-10">
                        <h1 className="text-4xl font-black text-white tracking-tighter uppercase mb-2">Login</h1>
                        <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Access your account</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                <input 
                                    type="email" 
                                    placeholder="user@example.com"
                                    className="w-full pl-12 pr-4 py-4 bg-gray-900 border border-gray-800 focus:outline-none focus:border-white transition-colors font-medium text-white rounded-lg placeholder-gray-600"
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Password</label>
                                <button type="button" className="text-[10px] font-bold text-white uppercase hover:underline">Forgot?</button>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                <input 
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    className="w-full pl-12 pr-12 py-4 bg-gray-900 border border-gray-800 focus:outline-none focus:border-white transition-colors font-medium text-white rounded-lg placeholder-gray-600"
                                    value={formData.password}
                                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                                />
                                <button 
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-white text-black rounded-lg py-4 font-bold text-sm uppercase tracking-widest hover:bg-gray-200 transition-colors disabled:opacity-50 flex items-center justify-center gap-3"
                        >
                            {loading ? "Authenticating..." : (
                                <>Sign In <ArrowRight size={18} /></>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 flex items-center justify-center">
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Or Securely Join With</span>
                    </div>

                    <div className="mt-6 flex flex-col gap-4">
                        <div className="dark-theme-google-button-wrapper p-[2px] bg-white rounded flex items-center justify-center hover:bg-gray-200 transition-colors">
                            <GoogleLogin 
                                onSuccess={(response) => {
                                    dispatch(googleLogin(response.credential));
                                }}
                                onError={() => {
                                    toast.error("Google Login Failed");
                                }}
                                useOneTap
                                theme="filled_black"
                                shape="pill"
                                size="large"
                            />
                        </div>
                        <button className="w-full flex items-center justify-center gap-3 py-3 bg-gray-900 border border-gray-800 rounded-lg font-bold text-xs uppercase tracking-widest text-white hover:bg-gray-800 transition-colors">
                            <ShieldCheck size={18} /> Continue as Guest
                        </button>
                    </div>

                    <p className="mt-12 text-center text-gray-500 font-bold text-xs uppercase tracking-widest">
                        New to the collection? <Link to="/register" className="text-white hover:underline">Create Account</Link>
                    </p>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default UserLogin;
