import toast from 'react-hot-toast';
import { addToCart, removeFromCart } from './cartSlice';

export const toastMiddleware = () => (next) => (action) => {
    if (addToCart.match(action)) {
        toast.success(`Added ${action.payload.title} to cart`);
    } else if (removeFromCart.match(action)) {
        toast.success("Item removed from cart");
    }

    return next(action);
};
