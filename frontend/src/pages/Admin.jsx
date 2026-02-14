import React, { useState, useEffect } from 'react';
import api from '../utils/api';

const Admin = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [stats, setStats] = useState({ services: 0, works: 0, inquiries: 0 });
    const [services, setServices] = useState([]);
    const [works, setWorks] = useState([]);
    const [heroSlides, setHeroSlides] = useState([]);
    const [loading, setLoading] = useState(true);

    // Form States
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState(''); // 'service' or 'work'
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({});

    // Fetch Initial Data
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [servicesRes, worksRes, heroRes] = await Promise.all([
                api.get('/api/services'),
                api.get('/api/work'),
                api.get('/api/hero')
            ]);
            setServices(servicesRes.data);
            setWorks(worksRes.data);
            setHeroSlides(heroRes.data);
            setStats({
                services: servicesRes.data.length,
                works: worksRes.data.length,
                inquiries: 12 // Mock for now
            });
            setLoading(false);
        } catch (err) {
            console.error("Error fetching admin data:", err);
            setLoading(false);
        }
    };

    // Generic Input Handler
    const handleInputChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    // Open Modal
    const openModal = (type, item = null) => {
        setModalType(type);
        setEditingItem(item);
        setIsModalOpen(true);
        if (item) {
            setFormData(item);
        } else {
            // Reset form for new item
            if (type === 'service') {
                setFormData({ title: '', description: '', icon: 'fa-solid fa-layer-group' });
            } else if (type === 'hero') {
                setFormData({ title: '', subtitle: '', description: '', image: '', tags: '', category: 'websites' });
            } else {
                setFormData({ title: '', description: '', category: 'web', image: '', link: '', isVideo: false });
            }
        }
    };

    // Submit Form (Create or Update)
    const handleSubmit = async (e) => {
        e.preventDefault();
        const endpoint = modalType === 'service' ? 'services' : modalType === 'hero' ? 'hero' : 'work';
        const url = editingItem
            ? `/api/${endpoint}/${editingItem._id}`
            : `/api/${endpoint}`;
        const method = editingItem ? 'put' : 'post';

        try {
            await api[method](url, formData);
            alert(`${modalType} ${editingItem ? 'updated' : 'added'} successfully!`);
            setIsModalOpen(false);
            fetchData(); // Refresh data
        } catch (err) {
            console.error("Error saving data:", err);
            alert("Failed to save data.");
        }
    };

    // Delete Item
    const handleDelete = async (type, id) => {
        if (!window.confirm("Are you sure you want to delete this item?")) return;
        const endpoint = type === 'service' ? 'services' : type === 'hero' ? 'hero' : 'work';
        try {
            await api.delete(`/api/${endpoint}/${id}`);
            fetchData();
        } catch (err) {
            console.error("Error deleting item:", err);
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading Admin Panel...</div>;

    const renderDashboard = () => (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-gray-500 text-sm font-bold uppercase mb-2">Total Services</h3>
                <p className="text-3xl font-black text-title-color">{stats.services}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-gray-500 text-sm font-bold uppercase mb-2">Total Projects</h3>
                <p className="text-3xl font-black text-first-color">{stats.works}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 opacity-50">
                <h3 className="text-gray-500 text-sm font-bold uppercase mb-2">Inquiries (Mock)</h3>
                <p className="text-3xl font-black text-title-color">{stats.inquiries}</p>
            </div>
        </div>
    );

    const renderServices = () => (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-lg">Manage Services</h3>
                <button onClick={() => openModal('service')} className="btn btn--gradient px-4 py-2 text-sm rounded-lg">Add New Service</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
                        <tr>
                            <th className="p-4">Icon</th>
                            <th className="p-4">Title</th>
                            <th className="p-4">Description</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {services.map(service => (
                            <tr key={service._id} className="hover:bg-gray-50/50">
                                <td className="p-4 text-2xl text-first-color"><i className={service.icon}></i></td>
                                <td className="p-4 font-bold text-title-color">{service.title}</td>
                                <td className="p-4 text-sm text-gray-500 max-w-xs truncate">{service.description}</td>
                                <td className="p-4 text-right space-x-2">
                                    <button onClick={() => openModal('service', service)} className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg"><i className="fa-solid fa-pen"></i></button>
                                    <button onClick={() => handleDelete('service', service._id)} className="text-red-600 hover:bg-red-50 p-2 rounded-lg"><i className="fa-solid fa-trash"></i></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const renderWork = () => (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-lg">Manage Portfolio</h3>
                <button onClick={() => openModal('work')} className="btn btn--gradient px-4 py-2 text-sm rounded-lg">Add New Project</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
                        <tr>
                            <th className="p-4">Image</th>
                            <th className="p-4">Title</th>
                            <th className="p-4">Category</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {works.map(work => (
                            <tr key={work._id} className="hover:bg-gray-50/50">
                                <td className="p-4">
                                    <img src={work.image} alt={work.title} className="w-16 h-10 object-cover rounded-md" />
                                </td>
                                <td className="p-4 font-bold text-title-color">{work.title}</td>
                                <td className="p-4"><span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full uppercase">{work.category}</span></td>
                                <td className="p-4 text-right space-x-2">
                                    <button onClick={() => openModal('work', work)} className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg"><i className="fa-solid fa-pen"></i></button>
                                    <button onClick={() => handleDelete('work', work._id)} className="text-red-600 hover:bg-red-50 p-2 rounded-lg"><i className="fa-solid fa-trash"></i></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const renderHero = () => (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-lg">Manage Hero Banner</h3>
                <button onClick={() => openModal('hero')} className="btn btn--gradient px-4 py-2 text-sm rounded-lg">Add New Slide</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
                        <tr>
                            <th className="p-4">Image</th>
                            <th className="p-4">Content</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {heroSlides.map(slide => (
                            <tr key={slide._id} className="hover:bg-gray-50/50">
                                <td className="p-4">
                                    <img src={slide.image} alt={slide.title} className="w-24 h-16 object-cover rounded-lg" />
                                </td>
                                <td className="p-4">
                                    <h4 className="font-bold text-title-color">{slide.title} {slide.subtitle}</h4>
                                    <p className="text-sm text-gray-500 max-w-md line-clamp-2">{slide.description}</p>
                                </td>
                                <td className="p-4 text-right space-x-2">
                                    <button onClick={() => openModal('hero', slide)} className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg"><i className="fa-solid fa-pen"></i></button>
                                    <button onClick={() => handleDelete('hero', slide._id)} className="text-red-600 hover:bg-red-50 p-2 rounded-lg"><i className="fa-solid fa-trash"></i></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 flex font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 fixed h-full z-10 flex flex-col">
                <div className="p-6 border-b border-gray-100">
                    <h2 className="text-2xl font-extrabold text-title-color">TechN<span className="text-first-color">Admin</span></h2>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <button onClick={() => setActiveTab('dashboard')} className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'dashboard' ? 'bg-first-color text-white shadow-lg shadow-first-color/30' : 'text-gray-500 hover:bg-gray-50 hover:text-title-color'}`}>
                        <i className="fa-solid fa-chart-pie mr-3 w-6"></i> Dashboard
                    </button>
                    <button onClick={() => setActiveTab('services')} className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'services' ? 'bg-first-color text-white shadow-lg shadow-first-color/30' : 'text-gray-500 hover:bg-gray-50 hover:text-title-color'}`}>
                        <i className="fa-solid fa-layer-group mr-3 w-6"></i> Services
                    </button>
                    <button onClick={() => setActiveTab('work')} className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'work' ? 'bg-first-color text-white shadow-lg shadow-first-color/30' : 'text-gray-500 hover:bg-gray-50 hover:text-title-color'}`}>
                        <i className="fa-solid fa-briefcase mr-3 w-6"></i> Portfolio
                    </button>
                    <button onClick={() => setActiveTab('hero')} className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all ${activeTab === 'hero' ? 'bg-first-color text-white shadow-lg shadow-first-color/30' : 'text-gray-500 hover:bg-gray-50 hover:text-title-color'}`}>
                        <i className="fa-solid fa-image mr-3 w-6"></i> Hero Banner
                    </button>
                </nav>
                <div className="p-4 border-t border-gray-100">
                    <a href="/" className="flex items-center text-gray-500 hover:text-first-color transition-colors gap-2 px-4 py-2">
                        <i className="fa-solid fa-arrow-right-from-bracket"></i> Logout/Exit
                    </a>
                </div>
            </aside>

            {/* Main Content */}
            <main className="ml-64 flex-1 p-8">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-title-color capitalize">{activeTab} Overview</h1>
                        <p className="text-gray-400 text-sm">Manage your website content seamlessly.</p>
                    </div>
                    <div className="w-10 h-10 bg-first-color text-white rounded-full flex items-center justify-center font-bold shadow-lg">A</div>
                </header>

                {activeTab === 'dashboard' && renderDashboard()}
                {activeTab === 'services' && renderServices()}
                {activeTab === 'work' && renderWork()}
                {activeTab === 'hero' && renderHero()}
            </main>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-fade-in-up">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-lg text-title-color">
                                {editingItem ? 'Edit' : 'Add New'} {modalType === 'service' ? 'Service' : 'Project'}
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500 w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50 transition-colors">
                                <i className="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Title</label>
                                <input type="text" name="title" value={formData.title || ''} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-first-color outline-none transition-all" required />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Description</label>
                                <textarea name="description" value={formData.description || ''} onChange={handleInputChange} rows="3" className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-first-color outline-none transition-all" required></textarea>
                            </div>

                            {modalType === 'service' ? (
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1">Icon Class (FontAwesome)</label>
                                    <input type="text" name="icon" value={formData.icon || ''} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-first-color outline-none transition-all" placeholder="fa-solid fa-star" required />
                                    <p className="text-xs text-gray-400 mt-1">Example: fa-solid fa-code</p>
                                </div>
                            ) : modalType === 'hero' ? (
                                <>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-1">Headline</label>
                                            <input type="text" name="title" value={formData.title || ''} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-first-color outline-none transition-all" placeholder="Headline text" required />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-1">Subtitle (Highlighted)</label>
                                            <input type="text" name="subtitle" value={formData.subtitle || ''} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-first-color outline-none transition-all" placeholder="Highlighted purple text" required />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1">Image URL</label>
                                        <input type="text" name="image" value={formData.image || ''} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-first-color outline-none transition-all" placeholder="https://..." required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
                                        <input type="text" name="category" value={formData.category || ''} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-first-color outline-none transition-all" placeholder="e.g. websites" />
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
                                            <select name="category" value={formData.category || 'web'} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-first-color outline-none">
                                                <option value="web">Websites</option>
                                                <option value="promo">Promotions</option>
                                                <option value="reels">Reels</option>
                                                <option value="events">Events</option>
                                                <option value="photo">Photography</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 mb-1">Video Project?</label>
                                            <div className="flex items-center h-[50px]">
                                                <input type="checkbox" name="isVideo" checked={formData.isVideo || false} onChange={handleInputChange} className="w-5 h-5 text-first-color rounded focus:ring-first-color" />
                                                <span className="ml-2 text-sm text-gray-600">Yes, it's a video</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1">Image URL</label>
                                        <input type="text" name="image" value={formData.image || ''} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-first-color outline-none transition-all" placeholder="https://..." required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-1">External Link / Embed URL</label>
                                        <input type="text" name="link" value={formData.link || ''} onChange={handleInputChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-first-color outline-none transition-all" placeholder="https://..." />
                                    </div>
                                </>
                            )}

                            <button type="submit" className="w-full btn btn--gradient py-3 text-lg font-bold shadow-lg mt-4">
                                {editingItem ? 'Update Item' : 'Create Item'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Admin;
