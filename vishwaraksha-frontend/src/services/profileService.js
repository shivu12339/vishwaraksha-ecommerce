// profileService.js - Service for handling profile-related API calls

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ProfileService {
  // Get authentication token from localStorage
  getAuthToken() {
    return localStorage.getItem('authToken');
  }

  // Get headers with authentication
  getHeaders() {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.getAuthToken()}`
    };
  }

  // Get user profile
  async getProfile() {
    try {
      const response = await fetch(`${API_BASE_URL}/profile`, {
        method: 'GET',
        headers: this.getHeaders()
      });

      if (!response.ok) {
        throw new Error('Failed to fetch profile');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching profile:', error);
      throw error;
    }
  }

  // Update user profile
  async updateProfile(profileData) {
    try {
      const response = await fetch(`${API_BASE_URL}/profile`, {
        method: 'PUT',
        headers: this.getHeaders(),
        body: JSON.stringify(profileData)
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  }

  // Upload profile avatar
  async uploadAvatar(file) {
    try {
      const formData = new FormData();
      formData.append('avatar', file);

      const response = await fetch(`${API_BASE_URL}/profile/avatar`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.getAuthToken()}`
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error('Failed to upload avatar');
      }

      return await response.json();
    } catch (error) {
      console.error('Error uploading avatar:', error);
      throw error;
    }
  }

  // Change password
  async changePassword(passwordData) {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/password`, {
        method: 'PUT',
        headers: this.getHeaders(),
        body: JSON.stringify(passwordData)
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to change password');
      }

      return await response.json();
    } catch (error) {
      console.error('Error changing password:', error);
      throw error;
    }
  }

  // Get all addresses
  async getAddresses() {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/addresses`, {
        method: 'GET',
        headers: this.getHeaders()
      });

      if (!response.ok) {
        throw new Error('Failed to fetch addresses');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching addresses:', error);
      throw error;
    }
  }

  // Add new address
  async addAddress(addressData) {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/addresses`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(addressData)
      });

      if (!response.ok) {
        throw new Error('Failed to add address');
      }

      return await response.json();
    } catch (error) {
      console.error('Error adding address:', error);
      throw error;
    }
  }

  // Update address
  async updateAddress(addressId, addressData) {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/addresses/${addressId}`, {
        method: 'PUT',
        headers: this.getHeaders(),
        body: JSON.stringify(addressData)
      });

      if (!response.ok) {
        throw new Error('Failed to update address');
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating address:', error);
      throw error;
    }
  }

  // Delete address
  async deleteAddress(addressId) {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/addresses/${addressId}`, {
        method: 'DELETE',
        headers: this.getHeaders()
      });

      if (!response.ok) {
        throw new Error('Failed to delete address');
      }

      return await response.json();
    } catch (error) {
      console.error('Error deleting address:', error);
      throw error;
    }
  }

  // Set default address
  async setDefaultAddress(addressId) {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/addresses/${addressId}/default`, {
        method: 'PUT',
        headers: this.getHeaders()
      });

      if (!response.ok) {
        throw new Error('Failed to set default address');
      }

      return await response.json();
    } catch (error) {
      console.error('Error setting default address:', error);
      throw error;
    }
  }

  // Get order history
  async getOrderHistory(limit = 10, offset = 0) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/profile/orders?limit=${limit}&offset=${offset}`,
        {
          method: 'GET',
          headers: this.getHeaders()
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch order history');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching order history:', error);
      throw error;
    }
  }

  // Get order details
  async getOrderDetails(orderId) {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/orders/${orderId}`, {
        method: 'GET',
        headers: this.getHeaders()
      });

      if (!response.ok) {
        throw new Error('Failed to fetch order details');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching order details:', error);
      throw error;
    }
  }

  // Get saved payment methods
  async getPaymentMethods() {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/payment-methods`, {
        method: 'GET',
        headers: this.getHeaders()
      });

      if (!response.ok) {
        throw new Error('Failed to fetch payment methods');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching payment methods:', error);
      throw error;
    }
  }

  // Add payment method
  async addPaymentMethod(paymentData) {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/payment-methods`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(paymentData)
      });

      if (!response.ok) {
        throw new Error('Failed to add payment method');
      }

      return await response.json();
    } catch (error) {
      console.error('Error adding payment method:', error);
      throw error;
    }
  }

  // Delete payment method
  async deletePaymentMethod(paymentId) {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/payment-methods/${paymentId}`, {
        method: 'DELETE',
        headers: this.getHeaders()
      });

      if (!response.ok) {
        throw new Error('Failed to delete payment method');
      }

      return await response.json();
    } catch (error) {
      console.error('Error deleting payment method:', error);
      throw error;
    }
  }

  // Get wishlist
  async getWishlist() {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/wishlist`, {
        method: 'GET',
        headers: this.getHeaders()
      });

      if (!response.ok) {
        throw new Error('Failed to fetch wishlist');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching wishlist:', error);
      throw error;
    }
  }

  // Add to wishlist
  async addToWishlist(productId) {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/wishlist`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({ productId })
      });

      if (!response.ok) {
        throw new Error('Failed to add to wishlist');
      }

      return await response.json();
    } catch (error) {
      console.error('Error adding to wishlist:', error);
      throw error;
    }
  }

  // Remove from wishlist
  async removeFromWishlist(productId) {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/wishlist/${productId}`, {
        method: 'DELETE',
        headers: this.getHeaders()
      });

      if (!response.ok) {
        throw new Error('Failed to remove from wishlist');
      }

      return await response.json();
    } catch (error) {
      console.error('Error removing from wishlist:', error);
      throw error;
    }
  }

  // Delete account
  async deleteAccount(password) {
    try {
      const response = await fetch(`${API_BASE_URL}/profile/delete`, {
        method: 'DELETE',
        headers: this.getHeaders(),
        body: JSON.stringify({ password })
      });

      if (!response.ok) {
        throw new Error('Failed to delete account');
      }

      return await response.json();
    } catch (error) {
      console.error('Error deleting account:', error);
      throw error;
    }
  }
}

// Export singleton instance
const profileService = new ProfileService();
export default profileService;