import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const navigate = useNavigate();
    const { user } = useAuth();

    const handleDelete = async (e) => {
        e.stopPropagation();
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await api.delete(`/products/${product._id}`);
                window.location.reload(); // Simple refresh to show updated list
            } catch (error) {
                console.error("Failed to delete product", error);
                alert("Failed to delete product");
            }
        }
    };

    const handleEdit = (e) => {
        e.stopPropagation();
        navigate(`/admin/edit-product/${product._id}`);
    };

    const handleBuyNow = (e) => {
        e.stopPropagation(); // Prevent Link click if wrapped
        addToCart(product);
        alert(`${product.name} prepared for checkout!`);
        navigate('/cart');
    };

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
            <Link to={`/product/${product._id}`} className="block relative h-48 overflow-hidden bg-gray-100 flex items-center justify-center group">
                {product.image ? (
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                    <span className="text-gray-400">No Image</span>
                )}
            </Link>
            <div className="p-4 flex flex-col flex-grow">
                <Link to={`/product/${product._id}`}>
                    <h3 className="text-lg font-semibold text-gray-800 hover:text-primary transition line-clamp-2">{product.name}</h3>
                </Link>
                <p className="text-sm text-gray-500 mb-2">{product.category?.name || 'General'}</p>

                <div className="mt-auto pt-4">
                    <div className="flex justify-between items-center mb-3">
                        <span className="text-xl font-bold text-primary">₹{product.price}</span>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={() => {
                                console.log('DEBUG: Product Object:', product);
                                if (!product) {
                                    alert('❌ Error: No product data found');
                                    return;
                                }
                                if (!product._id && !product.id) {
                                    alert(`❌ Error: Product ID missing\nData: ${JSON.stringify(product).slice(0, 50)}...`);
                                    return;
                                }
                                try {
                                    addToCart(product);
                                    alert(`✅ Added to cart: ${product.name}`);
                                } catch (err) {
                                    console.error('Add to cart failed:', err);
                                    alert(`❌ Error adding to cart: ${err.message}`);
                                }
                            }}
                            disabled={product.inStock === false}
                            className="flex-1 px-3 py-2 rounded text-sm font-medium border border-primary text-primary hover:bg-green-50 transition min-h-[44px] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Add
                        </button>
                        <button
                            onClick={handleBuyNow}
                            disabled={product.inStock === false}
                            className="flex-1 px-3 py-2 rounded text-sm font-medium bg-secondary text-white hover:bg-orange-600 transition min-h-[44px] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Buy Now
                        </button>
                    </div>
                    {user?.role === 'admin' && (
                        <div className="flex gap-2 mt-2">
                            <button
                                onClick={handleEdit}
                                className="flex-1 px-3 py-2 rounded text-sm font-medium bg-blue-100 text-blue-600 hover:bg-blue-200 transition min-h-[44px]"
                            >
                                Edit
                            </button>
                            <button
                                onClick={handleDelete}
                                className="flex-1 px-3 py-2 rounded text-sm font-medium bg-red-100 text-red-600 hover:bg-red-200 transition min-h-[44px]"
                            >
                                Delete
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
