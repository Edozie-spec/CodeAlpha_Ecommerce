import React, {useState, useContext, useEffect} from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import {Store} from '../context/Store';

export default function RegisterScreen() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword]= useState('')
    const [confirmPassword, setConfirmPassword]= useState(''); 
     const [error, setError]= useState('');
     const navigate=useNavigate();
      const[searchParams] = useSearchParams();
      const redirect= searchParams.get('redirect') || '/';

      const {state, dispatch} = useContext(Store);
      const {userInfo}= state;

      useEffect(()=> {
        if (userInfo) {
            navigate(redirect);
        }
      }, [userInfo, navigate, redirect]);

      const submitHandler=async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError('Password do not match');
            return;
        }
        try{
            const {data} = await axios.post('http://127.0.0.1:5001/api/users/register', {
                name,
                email,
                password,
            });
            dispatch({type:'USER_SIGNIN', payload: data});
            navigate(redirect);
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
      };

      return (
        <div className="container mx-auto px-4 py-8 max-w-md">
            <h1 className="text-3xl font-bold mb-8">Register</h1>
            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
            <form onSubmit={submitHandler}>
                <div className="mb-4">
                    <label className="block mb-2">Name</label>
                    <input
                    type="text"
                    value={name}
                    onChange={(e)=> setName(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                    required
                    />
                    </div>
                    <div className="mb-4">
                    <label className="block mb-2">Email Address</label>
                    <input
                    type="email"
                    value={email}
                    onChange={(e)=> setEmail(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                    required
                    />
                    </div>
                    <div className="mb-4">
                    <label className="block mb-2">Password</label>
                    <input
                    type="password"
                    value={password}
                    onChange={(e)=> setPassword(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                    required
                    />
                    </div>
                    <div className="mb-4">
                    <label className="block mb-2">Confirm Password</label>
                    <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e)=> setConfirmPassword(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                    required
                    />
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
                        Register
                    </button>
            </form>
            <p className="mt-4 text-center">
                Already have an account?{' '}
                <Link to={`/login?redirect=${redirect}`} className="text-blue-600 hover:underline">
                Sign In
                </Link>
            </p>
        </div>
      );
}