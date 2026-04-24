import React, {useState, useEffect} from "react";
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';

export default function HomeScreen() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] =useState('');

    useEffect(() => {
    const fetchProducts = async () => {
        try{
            const {data} = await axios.get('http://127.0.0.1:5001/api/products');
            setProducts(data);
        } catch(err) {
            setError('Failed to load products');
        } finally{
            setLoading(false);
        }
    };
    fetchProducts();
    }, []);

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Featured Products</h1>
            {loading ? (
                <Loader />
            ) : error ? (
                <div className="text-red-500 text-center">{error}</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-col-3 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}    
                </div>
            )
        }
        </div>
    );
}