import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';

const EditProduct = () => {
    const { id } = useParams();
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
    const [fetchingProduct, setFetchingProduct] = useState(true);

    useEffect(() => {
        // Check if user is admin
        if (!user || user.role !== 'admin') {
            navigate('/');
            return;
        }

        const fetchData = async () => {
            try {
                const [productRes, categoriesRes] = await Promise.all([
                    api.get(`/products/${id}`),
                    api.get('/categories')
                ]);

                const product = productRes.data;
                setFormData({
                    name: product.name,
                    price: product.price,
                    category: product.category?._id || '',
                    description: product.description || '',
                    inStock: product.inStock
                });
                setCategories(categoriesRes.data);
                setFetchingProduct(false);
            } catch (error) {
                console.error('Error fetching product', error);
                alert('Failed to load product');
                navigate('/');
            }
        };

        fetchData();
    }, [id, user, navigate]);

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
            await api.put(`/products/${id}`, data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert('Product updated successfully!');
            navigate('/admin');
        } catch (error) {
            console.error(error);
            alert('Failed to update product');
        } finally {
            setLoading(false);
        }
    };

    if (fetchingProduct) {
        return (
            <div className="container mx-auto py-12 md:py-20 text-center px-4">
                <p>Loading product...</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 md:py-12 max-w-2xl">
            <h1 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-primary border-b pb-4">Edit Product</h1>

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
                    <p className="text-xs text-gray-500 mt-1">Upload a new image to replace the current one (optional).</p>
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

                <div className="flex gap-3">
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="flex-1 bg-gray-200 text-gray-700 font-bold py-3 md:py-3 rounded hover:bg-gray-300 transition min-h-[48px] text-base"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 bg-primary text-white font-bold py-3 md:py-3 rounded hover:bg-green-700 transition min-h-[48px] text-base"
                    >
                        {loading ? 'Updating Product...' : 'Update Product'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditProduct;
