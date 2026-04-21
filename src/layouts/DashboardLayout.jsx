import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const DashboardLayout = ({ children }) => {
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navigation = [
        { name: 'Dashboard', href: '/dashboard', icon: 'dashboard' },
        { name: 'Posts', href: '/dashboard/posts', icon: 'article' },
        { name: 'Gallery', href: '/dashboard/gallery', icon: 'photo_library' },
        { name: 'Analytics', href: '/dashboard/analytics', icon: 'bar_chart' },
    ];

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-text-main overflow-hidden">
            <div className="flex h-screen w-full overflow-hidden">
                {/* Sidebar */}
                <div className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-background-dark border-r border-border-dark transition-transform duration-300 md:relative md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    <div className="p-6 flex justify-between items-center md:block">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-purple-800 p-0.5">
                                <div
                                    className="h-full w-full rounded-full bg-cover bg-center"
                                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD5pg8_WhoWc8kAvncuLNBu2SSo1b0GH5t8KYYlo_8MeTAPZL-3VDV-wImqbX3yCqRi5Ej1mGEKQteNN8fW2QNXiHDyOCjYTtTTL3FAJNNJhYYxJmlAvPz12dgae0ipZ4GQsioINEbiHkgCsKjtOShnNrTiP6wtAE-w60cWaK6yYMtXHvoZpQJELlZ-RsWINIRbgaSrEAQg0wYT2eeTAlBWL37-N9Wi5j4DPRHvjmrhQAGa3s52RuOaUhXraDtg4UKsdZyd-kMWIyo")' }}
                                ></div>
                            </div>
                            <div>
                                <h1 className="text-sm font-bold text-white">Alex Morgan</h1>
                                <p className="text-xs text-text-muted">Creative Director</p>
                            </div>
                        </div>
                        <button className="md:hidden text-text-muted hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                    </div>

                    <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto h-[calc(100vh-160px)]">
                        {navigation.map((item) => {
                            const isActive = location.pathname === item.href;
                            return (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive
                                            ? 'bg-primary/20 text-primary dark:text-white'
                                            : 'text-text-muted hover:bg-white/5 hover:text-white'
                                        }`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                                    <span className="text-sm font-medium">{item.name}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="absolute bottom-0 w-full p-4 border-t border-border-dark space-y-2 bg-background-dark">
                        <Link to="/dashboard/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-muted hover:bg-white/5 hover:text-white transition-colors">
                            <span className="material-symbols-outlined text-[20px]">settings</span>
                            <span className="text-sm font-medium">Settings</span>
                        </Link>
                        <Link to="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-muted hover:bg-white/5 hover:text-white transition-colors">
                            <span className="material-symbols-outlined text-[20px]">public</span>
                            <span className="text-sm font-medium">View Site</span>
                        </Link>
                        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-muted hover:bg-white/5 hover:text-red-400 transition-colors">
                            <span className="material-symbols-outlined text-[20px]">logout</span>
                            <span className="text-sm font-medium">Logout</span>
                        </button>
                    </div>
                </div>

                {/* Overlay for mobile mode */}
                {isMobileMenuOpen && (
                    <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>
                )}

                {/* Main Content */}
                <div className="flex-1 flex flex-col h-full overflow-hidden relative">
                    {/* Header Mobile */}
                    <header className="md:hidden flex items-center justify-between p-4 border-b border-border-dark bg-background-dark">
                        <div className="flex items-center gap-3">
                            <div
                                className="h-8 w-8 rounded-full bg-cover bg-center"
                                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDvPxhu01YRFiOtY91RqGjfnqgaGDTYC9jNxl0c4x6lzmuhr5khm8vbZjT2Z6snXN6UKY9NRG18EdO4yAG_1nkCoTZr747XiMJpcidfWAZRLkjZx4aS7tZSO5aStHrv0FU1nWS7onSsE8vNcUPgx080b76oQZnW0TcF6eMZxBhLLBSKPncQE6kbqBvRAi2pEyfe85Rg1HxABxvOfdtgG6EJB17WofH7WGF-IXWdbT8WjWp81d4cqBWWgtl0WlgriAG57WrWPdOAp-Q")' }}
                            ></div>
                            <span className="font-bold text-white">Dashboard</span>
                        </div>
                        <button className="text-white" onClick={() => setIsMobileMenuOpen(true)}>
                            <span className="material-symbols-outlined">menu</span>
                        </button>
                    </header>

                    {/* Scrollable Content Area */}
                    <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-20">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default DashboardLayout;
