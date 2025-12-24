import { useEffect, useState } from 'react';
import api from '../api';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';

const Home = () => {
    const [popularProducts, setPopularProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPopular = async () => {
            try {
                // Ideally we'd have a 'featured' flag or specific query. 
                // For now fetching all and taking a few, or specifically filtering for the requested items if they exist.
                const res = await api.get('/products');

                const allProducts = res.data;
                // Show all products as requested by user
                setPopularProducts(allProducts);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching products', error);
                setLoading(false);
            }
        };

        fetchPopular();
    }, []);

    return (
        <div className="space-y-8 md:space-y-12 pb-8 md:pb-12">
            {/* Hero Section */}
            <section className="bg-green-50 py-8 md:py-12 lg:py-16 px-4 text-center rounded-b-3xl">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary mb-3 md:mb-4 px-2">Welcome to Aggarwal Store</h1>
                <p className="text-base md:text-lg text-gray-600 mb-6 md:mb-8 max-w-2xl mx-auto px-4">Your neighborhood kirana store, now online! Fresh vegetables, dairy, chocolates, and more delivered to your door.</p>
                <Link to="/categories" className="inline-block bg-secondary text-white px-6 md:px-8 py-3 md:py-3 rounded-full text-base md:text-lg font-semibold hover:bg-orange-600 transition shadow-lg min-h-[44px] min-w-[120px]">
                    Shop Now
                </Link>
            </section>

            {/* All Products Section */}
            <section className="container mx-auto px-4">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8 border-l-4 border-primary pl-4">All Products</h2>
                {loading ? (
                    <p className="text-center text-gray-500">Loading specials...</p>
                ) : popularProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                        {popularProducts.map(product => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-gray-500">Check back soon for our special Safal Matar and Chocolate stocks!</p>
                )}
            </section>

            {/* Categories Teaser */}
            <section className="container mx-auto px-4">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8 border-l-4 border-primary pl-4">Browse Categories</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                    {['Matar (Frozen)', 'Chocolates', 'Shampoo', 'Noodles'].map(cat => (
                        <Link to="/categories" key={cat} className="block">
                            <div className="bg-white p-4 md:p-6 rounded-xl shadow border border-gray-100 text-center hover:shadow-md transition cursor-pointer min-h-[80px] flex items-center justify-center">
                                <h3 className="font-semibold text-base md:text-lg">{cat}</h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
