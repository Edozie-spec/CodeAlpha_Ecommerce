import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Store } from '../context/Store';
import axios from 'axios';

export default function ProfileScreen() {
  const { state, dispatch } = useContext(Store);
  const { userInfo } = state;
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const deleteAccountHandler = async () => {
    if (!password) {
      setError('Please enter your password');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      await axios.delete('http://127.0.0.1:5001/api/users/profile', {
        ...config,
        data: { password },
      });

      // Sign out and clear local storage
      dispatch({ type: 'USER_SIGNOUT' });
      alert('Your account has been deleted.');
      navigate('/');
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to delete account');
    } finally {
      setLoading(false);
    }
  };

  if (!userInfo) {
    navigate('/login');
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-md">
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>
      <div className="bg-white shadow rounded-lg p-6">
        <div className="mb-4">
          <label className="block text-gray-600 mb-1">Name</label>
          <p className="text-lg font-medium">{userInfo.name}</p>
        </div>
        <div className="mb-6">
          <label className="block text-gray-600 mb-1">Email</label>
          <p className="text-lg font-medium">{userInfo.email}</p>
        </div>

        <div className="border-t pt-6">
          <button
            onClick={() => setShowConfirm(true)}
            className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition"
          >
            Delete Account
          </button>
        </div>

        {showConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg max-w-sm">
              <h3 className="text-xl font-bold mb-4">Confirm Password</h3>
              <p className="mb-4 text-gray-600">
                For security, please enter your password to delete your account.
              </p>
              {error && (
                <div className="bg-red-100 text-red-700 p-2 rounded mb-3 text-sm">
                  {error}
                </div>
              )}
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border rounded px-3 py-2 mb-4"
              />
              <div className="flex justify-end space-x-4">
                <button
                  onClick={() => {
                    setShowConfirm(false);
                    setPassword('');
                    setError('');
                  }}
                  className="px-4 py-2 border rounded hover:bg-gray-100"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  onClick={deleteAccountHandler}
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
                  disabled={loading}
                >
                  {loading ? 'Deleting...' : 'Delete Account'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}