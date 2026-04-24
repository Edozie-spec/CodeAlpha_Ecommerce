import React, {useState, useContext, useEffect} from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { Store } from "../context/Store";

export default function LoginScreen() {
    const [email, setEmail]= useState('');
    const [password, setPassword]= useState('');
    const [error, setError]= useState('');
    const navigate= useNavigate();
    const [searchParams]= useSearchParams();
    const redirect = searchParams.get('redirect') || '/';

    const {state, dispatch}= useContext(Store);
    const {userInfo}=state;

    useEffect(()=>{
        if (userInfo) {
            navigate(redirect);
        }
    }, [userInfo, navigate, redirect]);

    const submitHandler=async(e)=> {
        e.preventDefault();
        try{
            const{data} =await axios.post('http://127.0.0.1:5001/api/users/login',{
                email,
                password,
            });
            dispatch({ type:'USER_SIGNIN', payload: data});
            navigate(redirect);
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-md">
            <h1 className="text-3xl font-bold mb-8">Sign In</h1>
            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
            <form onSubmit={submitHandler}>
                <div className="mb-4">
                    <label className="block mb-2">Email Address</label>
                    <input
                    type="email"
                    value={email}
                    onChange={(e)=> setEmail(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                    required/>
                    </div>
                    <div className="mb-4">
                        <label className="block mb-2">Password</label>
                        <input 
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full border rounded px-3 py-2"
                        required/>
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
                    Sign In
                </button>
            </form>
            <p className="mt-4 text-center">
                New customer?{' '}
                <Link to={`/register?redirect=${redirect}`} className="text-blue-600 hover:underline">
                Register
                </Link>
            </p>
            <p className="mt-2 text-center">
                <Link to="/forgot-password" className="text-blue-600 hover:underline">
                Forgot Password?
                </Link>
            </p>
         </div>
    );
}