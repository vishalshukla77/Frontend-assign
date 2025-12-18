import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { useAuth } from '../context/AuthContext';
import { clearCart } from '../store/cartSlice';

const Navbar = () => {
    const { user, logout } = useAuth();
    const totalQuantity = useSelector((state) => state.cart.totalQuantity);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLogout = () => {
        logout();
        dispatch(clearCart());
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link to="/" className="text-2xl font-bold text-primary">
                        ShopWave
                    </Link>

                    <div className="flex items-center space-x-6">
                        <Link to="/products" className="text-gray-600 hover:text-primary transition">
                            Products
                        </Link>

                        {user ? (
                            <>
                                <Link to="/cart" className="relative text-gray-600 hover:text-primary transition">
                                    <ShoppingCart className="h-6 w-6" />
                                    {totalQuantity > 0 && (
                                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                            {totalQuantity}
                                        </span>
                                    )}
                                </Link>

                                <Link to="/profile" className="flex items-center space-x-2 hover:bg-gray-50 p-2 rounded-lg transition-colors">
                                    <User className="h-5 w-5 text-gray-500" />
                                    <span className="text-sm font-medium text-gray-700 hidden sm:block">{user.name}</span>
                                </Link>

                                <button
                                    onClick={handleLogout}
                                    className="text-gray-500 hover:text-red-500 transition"
                                    title="Logout"
                                >
                                    <LogOut className="h-5 w-5" />
                                </button>
                            </>
                        ) : (
                            <div className="flex space-x-4">
                                <Link to="/login" className="text-gray-600 px-4 py-2 hover:text-primary font-medium">
                                    Login
                                </Link>
                                <Link to="/signup" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
