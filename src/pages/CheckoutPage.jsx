import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import CheckoutSteps from '../components/CheckoutSteps';
import { CreditCard, Truck, CheckCircle } from 'lucide-react';
import { clearCart } from '../store/cartSlice';
import { addOrder } from '../store/orderSlice';

const CheckoutPage = () => {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const { items: cartItems, totalAmount: cartTotalAmount } = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    // Check for direct buy item
    const directItem = location.state?.directItem;
    const items = directItem ? [directItem] : cartItems;
    const totalAmount = directItem ? directItem.price * directItem.quantity : cartTotalAmount;

    const [address, setAddress] = useState({
        fullName: '',
        addressLine: '',
        city: '',
        zipCode: '',
        country: ''
    });

    const [payment, setPayment] = useState({
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    const handleAddressSubmit = (e) => {
        e.preventDefault();
        setStep(2);
    };

    const handlePaymentSubmit = (e) => {
        e.preventDefault();
        setStep(3);
    };

    const handlePlaceOrder = () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);

            const newOrder = {
                id: Date.now().toString(),
                date: new Date().toISOString(),
                items: [...items],
                totalAmount: totalAmount,
                address: { ...address }
            };


            dispatch(addOrder(newOrder));
            // Only clear cart if it wasn't a direct purchase
            if (!directItem) {
                dispatch(clearCart());
            }
            alert("Order Placed Successfully!");
            navigate('/profile');
        }, 2000);
    };

    if (items.length === 0 && step !== 3) {
        // Redirect if loaded directly
        navigate('/cart');
        return null;
    }

    return (
        <div className="max-w-3xl mx-auto">
            <h1 className="text-2xl font-bold text-center text-gray-900 mb-8">Checkout</h1>
            <CheckoutSteps currentStep={step} />

            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-gray-100 mt-12">
                {step === 1 && (
                    <form onSubmit={handleAddressSubmit}>
                        <div className="flex items-center gap-2 mb-6 text-xl font-bold text-gray-800">
                            <Truck className="w-6 h-6 text-primary" />
                            <h2>Shipping Address</h2>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input
                                    required
                                    type="text"
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/50 outline-none"
                                    value={address.fullName}
                                    onChange={e => setAddress({ ...address, fullName: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                                <input
                                    required
                                    type="text"
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/50 outline-none"
                                    value={address.addressLine}
                                    onChange={e => setAddress({ ...address, addressLine: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                                    <input
                                        required
                                        type="text"
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/50 outline-none"
                                        value={address.city}
                                        onChange={e => setAddress({ ...address, city: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Zip Code</label>
                                    <input
                                        required
                                        type="text"
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/50 outline-none"
                                        value={address.zipCode}
                                        onChange={e => setAddress({ ...address, zipCode: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="w-full mt-8 bg-primary text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition">
                            Next: Payment
                        </button>
                    </form>
                )}

                {step === 2 && (
                    <form onSubmit={handlePaymentSubmit}>
                        <div className="flex items-center gap-2 mb-6 text-xl font-bold text-gray-800">
                            <CreditCard className="w-6 h-6 text-primary" />
                            <h2>Payment Details</h2>
                        </div>

                        <div className="p-4 bg-blue-50 text-blue-800 rounded-lg mb-6 text-sm">
                            This is a demo. Enter dummy details.
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="0000 0000 0000 0000"
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/50 outline-none"
                                    value={payment.cardNumber}
                                    onChange={e => setPayment({ ...payment, cardNumber: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Expiry</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="MM/YY"
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/50 outline-none"
                                        value={payment.expiry}
                                        onChange={e => setPayment({ ...payment, expiry: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="123"
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/50 outline-none"
                                        value={payment.cvv}
                                        onChange={e => setPayment({ ...payment, cvv: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 mt-8">
                            <button
                                type="button"
                                onClick={() => setStep(1)}
                                className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-50 transition"
                            >
                                Back
                            </button>
                            <button
                                type="submit"
                                className="flex-1 bg-primary text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition"
                            >
                                Next: Review
                            </button>
                        </div>
                    </form>
                )}

                {step === 3 && (
                    <div>
                        <div className="flex items-center gap-2 mb-6 text-xl font-bold text-gray-800">
                            <CheckCircle className="w-6 h-6 text-primary" />
                            <h2>Review Order</h2>
                        </div>

                        <div className="space-y-4 mb-8">
                            <div className="border-b pb-4">
                                <h3 className="font-semibold text-gray-700 mb-2">Shipping to:</h3>
                                <p className="text-gray-600">{address.fullName}</p>
                                <p className="text-gray-600">{address.addressLine}, {address.city}, {address.zipCode}</p>
                            </div>

                            <div>
                                <h3 className="font-semibold text-gray-700 mb-3">Items:</h3>
                                {items.map(item => (
                                    <div key={item.id} className="flex justify-between py-2 text-sm text-gray-600">
                                        <span>{item.quantity}x {item.title}</span>
                                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                                <div className="border-t mt-3 pt-3 flex justify-between font-bold text-lg text-gray-900">
                                    <span>Total:</span>
                                    <span>${totalAmount.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 mt-8">
                            <button
                                onClick={() => setStep(2)}
                                className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-50 transition"
                                disabled={loading}
                            >
                                Back
                            </button>
                            <button
                                onClick={handlePlaceOrder}
                                disabled={loading}
                                className="flex-1 bg-secondary text-white py-3 rounded-lg font-bold hover:bg-emerald-600 transition flex justify-center items-center"
                            >
                                {loading ? 'Processing...' : 'Place Order'}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CheckoutPage;
