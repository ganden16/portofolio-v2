import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardHome from './pages/dashboard/DashboardHome';
import GalleryManager from './pages/dashboard/GalleryManager';
import FrontendLayout from './layouts/FrontendLayout';
import PageHead from './components/PageHead';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Frontend Routes */}
        <Route path="/" element={<FrontendLayout><Home /></FrontendLayout>} />
        <Route path="/projects" element={<FrontendLayout><Projects /></FrontendLayout>} />
        <Route path="/gallery" element={<FrontendLayout><Gallery /></FrontendLayout>} />
        <Route path="/blog" element={<FrontendLayout><Blog /></FrontendLayout>} />
        <Route path="/blog/:slug" element={<FrontendLayout><BlogDetail /></FrontendLayout>} />
        <Route path="/about" element={<FrontendLayout><About /></FrontendLayout>} />
        <Route path="/contact" element={<FrontendLayout><Contact /></FrontendLayout>} />
        {/* Dashboard Routes */}
        <Route path="/dashboard/*" element={
          <DashboardLayout>
            <Routes>
              <Route index element={<DashboardHome />} />
              <Route path="posts" element={<><PageHead title="Manage Posts" /><div><h1>Manage Posts</h1><p className="mt-4 text-text-secondary">CRUD Implementation for Blogs...</p></div></>} />
              <Route path="gallery" element={<GalleryManager />} />
              <Route path="analytics" element={<><PageHead title="Analytics" /><div><h1>Analytics</h1><p className="mt-4 text-text-secondary">Analytics charts coming soon...</p></div></>} />
              <Route path="settings" element={<><PageHead title="Settings" /><div><h1>Settings</h1><p className="mt-4 text-text-secondary">Profile and site settings...</p></div></>} />
            </Routes>
          </DashboardLayout>
        } />
      </Routes>
    </Router>
  );
}

export default App;
