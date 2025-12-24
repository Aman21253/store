import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const AdminOrders = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState('All');

    useEffect(() => {
        // Check if user is admin
        if (!user || user.role !== 'admin') {
            navigate('/');
            return;
        }

        fetchOrders();
    }, [user, navigate]);

    const fetchOrders = async () => {
        try {
            const response = await api.get('/orders');
            setOrders(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Failed to fetch orders', error);
            setLoading(false);
        }
    };

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            await api.patch(`/orders/${orderId}/status`, { status: newStatus });
            // Refresh orders
            fetchOrders();
            alert('Order status updated successfully!');
        } catch (error) {
            console.error('Failed to update status', error);
            alert('Failed to update order status');
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending': return 'bg-yellow-100 text-yellow-800';
            case 'Processing': return 'bg-blue-100 text-blue-800';
            case 'Shipped': return 'bg-purple-100 text-purple-800';
            case 'Delivered': return 'bg-green-100 text-green-800';
            case 'Cancelled': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getPaymentStatusColor = (status) => {
        switch (status) {
            case 'PAID': return 'bg-green-100 text-green-800';
            case 'PENDING': return 'bg-yellow-100 text-yellow-800';
            case 'FAILED': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const filteredOrders = filterStatus === 'All'
        ? orders
        : orders.filter(order => order.status === filterStatus);

    if (loading) {
        return (
            <div className="container mx-auto py-12 md:py-20 text-center px-4">
                <p className="text-lg">Loading orders...</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-6 md:py-8">
            <div className="mb-6 md:mb-8">
                <h1 className="text-2xl md:text-3xl font-bold text-primary mb-2">Orders Management</h1>
                <p className="text-gray-600 text-sm md:text-base">View and manage all customer orders</p>
            </div>

            {/* Filter Buttons */}
            <div className="bg-white p-4 rounded-lg shadow mb-6 overflow-x-auto">
                <div className="flex gap-2 min-w-max">
                    {['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(status => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={`px-4 py-2 rounded font-medium text-sm transition min-h-[44px] ${filterStatus === status
                                    ? 'bg-primary text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                        >
                            {status} {status === 'All' && `(${orders.length})`}
                        </button>
                    ))}
                </div>
            </div>

            {/* Orders List */}
            {filteredOrders.length === 0 ? (
                <div className="bg-white p-8 rounded-lg shadow text-center">
                    <p className="text-gray-500">No orders found for this filter.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredOrders.map(order => (
                        <div key={order._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                            {/* Order Header */}
                            <div className="bg-gray-50 p-4 border-b flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                                <div className="space-y-1">
                                    <p className="text-xs text-gray-500 font-mono">Order #{order._id.slice(-8)}</p>
                                    <p className="text-sm text-gray-600">
                                        {new Date(order.createdAt).toLocaleString('en-IN', {
                                            dateStyle: 'medium',
                                            timeStyle: 'short'
                                        })}
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                                        {order.status}
                                    </span>
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPaymentStatusColor(order.paymentStatus)}`}>
                                        {order.paymentStatus}
                                    </span>
                                </div>
                            </div>

                            {/* Order Details */}
                            <div className="p-4 md:p-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                    {/* Customer Info */}
                                    <div>
                                        <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                                            </svg>
                                            Customer Details
                                        </h3>
                                        <p className="text-sm text-gray-600"><strong>Name:</strong> {order.user?.username || 'N/A'}</p>
                                        <p className="text-sm text-gray-600"><strong>Email:</strong> {order.user?.email || 'N/A'}</p>
                                    </div>

                                    {/* Payment Info */}
                                    <div>
                                        <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z" />
                                            </svg>
                                            Payment Details
                                        </h3>
                                        <p className="text-sm text-gray-600"><strong>Method:</strong> {order.paymentMethod}</p>
                                        <p className="text-sm text-gray-600">
                                            <strong>Total:</strong> <span className="text-primary font-bold">₹{order.totalAmount}</span>
                                        </p>
                                        {order.razorpayPaymentId && (
                                            <p className="text-xs text-gray-500 font-mono mt-1">
                                                ID: {order.razorpayPaymentId.slice(0, 20)}...
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Shipping Address */}
                                <div className="mb-4">
                                    <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                                        </svg>
                                        Shipping Address
                                    </h3>
                                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded border">
                                        {order.shippingAddress}
                                    </p>
                                </div>

                                {/* Items */}
                                <div className="mb-4">
                                    <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                                        </svg>
                                        Order Items ({order.items.length})
                                    </h3>
                                    <div className="space-y-2">
                                        {order.items.map((item, index) => (
                                            <div key={index} className="flex items-center gap-3 bg-gray-50 p-3 rounded">
                                                {item.product?.image && (
                                                    <img
                                                        src={item.product.image}
                                                        alt={item.product.name}
                                                        className="w-12 h-12 object-cover rounded"
                                                    />
                                                )}
                                                <div className="flex-1">
                                                    <p className="font-medium text-sm">{item.product?.name || 'Product N/A'}</p>
                                                    <p className="text-xs text-gray-600">Quantity: {item.quantity}</p>
                                                </div>
                                                <p className="font-semibold text-sm">₹{item.product?.price * item.quantity}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Status Update */}
                                <div className="border-t pt-4">
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Update Order Status:</label>
                                    <div className="flex flex-col sm:flex-row gap-2">
                                        {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(status => (
                                            <button
                                                key={status}
                                                onClick={() => handleStatusChange(order._id, status)}
                                                disabled={order.status === status}
                                                className={`flex-1 px-4 py-2 rounded font-medium text-sm transition min-h-[44px] ${order.status === status
                                                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                                        : 'bg-primary text-white hover:bg-green-700'
                                                    }`}
                                            >
                                                {status}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AdminOrders;
