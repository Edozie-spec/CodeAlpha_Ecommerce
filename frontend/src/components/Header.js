import React, {useContext} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {Store } from '../context/Store';

export default function Header() {
    const { state, dispatch}= useContext(Store);
    const { userInfo, cart}= state;
    const navigate= useNavigate();

    const signoutHandler =()=>{
        dispatch({type: 'USER_SIGNOUT'});
        navigate('/login');
    };

    return( 
        <header className="bg-gray-800 text-white p-4">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="flex items-center space-x-2">
                <img src="/fashhub-logo.png" alt="FashHub" className="h-8 w-auto"/>
                <span className='text-2xl font-bold hidden sm:inline'>
                FashHub</span>
                </Link>
                <nav className="flex items-center space-x-6">
                    <Link to="/cart" className="relative">
                    Cart
                    {cart.cartItems.length> 0 && (
                        <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs rounded-full px-2 py-1">
                        {cart.cartItems.reduce((a,c) => a+c.qty, 0)}    
                        </span>
                    )}
                    </Link>{userInfo ?(
                        <div className="flex items-center space-x-4">
                            <Link to="/profile" className='hover:text-gray-300'>
                            {userInfo.name}
                            </Link>
                            <button onClick={signoutHandler} className="hover:text-gray-300">
                                Sign Out
                            </button>
                        </div>
                    ):(
                        <Link to="/login">Sign In</Link>
                    )}
                </nav>
            </div>
        </header>
    );
}