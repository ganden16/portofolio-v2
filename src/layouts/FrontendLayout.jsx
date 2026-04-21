import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const FrontendLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-background-dark text-text-main font-sans selection:bg-primary/30 selection:text-white flex flex-col relative overflow-hidden">
            {/* Global Background Elements */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-primary/20 glowing-blob"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[30vw] h-[30vw] bg-accent/20 glowing-blob" style={{ animationDelay: '2s' }}></div>
            </div>

            <Navbar />
            
            <main className="flex-grow z-10 pt-24 relative">
                {children}
            </main>
            
            <Footer />
        </div>
    );
};

export default FrontendLayout;
