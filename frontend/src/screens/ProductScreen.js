 import React, {useState, useEffect, useContext} from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {Store} from '../context/Store';
import Loader from "../components/Loader";

export default function ProductScreen() {
    const {id} = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [qty, setQty] = useState(1);
    const [loading, setLoading] = useState(true);
    const { state, dispatch} = useContext(Store);

    useEffect(()=> {
        const fetchProducts=async()=>{
            try{
                const {data} = await axios.get(`http://127.0.0.1:5001/api/products/${id}`);
                setProduct(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [id]);

    const addToCartHandler = () => {
        dispatch({
            type:'CART_ADD_ITEM',
            payload: {
                _id: product.id,
                name: product.name,
                image: product.image,
                price: product.price,
                countInStock: product.countInStock,
                qty,
            },
        });
        navigate('/cart');
    };

    if (loading) return <Loader />;
    if (!product) return <div className="text-center py-8">Product not found</div>;

    return(
        <div className="container mx-auto px-4 py-8">
            <button onClick={() => navigate(-1)} className="mb-6 text-blue-600 hover:underline">
                Go Back
            </button>
            <div className="grid md:grid-cols-2 gap-8">
                <img src={product.image} alt={product.name} className="w-full rounded-lg" />
                <div>
                    <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
                    <p className="text-2xl font-semibold mb-4">${product.price}</p>
                    <p className="text-gray-600 mb-6">{product.description}</p>
                    <p className="mb-4">
                        Status:{' '}
                        {product.countInStock > 0 ?(
                            <span className="text-green-600">In Stock ({product.countInStock} available)</span>
                        ):(
                            <span className="text-red-600">Out of Stock</span>
                        )}
                    </p>
                    {product.countInStock > 0 && (
                        <div className="mb-6">
                            <label className="block mb-2">Quantity:</label>
                            <select
                            value={qty}
                            onChange={(e) => setQty(Number(e.target.value))}
                            className="border rounded px-3 py-2">
                                {[...Array(product.countInStock).keys()].map((x) => (
                                    <option key={x + 1} value={x + 1}>
                                        {x + 1}
                                    </option>
                                ))}
                            </select>
                            </div>
                    )}
                    <button
                    onClick={addToCartHandler}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
                    disabled={product.countInStock===0}>
                        Add to Cart 
                    </button>
                </div>
            </div>
        </div>
    );
}