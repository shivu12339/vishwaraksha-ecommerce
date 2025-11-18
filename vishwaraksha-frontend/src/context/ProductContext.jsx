import React, { createContext, useState, useEffect } from 'react';
import { productService } from '../services/productService';

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.fetchAllProducts();
      setProducts(data);
      setError(null);
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getProductById = async (id) => {
    try {
      return await productService.fetchProductById(id);
    } catch (error) {
      console.error('Error fetching product:', error);
      return null;
    }
  };

  const searchProducts = async (query) => {
    try {
      setSearchQuery(query);
      const results = await productService.searchProducts(query);
      return results;
    } catch (error) {
      console.error('Search error:', error);
      return [];
    }
  };

  const filterByCategory = (category) => {
    setSelectedCategory(category);
  };

  const getFilteredProducts = () => {
    let filtered = products;

    if (selectedCategory) {
      filtered = productService.filterByCategory(filtered, selectedCategory);
    }

    if (searchQuery) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const getCategories = () => {
    return [...new Set(products.map((p) => p.category))];
  };

  const value = {
    products,
    loading,
    error,
    selectedCategory,
    searchQuery,
    fetchProducts,
    getProductById,
    searchProducts,
    filterByCategory,
    getFilteredProducts,
    getCategories,
  };

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
};
