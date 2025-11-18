import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Upload, X } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';

const AdminProductForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    weight: '',
    category: 'Hair Nutrition',
    images: [],               // 🔥 Multiple images (URLs for edit mode)
    inStock: true,
    ingredients: '',
    rating: 0,
    reviews: 0,
  });

  const [selectedImages, setSelectedImages] = useState([]); // 🔥 Files selected for upload
  const [imagePreview, setImagePreview] = useState([]);     // 🔥 Previews for UI
  const [loading, setLoading] = useState(false);

  const categories = [
    'Hair Nutrition',
    'Lip Balm',
    'Fash Wash',
    'Natural Cosmetics',
    'Skin Care',
    'Hair Oil',
  ];

  // Load product for edit
  useEffect(() => {
    if (isEdit) loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      const res = await axios.get(`/api/admin/products/${id}`);
      setFormData(res.data);

      // Preload existing images
      setImagePreview(res.data.images || []);
    } catch (err) {
      toast.error('Failed to load product');
      navigate('/admin/products');
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // MULTIPLE IMAGE SELECTION
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    setSelectedImages((prev) => [...prev, ...files]);

    const previews = files.map((file) => URL.createObjectURL(file));

    setImagePreview((prev) => [...prev, ...previews]);
  };

  // Remove selected image preview
  const removeImage = (index) => {
    setImagePreview((prev) => prev.filter((_, i) => i !== index));
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  };

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = new FormData();
      payload.append("product", JSON.stringify(formData));

      // Append only new images
      selectedImages.forEach((file) => {
        payload.append("images", file);
      });

      if (isEdit) {
        await axios.put(`/api/admin/products/${id}`, payload, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Product updated successfully!");
      } else {
        await axios.post(`/api/admin/products`, payload, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Product created successfully!");
      }

      navigate("/admin/products");
    } catch (err) {
      console.error(err);
      toast.error("Failed to save product. Please check your input.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        
        {/* Back Button */}
        <button
          onClick={() => navigate('/admin/products')}
          className="flex items-center text-gray-600 hover:text-gray-800 mb-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Products
        </button>

        <div className="bg-white rounded-lg shadow-md p-6">
          
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            {isEdit ? "Edit Product" : "Add New Product"}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* MULTIPLE IMAGE UPLOAD */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Product Images
              </label>

              {/* Images Preview */}
              <div className="flex flex-wrap gap-4 mb-4">
                {imagePreview.map((src, index) => (
                  <div key={index} className="relative">
                    <img
                      src={src}
                      alt="Preview"
                      className="w-32 h-32 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Upload Button */}
              <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg inline-flex items-center space-x-2">
                <Upload className="w-5 h-5" />
                <span>Upload Images</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>

            {/* NAME */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Product Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>

            {/* DESCRIPTION */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>

            {/* GRID INPUTS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Price (₹) *
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  step="0.01"
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Original Price (₹)
                </label>
                <input
                  type="number"
                  name="originalPrice"
                  value={formData.originalPrice}
                  onChange={handleChange}
                  step="0.01"
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Weight *
                </label>
                <input
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Ingredients */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Ingredients
              </label>
              <textarea
                name="ingredients"
                value={formData.ingredients}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>

            {/* In Stock */}
            <div className="flex items-center">
              <input
                type="checkbox"
                name="inStock"
                checked={formData.inStock}
                onChange={handleChange}
                className="w-4 h-4"
              />
              <label className="ml-2 text-gray-700 font-medium">In Stock</label>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
              >
                {loading ? "Saving..." : isEdit ? "Update Product" : "Create Product"}
              </button>

              <button
                type="button"
                onClick={() => navigate('/admin/products')}
                className="px-6 py-3 border border-gray-400 rounded-lg font-semibold hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>

          </form>

        </div>
      </div>
    </div>
  );
};

export default AdminProductForm;
