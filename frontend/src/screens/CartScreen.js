import React, {use, useContext} from "react";
import {Link, useNavigate} from 'react-router-dom';
import {Store} from '../context/Store';
import LoginScreen from "./LoginScreen";

export default function CartScreen() {
    const {state, dispatch}= useContext(Store);
    const {
        cart: {cartItems},
    } = state;
    const navigate=useNavigate();

    const removeFromCartHandler = (id) => {
        dispatch({ type: 'CART_REMOVE_ITEM', payload: id});
    };

    const updateQuantityHandler = (item, qty) => {
        if (item.countInStock < qty) {
            alert('Sorry. Product is out of stock');
            return;
        }
        dispatch({
            type:'CART_ADD_ITEM',
            payload:{...item, qty},
        });
    };

    const checkoutHandler =() => {
        navigate('/login?redirect=checkout');
    };

    return(
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
            {cartItems.length === 0 ? (
        <div className="text-center py-12">
            <p className="text-xl mb-4">Your cart is empty</p>
            <Link to="/" className="text-blue-600 hover:underline">
            Go Shopping
            </Link>
            </div>
            ):(
                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        {cartItems.map((item) => (
                            <div key={item._id} className="flex items-center border-b py-4">
                                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded"/>
                                <div className="flex-1 ml-4">
                                  <Link to={`/product/${item._id}`} className="text-lg font-semibold hover:underline">
                                  {item.name}
                                  </Link> 
                          <p className="text-gray-600">${item.price}</p>
                          </div>
                          <select 
                          value={item.qty}
                          onChange={(e) => updateQuantityHandler(item, Number(e.target.value))}
                          className="border rounded px-2 py-1 mr-4">
                            {[...Array(item.countInStock).keys()].map((x) => (
                                <option key={x + 1} value={x + 1}>
                                    {x + 1}
                                </option>
                            ))}
                            </select>    
                            <button 
                            onClick={() => removeFromCartHandler(item._id)}
                            className="text-red-600 hover:text-red-800">
                                Remove
                                </button>    
                                </div>
                        ))}
                    </div>
                    <div className="bg-gray-50 p-6 rounded-lg h-fit">
                        <h2 className="text-xl font-bold mb-4">
                            Subtotal ({cartItems.reduce((a,c) => a+c.qty, 0)} items): $
                            {cartItems.reduce((a,c)=> a+c.price*c.qty, 0).toFixed(2)}
                        </h2>
                        <button
                        onClick={checkoutHandler}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
                            Proceed to Checkout
                        </button>
                    </div>
                    </div>
            )}
        </div>
    );
}