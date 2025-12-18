import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Plus, Minus } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart, updateQuantity } from '../store/cartSlice';

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.items);
    const cartItem = cartItems.find((item) => item.id === product.id);
    const quantity = cartItem ? cartItem.quantity : 0;

    const handleAddToCart = (e) => {
        e.preventDefault();
        dispatch(addToCart(product));
    };

    const handleIncrement = (e) => {
        e.preventDefault();
        dispatch(addToCart(product));
    };

    const handleDecrement = (e) => {
        e.preventDefault();
        if (quantity > 1) {
            dispatch(updateQuantity({ id: product.id, quantity: quantity - 1 }));
        } else {
            dispatch(removeFromCart(product.id));
        }
    };

    return (
        <Link to={`/product/${product.id}`} className="block group">
            <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition duration-200 overflow-hidden h-full flex flex-col">
                <div className="relative pt-[100%] bg-gray-100 p-4">
                    <img
                        src={product.thumbnail || product.images[0]}
                        alt={product.title}
                        className="absolute top-0 left-0 w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                    />
                </div>

                <div className="p-4 flex flex-col flex-grow">
                    <p className="text-sm text-gray-500 mb-1 capitalize">{product.category}</p>
                    <h3 className="font-semibold text-gray-900 mb-1 truncate" title={product.title}>
                        {product.title}
                    </h3>

                    <div className="flex items-center mb-2">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                    </div>

                    <div className="mt-auto flex items-center justify-between">
                        <span className="text-lg font-bold text-primary">${product.price}</span>
                        {quantity > 0 ? (
                            <div className="flex items-center bg-indigo-600 rounded-full text-white shadow-md">
                                <button
                                    onClick={handleDecrement}
                                    className="p-1 md:p-1.5 hover:bg-indigo-700 rounded-l-full transition-colors"
                                    aria-label="Decrease quantity"
                                >
                                    <Minus className="w-5 h-5 md:w-4 md:h-4" />
                                </button>
                                <span className="px-2 md:px-1 min-w-[1.5rem] text-center font-bold text-sm">
                                    {quantity}
                                </span>
                                <button
                                    onClick={handleIncrement}
                                    className="p-1 md:p-1.5 hover:bg-indigo-700 rounded-r-full transition-colors"
                                    aria-label="Increase quantity"
                                >
                                    <Plus className="w-5 h-5 md:w-4 md:h-4" />
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={handleAddToCart}
                                className="bg-gray-100 hover:bg-primary hover:text-white text-gray-800 px-3 py-2 md:py-1.5 rounded-full text-sm font-medium transition-colors flex items-center gap-2"
                                aria-label="Add to cart"
                            >
                                <ShoppingCart className="w-5 h-5 md:w-4 md:h-4" />
                                <span className="hidden md:inline">Add to Cart</span>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
