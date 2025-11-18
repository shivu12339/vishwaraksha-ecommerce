import axiosInstance from "./axiosConfig";

export const productApi = {
  getAllProducts: async () => {
    try {
      const { data } = await axiosInstance.get("/products");
      return data;
    } catch (error) {
      console.error("Error fetching products:", error);
      throw error;
    }
  },

  getProductById: async (id) => {
    try {
      const { data } = await axiosInstance.get(`/products/${id}`);
      return data;
    } catch (error) {
      console.error(`Error fetching product with id ${id}:`, error);
      throw error;
    }
  },

  getProductsByCategory: async (category) => {
    try {
      const { data } = await axiosInstance.get(`/products/category/${category}`);
      return data;
    } catch (error) {
      console.error(`Error fetching products for category "${category}":`, error);
      throw error;
    }
  },

  searchProducts: async (query) => {
    try {
      const { data } = await axiosInstance.get("/products/search", {
        params: { q: query }, // safer than string concatenation
      });
      return data;
    } catch (error) {
      console.error(`Error searching products with query "${query}":`, error);
      throw error;
    }
  },
};
