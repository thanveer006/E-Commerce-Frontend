import { useState } from "react";
import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, Lock, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import AdminDemoModal from "./AdminDemoModal";

export default function Footer() {
    const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

    return (
        <>
            <AdminDemoModal
                isOpen={isAdminModalOpen}
                onClose={() => setIsAdminModalOpen(false)}
            />

            <footer className="bg-gray-950 text-white pt-16 pb-8 md:pt-24 md:pb-12 border-t border-gray-900">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
                        {/* Brand Section */}
                        <div className="md:col-span-5 flex flex-col space-y-6">
                            <Link to="/" className="block w-fit">
                                <Logo light className="h-10 md:h-12 opacity-100 invert" />
                            </Link>
                            <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-sm font-medium">
                                Curated essentials for the modern lifestyle. Minimalist design, maximal quality.
                            </p>
                            
                            {/* Mobile Links */}
                            <div className="md:hidden flex flex-wrap gap-4 pt-4">
                                <a href="https://github.com/thanveer006" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">GitHub</a>
                                <a href="https://www.linkedin.com/in/thanveer-ahammed-dev" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">LinkedIn</a>
                                <a href="mailto:thanveerahd06@gmail.com" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Contact</a>
                            </div>
                        </div>

                        {/* Links Section */}
                        <div className="hidden md:flex md:col-span-3 flex-col space-y-4 pt-2">
                            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Connect</h4>
                            <a href="https://github.com/thanveer006" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors text-sm font-medium group">
                                GitHub <ArrowUpRight size={14} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all"/>
                            </a>
                            <a href="https://www.linkedin.com/in/thanveer-ahammed-dev" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors text-sm font-medium group">
                                LinkedIn <ArrowUpRight size={14} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all"/>
                            </a>
                            <a href="mailto:thanveerahd06@gmail.com" className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors text-sm font-medium group">
                                Contact <ArrowUpRight size={14} className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all"/>
                            </a>
                        </div>

                        {/* Admin Portal */}
                        <div className="md:col-span-4">
                            <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 flex flex-col items-start h-full justify-between">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <Lock size={14} className="text-gray-400" />
                                        <h3 className="text-sm font-bold text-white tracking-wide">Admin Portal</h3>
                                    </div>
                                    <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                                        Developer access for portfolio review.
                                    </p>
                                </div>
                                <button
                                    onClick={() => setIsAdminModalOpen(true)}
                                    className="px-6 py-2.5 bg-white text-black rounded-full text-sm font-bold hover:bg-gray-200 transition-colors w-full sm:w-auto"
                                >
                                    Access Portal
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="mt-16 pt-8 border-t border-gray-900 flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-xs text-gray-500 font-medium">
                            © {new Date().getFullYear()} MERCHMIND. All rights reserved.
                        </p>
                        <div className="flex items-center gap-6">
                            <span className="text-xs text-gray-600 font-medium tracking-widest uppercase">Portfolio Project</span>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}
