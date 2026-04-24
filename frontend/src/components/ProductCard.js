import React, {useContext} from 'react';
import { Link } from 'react-router-dom';
import { Store } from '../context/Store';
import axios from 'axios';

export default function ProductCard({product}) {
    const {state, dispatch} = useContext(Store);
    const {cart}= state;

    const addToCartHandler = async () => {
        const existItem= cart.cartItems.find((x)=> x._id === product._id);
        const quantity= existItem ? existItem.qty + 1: 1;
        const {data} = await axios.get(`http://127.0.0.1:5001/api/products/${product._id}`);

        if (data.countInStock < quantity) {
            alert('Sorry. Product is out of stock');
            return;
        }

        dispatch({
            type:'CART_ADD_ITEM',
            payload: {
                _id: product._id,
                name: product.name,
                image: product.image,
                price: product.price,
                countInStock: product.countInStock,
                qty: quantity,
            },
        });
    };

    return (
        <div className="border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
            <Link to={`/product/${product._id}`}>
            <img src={product.image} alt={product.name} className="w-full h-64 object-cover"/>
            </Link>
            <div className="p-4">
                <Link to={`/product/${product._id}`}>
                <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                </Link>
                <p className="text-gray-600 mb-2">${product.price}</p>
                <button
                    onClick={addToCartHandler}
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
                    disabled={product.countInStock===0}
                    >
                        {product.countInStock > 0 ? 'Add to Cart' : 'Out of Stock'}
                </button>
            </div>
        </div>
    );
}