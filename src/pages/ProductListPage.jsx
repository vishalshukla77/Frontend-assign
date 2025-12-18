import React, { useEffect, useState, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, resetProducts } from '../store/productSlice';
import ProductCard from '../components/ProductCard';
import Filters from '../components/Filters';
import { Loader2, Filter } from 'lucide-react';

const ProductListPage = () => {
    const dispatch = useDispatch();
    const { items, status, hasMore } = useSelector((state) => state.products);
    const [page, setPage] = useState(1);
    const observer = useRef();

    const [filters, setFilters] = useState({
        search: '',
        category: '',
        priceRange: 2000,
        minRating: 0,
    });
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    // Unique categories from items (in a real app, fetch these from API)
    const categories = [...new Set(items.map(p => p.category))];

    // Debounce Search
    useEffect(() => {
        const timer = setTimeout(() => {
            dispatch(resetProducts());
            dispatch(fetchProducts({ page: 1, search: filters.search }));
            setPage(1);
        }, 500); // 500ms debounce

        return () => clearTimeout(timer);
    }, [filters.search, dispatch]);

    // Infinite Scroll Fetch (Next Pages)
    // We need to disable this effect when search changes effectively, or coordinate them.
    // The previous implementation was a bit simple.
    // Let's rely on `page` state changes for infinite scroll, but we need to ensure we don't double fetch on initial load.
    // Actually, separating Initial Load/Search from Infinite Scroll is better.

    // NOTE: The above useEffect handles the initial load AND search changes because filters.search changes.
    // But what about scrolling?

    const lastElementRef = useCallback((node) => {
        if (status === 'loading') return;
        if (observer.current) observer.current.disconnect();
        observer.current = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && hasMore) {
                setPage(prev => {
                    const nextPage = prev + 1;
                    dispatch(fetchProducts({ page: nextPage, search: filters.search }));
                    return nextPage;
                });
            }
        });
        if (node) observer.current.observe(node);
    }, [status, hasMore, dispatch, filters.search]);

    // Filter Logic (Client Side for facets, Server side for Search)
    const filteredProducts = items.filter(product => {
        // Search is now handled by API
        // const matchesSearch = product.title.toLowerCase().includes(filters.search.toLowerCase());
        const matchesCategory = filters.category ? product.category === filters.category : true;
        const matchesPrice = product.price <= filters.priceRange;
        const matchesRating = product.rating >= filters.minRating;
        return matchesCategory && matchesPrice && matchesRating;
    });

    const banners = [
        {
            id: 1,
            title: "Pure Silence.",
            desc: "Sony WH-1000XM5. World-class noise cancellation tailored to you.",
            price: "$349",
            cta: "Shop Now",
            image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=1180&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            color: "from-black/90",
            url: "/product/94"
        },
        {
            id: 2,
            title: "SuperC Air.",
            desc: "The new MacBook Air M2. Strikingly thin and fast.",
            price: "$1199",
            cta: "Shop Now",
            image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            color: "from-gray-900/90",
            url: "/product/78"
        },
        {
            id: 3,
            title: "Walk on Air.",
            desc: "Nike Air Max 270. Legendary comfort. Bold visuals.",
            price: "$150",
            cta: "Shop Now",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
            color: "from-red-900/90",
            url: "/product/186"
        }
    ];

    return (
        <div className="flex flex-col gap-6 m-6">
            {/* Carousel Banner */}
            <div className="w-full overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory flex gap-4">
                {banners.map((banner) => (
                    <div
                        key={banner.id}
                        className="relative flex-shrink-0 w-[95%] md:w-[90%] h-[40vh] md:h-80 rounded-2xl overflow-hidden shadow-lg group snap-center"
                    >
                        <img
                            src={banner.image}
                            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-r ${banner.color} to-transparent flex items-center px-8 md:px-12`}>
                            <div className="max-w-lg animate-slide-up" style={{ animationFillMode: 'forwards', animationDelay: '0.2s' }}>
                                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-white mb-4 border border-white/30">
                                    Featured Product
                                </span>
                                <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-2 tracking-tight drop-shadow-md">
                                    {banner.title}
                                </h2>
                                <p className="text-gray-200 text-lg md:text-xl font-medium mb-4 drop-shadow-sm">
                                    {banner.desc}
                                </p>
                                <div className="flex items-center gap-4">
                                    <span className="text-2xl font-bold text-white">{banner.price}</span>
                                    <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-bold shadow-md hover:bg-gray-100 hover:shadow-xl transition-all transform hover:-translate-y-1" >
                                        <Link to={banner.url}>{banner.cta}</Link>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Mobile Filter Drawer */}
                {showMobileFilters && (
                    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
                        {/* Backdrop */}
                        <div
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                            onClick={() => setShowMobileFilters(false)}
                        />
                        {/* Drawer */}
                        <div className="fixed inset-y-0 left-0 w-[85%] max-w-xs bg-indigo-900 shadow-2xl animate-slide-in-left z-50 transform transition-transform border-r border-indigo-700">
                            <Filters
                                filters={filters}
                                setFilters={setFilters}
                                categories={categories}
                                onClose={() => setShowMobileFilters(false)}
                            />
                        </div>
                    </div>
                )}

                {/* Desktop Sidebar Filters */}
                <aside className="hidden lg:block w-64 flex-shrink-0">
                    <div className="sticky top-24">
                        <Filters
                            filters={filters}
                            setFilters={setFilters}
                            categories={categories}
                        />
                    </div>
                </aside>

                {/* Main Content */}
                <div className="flex-1">
                    <div className="sticky md:static top-16 z-30 bg-gray-50 md:bg-transparent mb-6 -mx-2 py-2 px-2 flex flex-col sm:flex-row justify-between items-center gap-4 transition-all">
                        <div className="flex items-center gap-4 w-full sm:w-auto justify-between">
                            <h1 className="text-2xl font-bold text-gray-900">Products</h1>
                            {/* Mobile Filter Toggle */}
                            <button
                                onClick={() => setShowMobileFilters(true)}
                                className="lg:hidden flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors text-sm font-medium"
                            >
                                <Filter className="w-4 h-4" />
                                Filters
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                        {filteredProducts.map((product, index) => {
                            if (filteredProducts.length === index + 1) {
                                return (
                                    <div ref={lastElementRef} key={product.id}>
                                        <ProductCard product={product} />
                                    </div>
                                );
                            }
                            return <ProductCard key={product.id} product={product} />;
                        })}
                    </div>

                    {status === 'loading' && (
                        <div className="flex justify-center py-8">
                            <Loader2 className="w-8 h-8 animate-spin text-primary" />
                        </div>
                    )}

                    {!hasMore && filteredProducts.length > 0 && (
                        <p className="text-center text-gray-500 py-8">No more products to load.</p>
                    )}

                    {filteredProducts.length === 0 && status !== 'loading' && (
                        <div className="text-center py-12">
                            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductListPage;
