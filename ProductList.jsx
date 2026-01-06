import React, { useState, useMemo } from 'react';
import { FaFilter, FaSort } from 'react-icons/fa';
import productsData from './src/data/all_products.json';

const ProductList = () => {
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('name');

  const categories = ['All', ...new Set(productsData.map(p => p.category))];

  const filteredProducts = useMemo(() => {
    let result = productsData;
    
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
    <div className="min-h-screen bg-[#121212] text-white p-8 font-sans">
      <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#FFD700] text-center mb-8 uppercase tracking-[2px] text-3xl drop-shadow-[0_0_10px_rgba(255,215,0,0.3)] animate-pulse">Our Machinery</h2>
      
      <div className="flex justify-center gap-8 mb-12 flex-wrap">
        <div className="flex items-center">
          <label className="mr-2 text-[#FFD700] font-semibold flex items-center gap-2"><FaFilter /> Category:</label>
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 bg-[#1E1E1E] border border-[#FFD700] text-white rounded focus:outline-none"
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex items-center">
          <label className="mr-2 text-[#FFD700] font-semibold flex items-center gap-2"><FaSort /> Sort By:</label>
          <select 
            value={sort} 
            onChange={(e) => setSort(e.target.value)}
            className="px-4 py-2 bg-[#1E1E1E] border border-[#FFD700] text-white rounded focus:outline-none"
          >
            <option value="name">Name</option>
            <option value="category">Category</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8">
        {filteredProducts.map((product, index) => (
          <div key={index} className="bg-[#1E1E1E] border border-[#333] rounded-lg p-6 text-center transition-all duration-500 hover:-translate-y-2 hover:border-[#FFD700] hover:shadow-[0_0_30px_rgba(255,215,0,0.2)] group" style={{ animation: `fadeIn 0.5s ease-out ${index * 0.1}s both` }}>
            <div className="bg-[#2a2a2a] h-[180px] flex items-center justify-center mb-4 text-[#555] rounded overflow-hidden">
              {product.images && product.images.length > 0 ? (
                <img src={product.images[0]} alt={product.product_name} className="w-full h-full object-cover" />
              ) : (
                <span>📦</span>
              )}
            </div>
            <h3 className="my-2 text-xl font-semibold group-hover:text-[#FFD700] transition-colors line-clamp-2">{product.product_name}</h3>
            <p className="text-[#AAAAAA] text-sm mb-2">{product.category}</p>
            <p className="text-[#FFD700] text-lg font-bold my-4 drop-shadow-[0_0_5px_rgba(255,215,0,0.5)]">
              {product.price ? `$${product.price.toLocaleString()}` : 'Contact for Price'}
            </p>
            <button className="bg-transparent border-2 border-[#FFD700] text-[#FFD700] px-6 py-2 font-bold uppercase tracking-wider transition-all duration-300 hover:bg-[#FFD700] hover:text-[#121212] hover:shadow-[0_0_20px_#FFD700]">View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;