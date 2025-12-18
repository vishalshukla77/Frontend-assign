import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart, updateQuantity } from '../store/cartSlice';
import { Star, ShoppingCart, ArrowLeft, Plus, Minus, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductDetailPage = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(0);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const cartItems = useSelector((state) => state.cart.items);
    const cartItem = cartItems.find((item) => item.id === product?.id);
    const quantity = cartItem ? cartItem.quantity : 0;

    const handleIncrement = () => {
        dispatch(addToCart(product));
    };

    const handleDecrement = () => {
        if (quantity > 1) {
            dispatch(updateQuantity({ id: product.id, quantity: quantity - 1 }));
        } else {
            dispatch(removeFromCart(product.id));
        }
    };

    const handleBuyNow = () => {
        const itemImage = product.thumbnail || (product.images && product.images[0]);
        navigate('/checkout', { state: { directItem: { ...product, quantity: 1, image: itemImage } } });
    };

    useEffect(() => {
        // Fetch single product details directly
        const fetchProduct = async () => {
            try {
                const res = await fetch(`https://dummyjson.com/products/${id}`);
                const data = await res.json();
                setProduct(data);
            } catch (error) {
                console.error("Failed to fetch product", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) {
        return <div className="flex justify-center items-center h-96">Loading...</div>;
    }

    if (!product) {
        return <div>Product not found</div>;
    }

    return (
        <div className="max-w-7xl mx-auto">

            <div className="bg-white md:my-6 rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <Link to="/products" className="inline-flex mt-4 ml-8 items-center text-gray-600 hover:text-primary">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Products
                </Link>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">

                    {/* Image Gallery */}
                    <div className="space-y-4">
                        <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden flex items-center justify-center border border-gray-100">
                            <img
                                src={product.images ? product.images[selectedImage] : product.thumbnail}
                                alt={product.title}
                                className="w-full h-full object-contain"
                            />
                        </div>
                        {product.images && product.images.length > 1 && (
                            <div className="flex gap-4 overflow-x-auto pb-2">
                                {product.images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedImage(idx)}
                                        className={`flex-shrink-0 w-20 h-20 rounded-md border-2 overflow-hidden ${selectedImage === idx ? 'border-primary' : 'border-transparent'
                                            }`}
                                    >
                                        <img src={img} alt="" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div>
                        <div className="mb-2">
                            <span className="text-sm font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-full capitalize">
                                {product.category}
                            </span>
                        </div>

                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>

                        <div className="flex items-center gap-4 mb-6">
                            <div className="flex items-center bg-yellow-50 px-2 py-1 rounded-md">
                                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                                <span className="ml-1 font-bold text-gray-700">{product.rating}</span>
                            </div>
                            <span className="text-gray-400">|</span>
                            <span className="text-gray-500">Stock: {product.stock}</span>
                        </div>

                        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                            {product.description}
                        </p>

                        <div className="flex items-end gap-4 mb-8">
                            <span className="text-4xl font-bold text-gray-900">${product.price}</span>
                            {product.discountPercentage > 0 && (
                                <span className="text-lg text-green-600 font-medium mb-1">
                                    {product.discountPercentage}% OFF
                                </span>
                            )}
                        </div>

                        <div className="flex gap-4">
                            {quantity > 0 ? (
                                <div className="flex-1 bg-indigo-600 text-white font-bold py-4 rounded-xl flex items-center justify-between px-6 shadow-md">
                                    <button
                                        onClick={handleDecrement}
                                        className="p-2 hover:bg-indigo-700 rounded-full transition-colors"
                                        aria-label="Decrease quantity"
                                    >
                                        <Minus className="w-6 h-6" />
                                    </button>
                                    <span className="text-2xl font-bold">{quantity}</span>
                                    <button
                                        onClick={handleIncrement}
                                        className="p-2 hover:bg-indigo-700 rounded-full transition-colors"
                                        aria-label="Increase quantity"
                                    >
                                        <Plus className="w-6 h-6" />
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={() => dispatch(addToCart(product))}
                                    className="flex-1 bg-primary hover:bg-indigo-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition transform active:scale-95 shadow-md"
                                >
                                    <ShoppingCart className="w-5 h-5" />
                                    Add to Cart
                                </button>
                            )}

                            <button
                                onClick={handleBuyNow}
                                className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition transform active:scale-95 shadow-md"
                            >
                                <Zap className="w-5 h-5 fill-current" />
                                Buy Now
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;
