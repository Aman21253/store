import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await api.get(`/products/${id}`);
                setProduct(res.data);
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch product", error);
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleBuyNow = () => {
        addToCart(product);
        alert(`${product.name} prepared for checkout!`);
        navigate('/cart');
    };

    if (loading) return <div className="text-center py-12 md:py-20">Loading...</div>;
    if (!product) return <div className="text-center py-12 md:py-20">Product not found</div>;

    return (
        <div className="container mx-auto px-4 py-6 md:py-12">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row max-w-5xl mx-auto">
                {/* Image Section */}
                <div className="md:w-1/2 h-64 md:h-96 bg-gray-100 flex items-center justify-center p-6 md:p-8">
                    {product.image ? (
                        <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain" />
                    ) : (
                        <span className="text-gray-400 text-lg md:text-xl">No Image Available</span>
                    )}
                </div>

                {/* Details Section */}
                <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-center">
                    <span className="text-xs md:text-sm text-secondary font-bold uppercase tracking-wider mb-2">
                        {product.category?.name || 'General'}
                    </span>
                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-3 md:mb-4">{product.name}</h1>

                    <p className="text-gray-600 text-base md:text-lg mb-5 md:mb-6 leading-relaxed">
                        {product.description || 'No description available for this product.'}
                    </p>

                    <div className="flex items-end gap-3 md:gap-4 mb-6 md:mb-8">
                        <span className="text-3xl md:text-4xl font-bold text-primary">₹{product.price}</span>
                        {product.inStock ? (
                            <span className="text-green-600 font-medium bg-green-100 px-3 py-1 rounded-full text-xs md:text-sm mb-1 md:mb-2">In Stock</span>
                        ) : (
                            <span className="text-red-500 font-medium bg-red-100 px-3 py-1 rounded-full text-xs md:text-sm mb-1 md:mb-2">Out of Stock</span>
                        )}
                    </div>

                    <div className="flex flex-col md:flex-row gap-3 md:gap-4">
                        <button
                            onClick={() => {
                                try {
                                    addToCart(product);
                                    alert(`✅ ${product.name} added to cart!`);
                                } catch (err) {
                                    console.error('Add to cart failed:', err);
                                    alert('❌ Failed to add to cart.');
                                }
                            }}
                            disabled={product.inStock === false}
                            className="w-full md:flex-1 bg-white border-2 border-primary text-primary py-3 rounded-lg font-bold hover:bg-green-50 transition disabled:opacity-50 disabled:cursor-not-allowed min-h-[48px] text-base"
                        >
                            Add to Cart
                        </button>
                        <button
                            onClick={handleBuyNow}
                            disabled={product.inStock === false}
                            className="w-full md:flex-1 bg-primary text-white py-3 rounded-lg font-bold hover:bg-green-700 transition shadow-md disabled:opacity-50 disabled:cursor-not-allowed min-h-[48px] text-base"
                        >
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
