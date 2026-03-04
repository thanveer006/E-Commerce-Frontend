import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, ArrowRight, Mail, ShieldCheck } from "lucide-react";
import api from "../utils/api";
import Header from "../components/Header";
import Footer from "../components/Footer";

const VerifyEmail = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const token = searchParams.get("token");
    const [status, setStatus] = useState("verifying"); 

    useEffect(() => {
        const verifyToken = async () => {
            if (!token) {
                setStatus("error");
                return;
            }
            try {
                await api.get(`/api/users/verify-email?token=${token}`);
                setStatus("success");
            } catch (error) {
                setStatus("error");
            }
        };
        verifyToken();
    }, [token]);

    return (
        <div className="min-h-screen bg-[#f8f9fa] flex flex-col font-['Outfit']">
            <Header />
            <main className="flex-1 flex items-center justify-center p-4">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md bg-white rounded-[2.5rem] p-10 shadow-2xl border border-white text-center"
                >
                    {status === "verifying" && (
                        <div className="py-10">
                            <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mx-auto mb-6"></div>
                            <h2 className="text-2xl font-black text-slate-800">Verifying Email</h2>
                            <p className="text-slate-500 mt-2">Checking your security credentials...</p>
                        </div>
                    )}

                    {status === "success" && (
                        <div>
                            <div className="mx-auto w-20 h-20 bg-green-50 rounded-2xl flex items-center justify-center mb-8">
                                <CheckCircle2 size={40} className="text-green-500" />
                            </div>
                            <h2 className="text-3xl font-black text-slate-800 tracking-tight">Email Verified!</h2>
                            <p className="text-slate-500 mt-3 leading-relaxed">
                                Your account is now fully secured and ready for use. You can now login to access the full features.
                            </p>
                            <Link 
                                to="/login" 
                                className="mt-10 w-full inline-flex items-center justify-center gap-3 py-4 bg-slate-900 text-white rounded-2xl font-black text-lg transition-all hover:scale-[1.02]"
                            >
                                Proceed to Login <ArrowRight size={20} />
                            </Link>
                        </div>
                    )}

                    {status === "error" && (
                        <div>
                            <div className="mx-auto w-20 h-20 bg-red-50 rounded-2xl flex items-center justify-center mb-8">
                                <XCircle size={40} className="text-red-500" />
                            </div>
                            <h2 className="text-3xl font-black text-slate-800 tracking-tight">Verification Failed</h2>
                            <p className="text-slate-500 mt-3 leading-relaxed">
                                The verification link is invalid or has expired. Please try signing up again or contact support.
                            </p>
                            <Link 
                                to="/signup" 
                                className="mt-10 w-full inline-flex items-center justify-center gap-3 py-4 bg-indigo-600 text-white rounded-2xl font-black text-lg transition-all hover:scale-[1.02]"
                            >
                                Back to Sign Up <ArrowRight size={20} />
                            </Link>
                        </div>
                    )}

                    <div className="mt-12 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
                        <ShieldCheck size={14} /> Secure Verification
                    </div>
                </motion.div>
            </main>
            <Footer />
        </div>
    );
};

export default VerifyEmail;
