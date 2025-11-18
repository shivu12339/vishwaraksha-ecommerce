import { productApi } from '../api/productApi';
import axiosInstance from '../api/axiosConfig';
import { getImageUrl } from "../utils/imageUrl";

// ⛔ OLD: product.image
// ✅ NEW: map all images[] → full URLs
const mapProductImages = (product) => ({
  ...product,
  images: product?.images?.length
    ? product.images.map((img) => getImageUrl(img))
    : [],
});

export const productService = {
  fetchAllProducts: async (category = null) => {
    try {
      const products = await productApi.getAllProducts();
      const mapped = products.map(mapProductImages);

      return category
        ? mapped.filter((p) => p.category === category)
        : mapped;

    } catch (error) {
      console.error('Error fetching products:', error);

      const dummy = getDummyProducts().map(mapProductImages);

      return category
        ? dummy.filter((p) => p.category === category)
        : dummy;
    }
  },

  fetchProductById: async (id) => {
    try {
      const product = await productApi.getProductById(id);
      return mapProductImages(product);

    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);

      const dummy = getDummyProducts().map(mapProductImages);
      return dummy.find((p) => p.id === Number(id)) || null;
    }
  },

  searchProducts: async (query) => {
    try {
      const products = await productApi.searchProducts(query);
      return products.map(mapProductImages);

    } catch (error) {
      console.error('Error searching products:', error);

      const dummy = getDummyProducts().map(mapProductImages);
      return dummy.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase())
      );
    }
  },

  createProduct: async (productData) => {
    const response = await axiosInstance.post('/products', productData);
    return mapProductImages(response.data);
  },

  updateProduct: async (id, productData) => {
    const response = await axiosInstance.put(`/products/${id}`, productData);
    return mapProductImages(response.data);
  },

  deleteProduct: async (id) => {
    const response = await axiosInstance.delete(`/products/${id}`);
    return response.data;
  },

  filterByCategory: (products, category) => {
    if (!category) return products;
    return products.filter((p) => p.category === category);
  },
};

// --------------------
// DUMMY fallback products
// Updated to use images[]
// --------------------
const getDummyProducts = () => [
  {
    id: 1,
    name: 'Herbal mix shikakai powder',
    description:
      '8 natural ingredients: shikakai, reeta, methi, hibiscus, rose, vattiver, lemon peel, Arappu.',
    price: 170,
    originalPrice: 200,
    weight: 450,
    category: 'Hair Nutrition',
    images: ['shikakai-powder.jpg'],
    inStock: true,
    rating: 4.5,
    reviews: 150,
  },
  {
    id: 2,
    name: 'Herbal shikakai paste',
    description: 'Herbal shikakai paste made of 6 natural ingredients.',
    price: 89,
    originalPrice: 110,
    weight: 400,
    category: 'Hair Nutrition',
    images: ['shikakai-paste.jpg'],
    inStock: true,
    rating: 4.7,
    reviews: 200,
  },
  {
    id: 3,
    name: 'Vanilla lip balm',
    description: 'Pure butter, oils, and ghee for soft lips.',
    price: 79,
    originalPrice: 99,
    weight: 5,
    category: 'Lip Balm',
    images: ['lip-balm.jpg'],
    inStock: true,
    rating: 4.3,
    reviews: 85,
  },
  {
    id: 4,
    name: 'Herbal hair pack powder',
    description: 'Herbal hair pack made of 18 natural herbal ingredients.',
    price: 89,
    originalPrice: 120,
    weight: 100,
    category: 'Fash Wash',
    images: ['hair-pack.jpg'],
    inStock: true,
    rating: 4.6,
    reviews: 120,
  },
];
