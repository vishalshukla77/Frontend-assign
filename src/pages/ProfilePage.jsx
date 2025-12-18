import React from 'react';
import { useSelector } from 'react-redux';
import { useAuth } from '../context/AuthContext';
import { Package, User } from 'lucide-react';

const ProfilePage = () => {
    const { user } = useAuth();
    const { orders } = useSelector((state) => state.order);

    return (
        <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">My Account</h1>

            {/* Profile Info */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8 flex items-center gap-6">
                <div className="bg-indigo-100 p-4 rounded-full">
                    <User className="w-12 h-12 text-indigo-600" />
                </div>
                <div>
                    <h2 className="text-xl font-semibold text-gray-900">{user?.name}</h2>
                    <p className="text-gray-500">{user?.email}</p>
                </div>
            </div>

            {/* Order History */}
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Package className="w-6 h-6" />
                Order History
            </h2>

            {orders.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm p-8 text-center border border-gray-100">
                    <p className="text-gray-500 mb-4">You haven't placed any orders yet.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-gray-50 px-6 py-4 flex justify-between items-center text-sm text-gray-500">
                                <div>
                                    <span className="font-medium text-gray-900">Order ID:</span> #{order.id}
                                </div>
                                <div>
                                    {new Date(order.date).toLocaleDateString()}
                                </div>
                            </div>
                            <div className="p-6">
                                <ul className="divide-y divide-gray-100">
                                    {order.items.map((item) => (
                                        <li key={item.id} className="py-4 flex gap-4">
                                            <img src={item.image || item.thumbnail || (item.images && item.images[0])} alt={item.title} className="w-16 h-16 object-contain rounded-md bg-white border" />
                                            <div className="flex-1">
                                                <h3 className="text-gray-900 font-medium">{item.title}</h3>
                                                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                            </div>
                                            <p className="font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-4 pt-4 border-t flex justify-between items-center">
                                    <span className="font-semibold text-gray-900">Total Amount</span>
                                    <span className="text-xl font-bold text-indigo-600">${order.totalAmount.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProfilePage;
