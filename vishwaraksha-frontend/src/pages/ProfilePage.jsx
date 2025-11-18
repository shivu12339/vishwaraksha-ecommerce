import React, { useState, useEffect } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Edit2,
  Save,
  X,
  Package,
  Heart,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { userService } from "../services/userService";
import { toast } from "react-toastify";
import PageLayout from "../components/layout/PageLayout";
import Loading from "../components/common/Loading";

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });
  const [orderStats, setOrderStats] = useState({
    total: 0,
    pending: 0,
    delivered: 0,
    totalSpent: 0,
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        city: user.city || "",
        pincode: user.pincode || "",
      });
      fetchOrderStats();
    }
  }, [user]);

  const fetchOrderStats = async () => {
    try {
      const stats = await userService.getUserOrderStats();
      setOrderStats(stats);
    } catch (error) {
      console.error("Error fetching order stats:", error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await userService.updateProfile(formData);
      updateUser(formData);
      setEditing(false);
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error("Failed to update profile");
      console.error("Error updating profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      address: user.address || "",
      city: user.city || "",
      pincode: user.pincode || "",
    });
    setEditing(false);
  };

  return (
    <PageLayout title="My Profile" subtitle="Manage your account information">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10">
          {/* Left Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6 sm:p-8">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white text-2xl sm:text-3xl font-bold">
                    {user?.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                      {user?.name}
                    </h2>
                    <p className="text-gray-600 text-sm sm:text-base">
                      {user?.email}
                    </p>
                  </div>
                </div>

                {/* Edit/Cancel */}
                {!editing ? (
                  <button
                    onClick={() => setEditing(true)}
                    className="flex items-center justify-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 text-sm sm:text-base transition"
                  >
                    <Edit2 className="w-4 h-4" />
                    <span>Edit Profile</span>
                  </button>
                ) : (
                  <button
                    onClick={handleCancel}
                    className="flex items-center justify-center space-x-2 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 text-sm sm:text-base transition"
                  >
                    <X className="w-4 h-4" />
                    <span>Cancel</span>
                  </button>
                )}
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit}>
                <div className="space-y-8">
                  {/* Personal Info */}
                  <section>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                      <User className="w-5 h-5 text-green-600 mr-2" />
                      Personal Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-gray-700 font-medium">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          disabled={!editing}
                          required
                          className={`mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 ${
                            !editing ? "bg-gray-50" : ""
                          }`}
                        />
                      </div>

                      <div>
                        <label className="text-sm text-gray-700 font-medium">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          disabled
                          className="mt-1 w-full px-4 py-2 border rounded-lg bg-gray-50 cursor-not-allowed"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Email cannot be changed
                        </p>
                      </div>

                      <div>
                        <label className="text-sm text-gray-700 font-medium">
                          Phone *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          disabled={!editing}
                          required
                          pattern="[0-9]{10}"
                          className={`mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 ${
                            !editing ? "bg-gray-50" : ""
                          }`}
                        />
                      </div>
                    </div>
                  </section>

                  {/* Address Info */}
                  <section>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                      <MapPin className="w-5 h-5 text-green-600 mr-2" />
                      Address Information
                    </h3>
                    <div className="space-y-4">
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        disabled={!editing}
                        rows="3"
                        className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 ${
                          !editing ? "bg-gray-50" : ""
                        }`}
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                          type="text"
                          name="city"
                          placeholder="City"
                          value={formData.city}
                          onChange={handleChange}
                          disabled={!editing}
                          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 ${
                            !editing ? "bg-gray-50" : ""
                          }`}
                        />
                        <input
                          type="text"
                          name="pincode"
                          placeholder="Pincode"
                          value={formData.pincode}
                          onChange={handleChange}
                          disabled={!editing}
                          pattern="[0-9]{6}"
                          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 ${
                            !editing ? "bg-gray-50" : ""
                          }`}
                        />
                      </div>
                    </div>
                  </section>

                  {/* Save Button */}
                  {editing && (
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center justify-center space-x-2 bg-green-600 text-white px-6 sm:px-8 py-3 rounded-lg hover:bg-green-700 transition disabled:opacity-50"
                      >
                        {loading ? (
                          <>
                            <div className="animate-spin h-5 w-5 border-b-2 border-white rounded-full"></div>
                            <span>Saving...</span>
                          </>
                        ) : (
                          <>
                            <Save className="w-5 h-5" />
                            <span>Save Changes</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Right Section */}
          <div className="space-y-6">
            {/* Stats */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Order Statistics
              </h3>
              <div className="space-y-4">
                {[
                  { label: "Total Orders", value: orderStats.total, icon: <Package className="w-6 h-6 text-blue-600" />, bg: "bg-blue-50" },
                  { label: "Pending", value: orderStats.pending, icon: "⏳", bg: "bg-yellow-50" },
                  { label: "Delivered", value: orderStats.delivered, icon: "✅", bg: "bg-green-50" },
                  { label: "Total Spent", value: `₹${orderStats.totalSpent.toLocaleString("en-IN")}`, icon: "💰", bg: "bg-purple-50" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-4 rounded-lg ${item.bg}`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{item.icon}</div>
                      <div>
                        <p className="text-sm text-gray-600">{item.label}</p>
                        <p className="text-xl font-semibold text-gray-800">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Quick Links
              </h3>
              <div className="space-y-2">
                {[
                  { href: "/orders", icon: <Package className="w-5 h-5 text-gray-600" />, label: "My Orders" },
                  { href: "/wishlist", icon: <Heart className="w-5 h-5 text-gray-600" />, label: "Wishlist" },
                  { href: "/products", icon: <span className="text-xl">🌿</span>, label: "Browse Products" },
                ].map((link, idx) => (
                  <a
                    key={idx}
                    href={link.href}
                    className="block p-3 rounded-lg hover:bg-gray-50 flex items-center justify-between transition"
                  >
                    <div className="flex items-center space-x-3">
                      {link.icon}
                      <span className="text-gray-700">{link.label}</span>
                    </div>
                    <span className="text-gray-400">→</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Security */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Account Security
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                Your account is secured with OTP-based authentication.
              </p>
              <div className="flex items-center space-x-2 text-green-700">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span className="text-sm font-medium">Account Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default ProfilePage;
