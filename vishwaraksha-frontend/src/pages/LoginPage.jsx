// src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const LoginPage = () => {
  const navigate = useNavigate();
  const { loginUser, verifyUserOTP } = useAuth();

  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [showOTP, setShowOTP] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Send OTP
  const handleSendOTP = async (e) => {
    e.preventDefault();
    setError('');
    if (!phone || phone.length !== 10) {
      setError('Enter a valid 10-digit phone number');
      return;
    }

    try {
      setLoading(true);
      await loginUser(phone);
      setShowOTP(true);
    } catch (err) {
      setError(err.message || 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setError('');
    if (!otp || otp.length !== 6) {
      setError('Enter a 6-digit OTP');
      return;
    }

    try {
      setLoading(true);
      await verifyUserOTP(phone, otp);
      navigate('/'); // Navigate to home/dashboard after successful login
    } catch (err) {
      setError(err.message || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8">
        {!showOTP ? (
          <>
            <div className="text-center mb-8">
              <div className="text-5xl mb-4">🌿</div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h1>
              <p className="text-gray-600">Sign in with your phone number</p>
            </div>

            <form onSubmit={handleSendOTP} className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-2 font-medium">Phone Number</label>
                <div className="flex">
                  <span className="inline-flex items-center px-4 bg-gray-100 border border-r-0 rounded-l-lg text-gray-700 font-medium">
                    +91
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    className="flex-1 px-4 py-3 border rounded-r-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Enter phone number"
                    maxLength={10}
                    required
                  />
                </div>
                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition disabled:bg-gray-400"
              >
                {loading ? 'Sending OTP...' : 'Send OTP'}
              </button>

              <div className="text-center mt-4 space-y-2">
                <Link
                  to="/register"
                  className="text-green-600 hover:text-green-700 font-medium block"
                >
                  Don't have an account? Register
                </Link>
              </div>
            </form>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-4 text-center">Enter OTP</h2>
            <p className="mb-4 text-gray-600 text-center">
              We've sent a 6-digit code to +91 {phone}
            </p>
            <form onSubmit={handleVerifyOTP} className="space-y-6">
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="w-full p-3 border rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter OTP"
                maxLength={6}
              />
              {error && <p className="text-red-500 mb-2">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition disabled:bg-gray-400"
              >
                {loading ? 'Verifying...' : 'Verify OTP'}
              </button>
              <button
                type="button"
                onClick={() => setShowOTP(false)}
                className="w-full mt-3 text-gray-600 hover:text-gray-800"
              >
                Go Back
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
