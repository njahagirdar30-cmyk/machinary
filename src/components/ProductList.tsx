import React, { useState, useMemo } from 'react';
import { Filter, ArrowUpDown } from 'lucide-react';
import productsData from '../data/all_products.json';

interface Product {
  category: string;
  product_name: string;
  product_url: string;
  price: number | null;
  specifications: Record<string, string>;
  images: string[];
}

const ProductList = () => {
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('name');

  const products: Product[] = productsData;
  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = useMemo(() => {
    let result = products;
    
    if (filter !== 'All') {
      result = result.filter(p => p.category === filter);
    }

    return result.sort((a, b) => {
      if (sort === 'name') return a.product_name.localeCompare(b.product_name);
      if (sort === 'category') return a.category.localeCompare(b.category);
      return 0;
    });
  }, [filter, sort]);

  return (
    <div className="min-h-screen bg-electric-900 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-bold mb-12 text-center bg-gradient-to-r from-neon-400 via-cyber-400 to-neon-500 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(56,189,248,0.8)]">
          Our Machinery
        </h2>
        
        <div className="bg-gradient-to-r from-electric-800 to-electric-900 rounded-2xl p-6 mb-8 shadow-2xl border border-electric-700/50">
          <div className="flex justify-center gap-8 flex-wrap">
            <div className="flex items-center">
              <label className="mr-3 text-neon-400 font-semibold flex items-center gap-2">
                <Filter className="w-4 h-4" /> Category:
              </label>
              <select 
                value={filter} 
                onChange={(e) => setFilter(e.target.value)}
                className="px-4 py-2 bg-electric-700/50 border border-electric-600 rounded-xl text-white focus:outline-none focus:border-neon-500 focus:shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-all"
              >
                {categories.map(c => <option key={c} value={c} className="bg-electric-800">{c}</option>)}
              </select>
            </div>
            <div className="flex items-center">
              <label className="mr-3 text-neon-400 font-semibold flex items-center gap-2">
                <ArrowUpDown className="w-4 h-4" /> Sort By:
              </label>
              <select 
                value={sort} 
                onChange={(e) => setSort(e.target.value)}
                className="px-4 py-2 bg-electric-700/50 border border-electric-600 rounded-xl text-white focus:outline-none focus:border-neon-500 focus:shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-all"
              >
                <option value="name" className="bg-electric-800">Name</option>
                <option value="category" className="bg-electric-800">Category</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product, index) => (
            <div key={index} className="group bg-gradient-to-br from-electric-800 to-electric-900 rounded-2xl overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(56,189,248,0.3)] transition-all duration-500 transform hover:-translate-y-2 border border-electric-700/50">
              <div className="aspect-video overflow-hidden relative">
                {product.images && product.images.length > 0 ? (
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
                
                <p className="text-neon-400 text-lg font-bold mb-4 drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]">
                  {product.price ? `$${product.price.toLocaleString()}` : 'Contact for Price'}
                </p>
                
                <button className="w-full px-4 py-2 bg-gradient-to-r from-cyber-600/20 to-neon-600/20 text-neon-400 rounded-full text-sm font-semibold hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] hover:scale-105 transition-all duration-300 border border-neon-500/30">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;