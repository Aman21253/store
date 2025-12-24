import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const Checkout = () => {
    const { cart, totalAmount, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [address, setAddress] = useState('');
    const [loading, setLoading] = useState(false);

    if (!user) {
        navigate('/login?redirect=checkout');
        return null;
    }

    if (cart.length === 0) {
        navigate('/');
        return null;
    }

    const handleRazorpayPayment = async () => {
        try {
            setLoading(true);

            // Create order on backend
            const orderResponse = await api.post('/payment/create-order', {
                amount: totalAmount,
                currency: 'INR'
            });

            if (!orderResponse.data.success) {
                throw new Error('Failed to create payment order');
            }

            const { orderId, amount, currency, key } = orderResponse.data;

            // Razorpay options
            const options = {
                key: key,
                amount: amount,
                currency: currency,
                name: 'Aggarwal Store',
                description: 'Order Payment',
                order_id: orderId,
                handler: async function (response) {
                    try {
                        // Verify payment on backend
                        const verifyResponse = await api.post('/payment/verify', {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature
                        });

                        if (verifyResponse.data.success) {
                            // Payment verified, place order
                            await placeOrder({
                                paymentMethod: 'Razorpay',
                                paymentStatus: 'PAID',
                                razorpayOrderId: response.razorpay_order_id,
                                razorpayPaymentId: response.razorpay_payment_id
                            });
                        } else {
                            throw new Error('Payment verification failed');
                        }
                    } catch (error) {
                        console.error('Payment verification error:', error);
                        alert('Payment verification failed. Please contact support.');
                        setLoading(false);
                    }
                },
                prefill: {
                    name: user.username || '',
                    email: user.email || '',
                    contact: ''
                },
                theme: {
                    color: '#2E7D32'
                },
                modal: {
                    ondismiss: function () {
                        setLoading(false);
                    }
                }
            };

            // Open Razorpay checkout
            const razorpay = new window.Razorpay(options);
            razorpay.on('payment.failed', function (response) {
                alert(`Payment Failed: ${response.error.description}`);
                setLoading(false);
            });
            razorpay.open();

        } catch (error) {
            console.error('Razorpay payment error:', error);
            alert('Failed to initiate payment. Please try again.');
            setLoading(false);
        }
    };

    const placeOrder = async (paymentDetails = {}) => {
        if (!user) {
            alert('Please login to place an order');
            navigate('/login');
            return;
        }

        try {
            // Filter out any items that might have missing product data
            const validItems = cart
                .filter(item => item.product && item.product._id)
                .map(item => ({
                    product: item.product._id,
                    quantity: Number(item.quantity) || 1
                }));

            if (validItems.length === 0) {
                alert('Your cart is empty or contains invalid items');
                return;
            }

            const orderData = {
                user: user._id || user.id,
                items: validItems,
                totalAmount: Number(totalAmount) || 0,
                paymentMethod: paymentDetails.paymentMethod || paymentMethod,
                shippingAddress: address,
                paymentStatus: paymentDetails.paymentStatus || (paymentMethod === 'COD' ? 'PENDING' : 'PAID'),
                razorpayOrderId: paymentDetails.razorpayOrderId || null,
                razorpayPaymentId: paymentDetails.razorpayPaymentId || null
            };

            console.log('Final Order Data being sent:', orderData);
            const response = await api.post('/orders', orderData);

            if (response.data) {
                clearCart();
                alert('Order placed successfully! 🎉');
                navigate('/');
            }
        } catch (error) {
            console.error('Order placement error details:', error.response?.data || error);
            const errorDetail = error.response?.data?.details;
            let detailStr = '';
            if (errorDetail) {
                detailStr = '\n\nDetails:\n' + Object.values(errorDetail).filter(Boolean).join('\n');
            }
            const errorMsg = error.response?.data?.message || error.message || 'Failed to place order';
            alert(`❌ Failed to place order: ${errorMsg}${detailStr}`);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Submit button clicked. Payment Method:', paymentMethod);

        if (!address.trim()) {
            alert('❌ Please enter a shipping address');
            return;
        }

        if (paymentMethod === 'Razorpay') {
            await handleRazorpayPayment();
        } else {
            console.log('Initiating COD process...');
            setLoading(true);
            await placeOrder({ paymentMethod: 'COD', paymentStatus: 'PENDING' });
        }
    };

    return (
        <div className="container mx-auto px-4 py-6 md:py-8 max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8 text-center">Checkout / Bill</h2>

            <div className="bg-white p-5 md:p-6 rounded-lg shadow-md border border-gray-100">
                <h3 className="text-lg md:text-xl font-semibold mb-4 md:mb-5">Billing Details</h3>
                <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                    <div>
                        <label className="block text-gray-700 font-medium mb-2 text-sm md:text-base">Shipping Address</label>
                        <textarea
                            required
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:ring-2 focus:ring-primary h-24 text-base"
                            placeholder="Enter your full address"
                        ></textarea>
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-3 text-sm md:text-base">Payment Option</label>
                        <div className="space-y-3">
                            <label className="flex items-center space-x-3 p-4 border rounded cursor-pointer hover:bg-gray-50 min-h-[56px] transition">
                                <input
                                    type="radio"
                                    name="payment"
                                    value="COD"
                                    checked={paymentMethod === 'COD'}
                                    onChange={() => setPaymentMethod('COD')}
                                    className="form-radio text-primary h-5 w-5"
                                />
                                <div className="flex items-center gap-2 flex-1">
                                    <span className="font-semibold text-base">Cash On Delivery (COD)</span>
                                    <span className="text-xs text-gray-500">Pay when you receive</span>
                                </div>
                            </label>

                            <label className="flex items-center space-x-3 p-4 border-2 border-blue-500 bg-blue-50 rounded cursor-pointer hover:bg-blue-100 min-h-[56px] transition">
                                <input
                                    type="radio"
                                    name="payment"
                                    value="Razorpay"
                                    checked={paymentMethod === 'Razorpay'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className="form-radio text-blue-600 h-5 w-5"
                                />
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold text-base">Online Payment</span>
                                        <span className="bg-green-600 text-white text-xs px-2 py-1 rounded font-medium">Secure</span>
                                    </div>
                                    <p className="text-xs text-gray-600 mt-1">Cards, UPI, Net Banking, Wallets</p>
                                </div>
                                <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                </svg>
                            </label>
                        </div>
                    </div>

                    {paymentMethod === 'Razorpay' && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
                            <div className="flex items-start gap-2">
                                <svg className="w-5 h-5 text-blue-600 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                                </svg>
                                <div className="flex-1">
                                    <p className="font-medium text-blue-900 text-sm">Secure Online Payment</p>
                                    <p className="text-xs text-blue-700 mt-1">
                                        Click "Pay Now" to proceed to our secure payment gateway. You can pay using Credit/Debit Cards, UPI (PhonePe, Google Pay, Paytm), Net Banking, or Wallets.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="bg-gray-50 p-4 rounded mt-4">
                        <div className="flex justify-between text-base md:text-lg font-bold">
                            <span>Total Amount:</span>
                            <span className="text-primary">₹{totalAmount}</span>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-3 md:py-3 rounded font-bold text-base md:text-lg transition min-h-[48px] ${paymentMethod === 'Razorpay'
                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                            : 'bg-primary text-white hover:bg-green-700'
                            } ${loading ? 'opacity-70 cursor-wait' : ''}`}
                    >
                        {loading ? '⏳ Processing...' : (paymentMethod === 'Razorpay' ? '💳 Pay Now' : '✓ Confirm Order')}
                    </button>

                    {paymentMethod === 'Razorpay' && (
                        <p className="text-xs text-center text-gray-500">
                            🔒 Powered by Razorpay • Your payment information is secure
                        </p>
                    )}
                </form>
            </div>
        </div>
    );
};

export default Checkout;
