import PageHead from '../../components/PageHead';

const DashboardHome = () => {
    return (
        <>
            <PageHead title="Dashboard" />
            <div className="max-w-6xl mx-auto space-y-8">
            {/* Welcome / Hero */}
            <div className="relative w-full rounded-xl overflow-hidden bg-card-dark min-h-[160px] flex flex-col justify-center px-6 md:px-10 border border-border-dark">
                <div
                    className="absolute inset-0 opacity-20 bg-cover bg-center"
                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDR1B2TDAkPbSj9WBYAGUChN79UlD5BQnk9YQUVFC9wCG3UnK5qD-TqziYZolse7xfJs6eADdP0oZyNcuKqTbdjKnPWYCHZ3dNPaO3THsFrakmsjyZybGlF0TB6B2E-MlPOc9UZbmNAjwVDhsEeUf95R9AYv3uM2H1-R7nRGZloFHVCSHB46isx-eytkQhQ9HIVa8uGmk1GdStraCb9_AZEq8qserUVkIF841_POLmOEEFQttqTHcH5TYwCq93aeCZXk7FVJfI4Nt0")' }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/90 to-transparent"></div>
                <div className="relative z-10">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Welcome back, Alex!</h2>
                    <p className="text-text-muted max-w-lg">Here's what's happening with your portfolio today. You have 3 new project inquiries.</p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Stat Card 1 */}
                <div className="bg-card-dark border border-border-dark rounded-xl p-5 hover:border-primary/50 transition-colors group">
                    <div className="flex justify-between items-start mb-4">
                        <div className="bg-primary/10 p-2 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                            <span className="material-symbols-outlined">group</span>
                        </div>
                        <span className="bg-green-500/10 text-green-400 text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">trending_up</span>
                            +12%
                        </span>
                    </div>
                    <h3 className="text-text-muted text-sm font-medium mb-1">Total Visitors</h3>
                    <p className="text-2xl font-bold text-white">12,543</p>
                </div>

                {/* Stat Card 2 */}
                <div className="bg-card-dark border border-border-dark rounded-xl p-5 hover:border-primary/50 transition-colors group">
                    <div className="flex justify-between items-start mb-4">
                        <div className="bg-primary/10 p-2 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                            <span className="material-symbols-outlined">visibility</span>
                        </div>
                        <span className="bg-green-500/10 text-green-400 text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">trending_up</span>
                            +5.2%
                        </span>
                    </div>
                    <h3 className="text-text-muted text-sm font-medium mb-1">Project Views</h3>
                    <p className="text-2xl font-bold text-white">8,210</p>
                </div>

                {/* Stat Card 3 */}
                <div className="bg-card-dark border border-border-dark rounded-xl p-5 hover:border-primary/50 transition-colors group">
                    <div className="flex justify-between items-start mb-4">
                        <div className="bg-primary/10 p-2 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                            <span className="material-symbols-outlined">favorite</span>
                        </div>
                        <span className="bg-green-500/10 text-green-400 text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">trending_up</span>
                            +18%
                        </span>
                    </div>
                    <h3 className="text-text-muted text-sm font-medium mb-1">Blog Engagement</h3>
                    <p className="text-2xl font-bold text-white">4,102</p>
                </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Visitor Trends Chart */}
                <div className="bg-card-dark border border-border-dark rounded-xl p-6 flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-white font-bold text-lg">Visitor Trends</h3>
                        <select className="bg-background-dark border border-border-dark text-text-muted text-xs rounded-lg px-2 py-1 focus:outline-none focus:border-primary">
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                        </select>
                    </div>
                    <div className="flex-1 min-h-[200px] w-full relative">
                        <svg className="w-full h-full overflow-visible" viewBox="0 0 400 150">
                            <defs>
                                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#5b13ec" stopOpacity="0.3"></stop>
                                    <stop offset="100%" stopColor="#5b13ec" stopOpacity="0"></stop>
                                </linearGradient>
                            </defs>
                            <line stroke="#2d2440" strokeWidth="1" x1="0" y1="150" x2="400" y2="150"></line>
                            <line stroke="#2d2440" strokeWidth="1" strokeDasharray="4" x1="0" y1="100" x2="400" y2="100"></line>
                            <line stroke="#2d2440" strokeWidth="1" strokeDasharray="4" x1="0" y1="50" x2="400" y2="50"></line>
                            <line stroke="#2d2440" strokeWidth="1" strokeDasharray="4" x1="0" y1="0" x2="400" y2="0"></line>

                            <path fill="none" stroke="#5b13ec" strokeWidth="3" d="M0,120 C40,110 60,60 100,50 C140,40 160,80 200,90 C240,100 260,30 300,40 C340,50 360,20 400,10"></path>
                            <path fill="url(#chartGradient)" d="M0,120 C40,110 60,60 100,50 C140,40 160,80 200,90 C240,100 260,30 300,40 C340,50 360,20 400,10 V150 H0 Z"></path>

                            <circle cx="100" cy="50" r="4" fill="#161022" stroke="#fff" strokeWidth="2"></circle>
                            <circle cx="200" cy="90" r="4" fill="#161022" stroke="#fff" strokeWidth="2"></circle>
                            <circle cx="300" cy="40" r="4" fill="#161022" stroke="#fff" strokeWidth="2"></circle>
                        </svg>
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-text-muted">
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                </div>

                {/* Project Engagement Bar Chart */}
                <div className="bg-card-dark border border-border-dark rounded-xl p-6 flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-white font-bold text-lg">Engagement by Project</h3>
                        <div className="flex gap-2 text-xs">
                            <span className="flex items-center gap-1 text-text-muted"><div className="w-2 h-2 rounded-full bg-primary"></div> Views</span>
                            <span className="flex items-center gap-1 text-text-muted"><div className="w-2 h-2 rounded-full bg-purple-300"></div> Likes</span>
                        </div>
                    </div>
                    <div className="flex-1 w-full flex items-end justify-between gap-4 px-2 min-h-[200px]">
                        {/* Bars */}
                        {[
                            { label: 'Proj A', height: '120px', fg: '80%' },
                            { label: 'Proj B', height: '160px', fg: '60%' },
                            { label: 'Proj C', height: '90px', fg: '90%' },
                            { label: 'Proj D', height: '190px', fg: '75%' },
                            { label: 'Proj E', height: '140px', fg: '50%' }
                        ].map((bar, i) => (
                            <div key={i} className="flex flex-col items-center gap-2 w-full group cursor-pointer">
                                <div
                                    className="w-full bg-primary/20 rounded-t-sm relative overflow-hidden group-hover:opacity-80 transition-opacity"
                                    style={{ height: bar.height }}
                                >
                                    <div className="absolute bottom-0 w-full bg-primary" style={{ height: bar.fg }}></div>
                                </div>
                                <span className="text-xs text-text-muted">{bar.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Section: Recent Activity & Quick Draft */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-card-dark border border-border-dark rounded-xl p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-white font-bold text-lg">Recent Activity</h3>
                        <button className="text-primary text-sm font-medium hover:text-white transition-colors">View All</button>
                    </div>
                    <div className="space-y-4">
                        {/* Activity Item 1 */}
                        <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors">
                            <div className="h-10 w-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                                <span className="material-symbols-outlined text-[20px]">comment</span>
                            </div>
                            <div className="flex-1">
                                <p className="text-sm text-white font-medium">New comment on <span className="text-primary">"Modern UI Trends"</span></p>
                                <p className="text-xs text-text-muted">Sarah Jenkins • 2 mins ago</p>
                            </div>
                            <button className="text-text-muted hover:text-white">
                                <span className="material-symbols-outlined text-[20px]">more_vert</span>
                            </button>
                        </div>

                        {/* Activity Item 2 */}
                        <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors">
                            <div className="h-10 w-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                                <span className="material-symbols-outlined text-[20px]">check_circle</span>
                            </div>
                            <div className="flex-1">
                                <p className="text-sm text-white font-medium">Project <span className="text-primary">"E-commerce Redesign"</span> published</p>
                                <p className="text-xs text-text-muted">System • 2 hours ago</p>
                            </div>
                            <button className="text-text-muted hover:text-white">
                                <span className="material-symbols-outlined text-[20px]">more_vert</span>
                            </button>
                        </div>

                        {/* Activity Item 3 */}
                        <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors">
                            <div className="h-10 w-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
                                <span className="material-symbols-outlined text-[20px]">person_add</span>
                            </div>
                            <div className="flex-1">
                                <p className="text-sm text-white font-medium">New subscriber <span className="text-primary">mike@example.com</span></p>
                                <p className="text-xs text-text-muted">Newsletter • 5 hours ago</p>
                            </div>
                            <button className="text-text-muted hover:text-white">
                                <span className="material-symbols-outlined text-[20px]">more_vert</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Quick Draft */}
                <div className="bg-card-dark border border-border-dark rounded-xl p-6 flex flex-col">
                    <h3 className="text-white font-bold text-lg mb-4">Quick Draft</h3>
                    <form className="flex flex-col gap-4 flex-1">
                        <div>
                            <label htmlFor="title" className="sr-only">Title</label>
                            <input type="text" id="title" placeholder="Title" className="w-full bg-background-dark border border-border-dark rounded-lg px-4 py-2 text-white placeholder-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                        </div>
                        <div className="flex-1">
                            <label htmlFor="content" className="sr-only">Content</label>
                            <textarea id="content" placeholder="What's on your mind?" className="w-full h-full min-h-[120px] bg-background-dark border border-border-dark rounded-lg px-4 py-3 text-white placeholder-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none"></textarea>
                        </div>
                        <div className="flex justify-end pt-2">
                            <button type="button" className="bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                                <span className="material-symbols-outlined text-[18px]">save</span>
                                Save Draft
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
      </>
    );
};

export default DashboardHome;
