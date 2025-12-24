import { useEffect, useState } from 'react';
import api from '../api';
import ProductCard from '../components/ProductCard';

const Categories = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('All');
    // Hardcoded categories as requested plan
    const [categories, setCategories] = useState(['All']);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [prodRes, catRes] = await Promise.all([
                    api.get('/products'),
                    api.get('/categories')
                ]);
                setProducts(prodRes.data);
                const backendCategories = catRes.data.map(c => c.name);
                setCategories(['All', ...backendCategories]);
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch data", error);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const filteredProducts = selectedCategory === 'All'
        ? products
        : products.filter(p => p.category?.name === selectedCategory || p.description?.includes(selectedCategory));
    // Logic might need adjustment based on how categories are actually stored (ID vs Name). 
    // For MVP assuming simple match or need to fetch categories properly.

    return (
        <div className="container mx-auto px-4 py-6 md:py-8">
            <h1 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-center text-primary">Shop by Category</h1>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-6 md:mb-8">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 md:px-6 py-2 md:py-2 rounded-full border transition text-sm md:text-base min-h-[44px] ${selectedCategory === cat
                            ? 'bg-primary text-white border-primary'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {loading ? (
                <p className="text-center">Loading products...</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map(p => <ProductCard key={p._id} product={p} />)
                    ) : (
                        <p className="col-span-full text-center text-gray-500">No products found in this category.</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default Categories;