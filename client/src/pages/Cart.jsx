import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, totalAmount, totalItems } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleProceed = () => {
        if (!user) {
            navigate('/login?redirect=checkout');
        } else {
            navigate('/checkout');
        }
    };

    if (cart.length === 0) {
        return (
            <div className="container mx-auto px-4 py-12 md:py-16 text-center">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
                <p className="text-gray-600 mb-6 md:mb-8">Looks like you haven't added any items yet.</p>
                <Link to="/" className="inline-block bg-primary text-white px-6 py-3 rounded hover:bg-green-700 transition min-h-[44px]">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-6 md:py-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8">Shopping Cart ({totalItems} items)</h2>

            <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
                {/* Cart Items */}
                <div className="flex-1 space-y-3 md:space-y-4">
                    {cart.map((item) => {
                        if (!item || !item.product) return null;
                        return (
                            <div key={item.product._id} className="bg-white p-3 md:p-4 rounded-lg shadow flex items-center gap-3 md:gap-4">
                                <div className="w-16 h-16 md:w-24 md:h-24 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                                    {item.product.image && <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-base md:text-lg font-semibold truncate">{item.product.name}</h3>
                                    <p className="text-sm text-gray-500">₹{item.product.price} / unit</p>
                                    {/* Mobile: Show quantity controls and total below name */}
                                    <div className="flex items-center gap-3 mt-2 md:hidden">
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                                                className="bg-gray-200 px-3 py-2 rounded hover:bg-gray-300 min-h-[44px] min-w-[44px] flex items-center justify-center font-bold"
                                            >-</button>
                                            <span className="font-medium w-8 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                                                className="bg-gray-200 px-3 py-2 rounded hover:bg-gray-300 min-h-[44px] min-w-[44px] flex items-center justify-center font-bold"
                                            >+</button>
                                        </div>
                                        <div className="flex-1 text-right">
                                            <p className="font-bold text-base md:text-lg">₹{item.product.price * item.quantity}</p>
                                            <button
                                                onClick={() => removeFromCart(item.product._id)}
                                                className="text-red-500 text-sm hover:underline mt-1 min-h-[44px] flex items-center justify-end ml-auto"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                {/* Desktop: Show quantity controls in row */}
                                <div className="hidden md:flex items-center gap-3">
                                    <button
                                        onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                                        className="bg-gray-200 px-3 py-2 rounded hover:bg-gray-300 min-h-[44px] min-w-[44px]"
                                    >-</button>
                                    <span className="font-medium w-8 text-center">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                                        className="bg-gray-200 px-3 py-2 rounded hover:bg-gray-300 min-h-[44px] min-w-[44px]"
                                    >+</button>
                                </div>
                                <div className="hidden md:block text-right min-w-[100px]">
                                    <p className="font-bold text-lg">₹{item.product.price * item.quantity}</p>
                                    <button
                                        onClick={() => removeFromCart(item.product._id)}
                                        className="text-red-500 text-sm hover:underline mt-1"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Summary */}
                <div className="w-full lg:w-80 h-fit bg-white p-5 md:p-6 rounded-lg shadow-lg border border-gray-100 sticky bottom-0 lg:top-24">
                    <h3 className="text-lg md:text-xl font-bold mb-4">Order Summary</h3>
                    <div className="flex justify-between mb-2">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="font-medium">₹{totalAmount}</span>
                    </div>
                    <div className="flex justify-between mb-4">
                        <span className="text-gray-600">Shipping</span>
                        <span className="text-green-600 font-medium">Free</span>
                    </div>
                    <div className="border-t border-gray-200 pt-4 mb-6 flex justify-between">
                        <span className="text-lg md:text-xl font-bold">Total</span>
                        <span className="text-lg md:text-xl font-bold text-primary">₹{totalAmount}</span>
                    </div>

                    <button
                        onClick={handleProceed}
                        className="w-full bg-secondary text-white py-3 md:py-3 rounded font-bold hover:bg-orange-600 transition min-h-[44px] text-base md:text-base"
                    >
                        Proceed to Bill
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
