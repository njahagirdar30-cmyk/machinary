import React, { useState, useMemo } from 'react';
import { Search, Filter, Grid, List, ChevronDown, Star } from 'lucide-react';
import productsData from '../data/all_products.json';

interface Product {
  category: string;
  product_name: string;
  product_url: string;
  price: number | null;
  specifications: Record<string, string>;
  images: string[];
}

export default function ProductListing() {
  const [products] = useState<Product[]>(productsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  // Get unique categories
  const categories = useMemo(() => {
    const cats = ['All', ...new Set(products.map(p => p.category))];
    return cats;
  }, [products]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const matchesSearch = product.product_name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.product_name.localeCompare(b.product_name);
        case 'category':
          return a.category.localeCompare(b.category);
        default:
          return 0;
      }
    });

    return filtered;
  }, [products, searchTerm, selectedCategory, sortBy]);

  const ProductCard = ({ product }: { product: Product }) => (
    <div className="group bg-gradient-to-br from-electric-800 to-electric-900 rounded-2xl overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(56,189,248,0.3)] transition-all duration-500 transform hover:-translate-y-2 border border-electric-700/50">
      <div className="aspect-video overflow-hidden relative">
        {product.images.length > 0 ? (
          <img
            src={product.images[0]}
            alt={product.product_name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-electric-700 to-electric-800 flex items-center justify-center">
            <div className="text-electric-400 text-4xl">📦</div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-electric-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      
      <div className="p-6">
        <div className="mb-3">
          <span className="px-3 py-1 bg-gradient-to-r from-neon-500/20 to-cyber-500/20 text-neon-400 text-xs font-semibold rounded-full border border-neon-500/30">
            {product.category}
          </span>
        </div>
        
        <h3 className="text-lg font-bold text-white mb-3 line-clamp-2 group-hover:text-neon-400 transition-colors">
          {product.product_name}
        </h3>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-neon-400 fill-current" />
            ))}
          </div>
          
          <button className="px-4 py-2 bg-gradient-to-r from-cyber-600/20 to-neon-600/20 text-neon-400 rounded-full text-sm font-semibold hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] hover:scale-105 transition-all duration-300 border border-neon-500/30">
            View Details
          </button>
        </div>
      </div>
    </div>
  );

  const ProductListItem = ({ product }: { product: Product }) => (
    <div className="bg-gradient-to-r from-electric-800 to-electric-900 rounded-xl p-6 shadow-xl hover:shadow-[0_0_30px_rgba(56,189,248,0.2)] transition-all duration-300 border border-electric-700/50">
      <div className="flex items-center space-x-6">
        <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
          {product.images.length > 0 ? (
            <img
              src={product.images[0]}
              alt={product.product_name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-electric-700 to-electric-800 flex items-center justify-center">
              <div className="text-electric-400 text-2xl">📦</div>
            </div>
          )}
        </div>
        
        <div className="flex-1">
          <div className="mb-2">
            <span className="px-2 py-1 bg-gradient-to-r from-neon-500/20 to-cyber-500/20 text-neon-400 text-xs font-semibold rounded-full border border-neon-500/30">
              {product.category}
            </span>
          </div>
          <h3 className="text-lg font-bold text-white mb-2 hover:text-neon-400 transition-colors">
            {product.product_name}
          </h3>
          <div className="flex items-center space-x-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-neon-400 fill-current" />
            ))}
          </div>
        </div>
        
        <button className="px-6 py-3 bg-gradient-to-r from-cyber-600/20 to-neon-600/20 text-neon-400 rounded-full font-semibold hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] hover:scale-105 transition-all duration-300 border border-neon-500/30">
          View Details
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-electric-900 pt-24 pb-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-neon-400 via-cyber-400 to-neon-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(56,189,248,0.8)]">
            Our Products
          </h1>
          <p className="text-xl text-electric-300 max-w-2xl mx-auto">
            Discover our complete range of industrial machinery and equipment
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-gradient-to-r from-electric-800 to-electric-900 rounded-2xl p-6 mb-8 shadow-2xl border border-electric-700/50">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-electric-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-electric-700/50 border border-electric-600 rounded-xl text-white placeholder-electric-400 focus:outline-none focus:border-neon-500 focus:shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-all"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="appearance-none bg-electric-700/50 border border-electric-600 rounded-xl px-4 py-3 pr-10 text-white focus:outline-none focus:border-neon-500 focus:shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-all"
              >
                {categories.map(category => (
                  <option key={category} value={category} className="bg-electric-800">
                    {category}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-electric-400 w-5 h-5 pointer-events-none" />
            </div>

            {/* Sort */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-electric-700/50 border border-electric-600 rounded-xl px-4 py-3 pr-10 text-white focus:outline-none focus:border-neon-500 focus:shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-all"
              >
                <option value="name" className="bg-electric-800">Sort by Name</option>
                <option value="category" className="bg-electric-800">Sort by Category</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-electric-400 w-5 h-5 pointer-events-none" />
            </div>

            {/* View Mode */}
            <div className="flex bg-electric-700/50 rounded-xl p-1 border border-electric-600">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === 'grid'
                    ? 'bg-gradient-to-r from-neon-500 to-cyber-600 text-white shadow-[0_0_15px_rgba(56,189,248,0.5)]'
                    : 'text-electric-400 hover:text-neon-400'
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === 'list'
                    ? 'bg-gradient-to-r from-neon-500 to-cyber-600 text-white shadow-[0_0_15px_rgba(56,189,248,0.5)]'
                    : 'text-electric-400 hover:text-neon-400'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-electric-300">
            Showing <span className="text-neon-400 font-semibold">{filteredProducts.length}</span> products
          </p>
        </div>

        {/* Products Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {filteredProducts.map((product, index) => (
              <ProductListItem key={index} product={product} />
            ))}
          </div>
        )}

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-white mb-2">No products found</h3>
            <p className="text-electric-400">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}