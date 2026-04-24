import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

const submitHandler = async (e) => {
  e.preventDefault();
  setLoading(true);
  setMessage('');
  setError('');
  try {
    const { data } = await axios.post(
      'http://127.0.0.1:5001/api/users/forgot-password',
      { email }
    );

    setMessage(data.message);
    setEmail('');
  } catch (err) {
    const backendMessage = err.response?.data?.message;
    if (backendMessage === 'No user with that email') {
      setError('Something went wrong'); 
    } else {
      setError(backendMessage || 'Something went wrong');
    }
  } finally {
    setLoading(false);
  }
};
 
  return (
    <div className="container mx-auto px-4 py-8 max-w-md">
      <h1 className="text-3xl font-bold mb-8">Forgot Password</h1>
      {message && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{message}</div>}
      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
      <form onSubmit={submitHandler}>
        <div className="mb-4">
          <label className="block mb-2">Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          disabled={loading}
        >
          {loading ? 'Sending...' : 'Send Reset Link'}
        </button>
      </form>
      <p className="mt-4 text-center">
        Remembered your password?{' '}
        <Link to="/login" className="text-blue-600 hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  );
}