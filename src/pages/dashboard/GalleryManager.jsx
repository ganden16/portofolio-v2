import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Image as ImageIcon } from 'lucide-react';
import axios from 'axios';
import PageHead from '../../components/PageHead';

const GalleryManager = () => {
    const [items, setItems] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({ title: '', category: '', image_url: '', description: '' });

    // Fake data for demo since API might not be running yet
    useEffect(() => {
        setItems([
            { id: 1, title: 'Neon Horizon', category: 'Digital Art', image_url: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=400' },
            { id: 2, title: 'Cyber UI', category: 'UI Design', image_url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400' },
        ]);
    }, []);

    return (
        <>
            <PageHead title="Gallery Manager" />
            <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Manage Gallery</h2>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-accent-primary hover:bg-accent-secondary px-6 py-2.5 rounded-xl flex items-center gap-2 font-bold transition-all"
                >
                    <Plus size={20} /> Add New Item
                </button>
            </div>

            <div className="glass-card overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-glass-border text-text-secondary text-sm">
                            <th className="px-6 py-4 font-semibold uppercase tracking-wider">Image</th>
                            <th className="px-6 py-4 font-semibold uppercase tracking-wider">Title</th>
                            <th className="px-6 py-4 font-semibold uppercase tracking-wider">Category</th>
                            <th className="px-6 py-4 font-semibold uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-glass-border">
                        {items.map((item) => (
                            <tr key={item.id} className="hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4">
                                    <img src={item.image_url} alt="" className="w-12 h-12 rounded-lg object-cover" />
                                </td>
                                <td className="px-6 py-4 font-medium">{item.title}</td>
                                <td className="px-6 py-4">
                                    <span className="px-3 py-1 bg-accent-primary/20 text-accent-primary text-xs font-bold rounded-full">
                                        {item.category}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex gap-3">
                                        <button className="p-2 hover:text-accent-primary transition-colors"><Edit2 size={18} /></button>
                                        <button className="p-2 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal Placeholder */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
                    <div className="glass-card w-full max-w-xl p-8">
                        <h3 className="text-2xl font-bold mb-6">Add New Gallery Item</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-medium mb-2 block">Title</label>
                                <input className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 focus:border-accent-primary outline-none" placeholder="Project Title" />
                            </div>
                            <div>
                                <label className="text-sm font-medium mb-2 block">Category</label>
                                <select className="w-full bg-[#1a1a1e] border border-glass-border rounded-xl px-4 py-3 focus:border-accent-primary outline-none">
                                    <option>UI Design</option>
                                    <option>Digital Art</option>
                                    <option>Branding</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-sm font-medium mb-2 block">Image URL</label>
                                <input className="w-full bg-white/5 border border-glass-border rounded-xl px-4 py-3 focus:border-accent-primary outline-none" placeholder="https://..." />
                            </div>
                            <div className="flex gap-4 mt-8">
                                <button onClick={() => setIsModalOpen(false)} className="flex-1 py-3 glass hover:bg-white/5 rounded-xl font-bold transition-all">Cancel</button>
                                <button className="flex-1 py-3 bg-accent-primary hover:bg-accent-secondary rounded-xl font-bold transition-all">Save Project</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
      </>
    );
};

export default GalleryManager;
