import React from 'react';
import { SlidersHorizontal, X } from 'lucide-react';

const Filters = ({ filters, setFilters, categories, minPrice, maxPrice, onClose }) => {
    const handleCategoryChange = (category) => {
        setFilters(prev => ({ ...prev, category }));
    };

    const handlePriceChange = (e) => {
        setFilters(prev => ({ ...prev, priceRange: parseInt(e.target.value) }));
    };

    const handleSearchChange = (e) => {
        setFilters(prev => ({ ...prev, search: e.target.value }));
    };

    return (
        <div className="md:bg-blue-800 md:gradient-to-br scrollbar-hide md:from-indigo-700 md:to-indigo-900 text-white p-6 md:h-[80vh] rounded-2xl md:shadow-xl md:der md:der-indigo-500/30 md:overflow-hidden flex flex-col relative">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-indigo-500/30">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-500/20 rounded-lg">
                        <SlidersHorizontal className="w-5 h-5 text-indigo-200" />
                    </div>
                    <h3 className="font-bold text-lg tracking-wide">Filters</h3>
                </div>
                {onClose && (
                    <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors lg:hidden">
                        <X className="w-5 h-5 text-white" />
                    </button>
                )}
            </div>

            <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide space-y-8">
                {/* Search */}
                <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-indigo-300 mb-3">Search</label>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Find products..."
                            className="w-full pl-4 pr-4 py-3 bg-indigo-900/50 border border-indigo-500/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent text-sm transition-all placeholder-indigo-400/70"
                            value={filters.search}
                            onChange={handleSearchChange}
                        />
                    </div>
                </div>

                {/* Price Range */}
                <div>
                    <div className="flex justify-between items-end mb-4">
                        <label className="text-xs font-semibold uppercase tracking-wider text-indigo-300">Max Price</label>
                        <span className="text-sm font-bold bg-indigo-500/20 px-2 py-1 rounded text-indigo-100">${filters.priceRange}</span>
                    </div>
                    <input
                        type="range"
                        min={0}
                        max={2000}
                        step={50}
                        value={filters.priceRange}
                        onChange={handlePriceChange}
                        className="w-full h-2 bg-indigo-900/50 rounded-lg appearance-none cursor-pointer accent-indigo-400 hover:accent-indigo-300 transition-colors"
                    />
                    <div className="flex justify-between text-[10px] uppercase font-medium text-indigo-400 mt-2">
                        <span>$0</span>
                        <span>$2000+</span>
                    </div>
                </div>

                {/* Rating Filter */}
                <div>
                    <div className="flex justify-between items-end mb-4">
                        <label className="text-xs font-semibold uppercase tracking-wider text-indigo-300">Min Rating</label>
                        <span className="text-sm font-bold bg-yellow-500/20 px-2 py-1 rounded text-yellow-200">{filters.minRating} ★</span>
                    </div>
                    <input
                        type="range"
                        min={0}
                        max={5}
                        step={0.5}
                        value={filters.minRating}
                        onChange={(e) => setFilters(prev => ({ ...prev, minRating: parseFloat(e.target.value) }))}
                        className="w-full h-2 bg-indigo-900/50 rounded-lg appearance-none cursor-pointer accent-yellow-400 hover:accent-yellow-300 transition-colors"
                    />
                    <div className="flex justify-between text-[10px] uppercase font-medium text-indigo-400 mt-2">
                        <span>0 Stars</span>
                        <span>5 Stars</span>
                    </div>
                </div>

                {/* Categories */}
                <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-indigo-300 mb-3">Categories</label>
                    <div className="space-y-1">
                        <label className={`flex items-center p-2 rounded-lg cursor-pointer transition-all ${filters.category === '' ? 'bg-indigo-500/20 translate-x-1' : 'hover:bg-indigo-800/30 hover:translate-x-1'}`}>
                            <input
                                type="radio"
                                name="category"
                                checked={filters.category === ''}
                                onChange={() => handleCategoryChange('')}
                                className="hidden"
                            />
                            <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${filters.category === '' ? 'border-indigo-400' : 'border-indigo-600'}`}>
                                {filters.category === '' && <div className="w-2 h-2 rounded-full bg-indigo-400" />}
                            </div>
                            <span className={`text-sm ${filters.category === '' ? 'text-white font-medium' : 'text-indigo-300'}`}>All Categories</span>
                        </label>
                        {categories.map((cat) => (
                            <label key={cat} className={`flex items-center p-2 rounded-lg cursor-pointer transition-all ${filters.category === cat ? 'bg-indigo-500/20 translate-x-1' : 'hover:bg-indigo-800/30 hover:translate-x-1'}`}>
                                <input
                                    type="radio"
                                    name="category"
                                    checked={filters.category === cat}
                                    onChange={() => handleCategoryChange(cat)}
                                    className="hidden"
                                />
                                <div className={`w-4 h-4 rounded-full border-2 mr-3 flex items-center justify-center ${filters.category === cat ? 'border-indigo-400' : 'border-indigo-600'}`}>
                                    {filters.category === cat && <div className="w-2 h-2 rounded-full bg-indigo-400" />}
                                </div>
                                <span className={`text-sm capitalize ${filters.category === cat ? 'text-white font-medium' : 'text-indigo-300'}`}>{cat}</span>
                            </label>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Filters;
