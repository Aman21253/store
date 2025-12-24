import { useState, useEffect } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminPanel = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: '',
        description: '',
        inStock: true
    });
    const [imageFile, setImageFile] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Simple client-side protection (API should also protect)
        if (!user || user.role !== 'admin') {
            // navigate('/');
        }

        const fetchCategories = async () => {
            try {
                const res = await api.get('/categories');
                setCategories(res.data);
                if (res.data.length > 0) {
                    setFormData(prev => ({ ...prev, category: res.data[0]._id }));
                }
            } catch (error) {
                console.error("Error fetching categories");
            }
        };
        fetchCategories();
    }, [user, navigate]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleFileChange = (e) => {
        if (e.target.files) {
            setImageFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const data = new FormData();
        data.append('name', formData.name);
        data.append('price', formData.price);
        data.append('category', formData.category);
        data.append('description', formData.description);
        data.append('inStock', formData.inStock);
        if (imageFile) {
            data.append('image', imageFile);
        }

        try {
            await api.post('/products', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert('Product added successfully!');
            setFormData({
                name: '',
                price: '',
                category: categories[0]?._id || '',
                description: '',
                inStock: true
            });
            setImageFile(null);
        } catch (error) {
            console.error(error);
            alert('Failed to add product');
        } finally {
            setLoading(false);
        }
    };

    if (!user || user.role !== 'admin') {
        return (
            <div className="container mx-auto py-12 md:py-20 text-center px-4">
                <h2 className="text-2xl font-bold text-red-600">Access Denied</h2>
                <p>You must be an admin to view this page.</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 md:py-12 max-w-2xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 md:mb-8 pb-4 border-b gap-3">
                <h1 className="text-2xl md:text-3xl font-bold text-primary">Admin Portal: Add Listing</h1>
                <button
                    onClick={() => navigate('/admin/orders')}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition min-h-[44px] flex items-center gap-2"
                >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                    </svg>
                    View Orders
                </button>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-5 md:p-8 rounded-lg shadow-lg space-y-5 md:space-y-6">
                <div>
                    <label className="block text-gray-700 font-bold mb-2 text-sm md:text-base">Product Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full border p-3 md:p-3 rounded focus:outline-none focus:border-primary text-base"
                        required
                        placeholder="e.g. Maggi Packet"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                    <div>
                        <label className="block text-gray-700 font-bold mb-2 text-sm md:text-base">Price (₹)</label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            className="w-full border p-3 md:p-3 rounded focus:outline-none focus:border-primary text-base"
                            required
                            min="0"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-bold mb-2 text-sm md:text-base">Category</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full border p-3 md:p-3 rounded focus:outline-none focus:border-primary text-base"
                        >
                            {categories.map(cat => (
                                <option key={cat._id} value={cat._id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-gray-700 font-bold mb-2 text-sm md:text-base">Product Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="w-full border p-3 md:p-3 rounded focus:outline-none focus:border-primary bg-gray-50 text-base"
                    />
                    <p className="text-xs text-gray-500 mt-1">Upload an image from your computer.</p>
                </div>

                <div>
                    <label className="block text-gray-700 font-bold mb-2 text-sm md:text-base">Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full border p-3 md:p-3 rounded focus:outline-none focus:border-primary h-32 text-base"
                        placeholder="Product details..."
                    ></textarea>
                </div>

                <label className="flex items-center space-x-3 cursor-pointer py-2">
                    <input
                        type="checkbox"
                        name="inStock"
                        checked={formData.inStock}
                        onChange={handleChange}
                        className="w-6 h-6 md:w-5 md:h-5 text-primary rounded"
                    />
                    <span className="text-gray-700 font-medium text-base">In Stock</span>
                </label>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary text-white font-bold py-3 md:py-3 rounded hover:bg-green-700 transition min-h-[48px] text-base"
                >
                    {loading ? 'Adding Product...' : 'Add Listing'}
                </button>
            </form>
        </div>
    );
};

export default AdminPanel;
