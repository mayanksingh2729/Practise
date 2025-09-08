import React, { useEffect, useState } from "react";
import api from '../api/axios'

const ProductList = () => {
    const [products, setProducts] = useState([])

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await api.get('/products')
                setProducts(res.data.products)
            } catch (err) {
                console.error("Error while Fetching the Product", err)
            }
        }
        fetchProducts()
    }, [])

    return (
        <section className="p-6">
            <div className="rounded-2xl shadow-lg grid grid-cols-3 gap-5">
                {products.map((product) => (
                    <div>
                        <div className="relative">
                            <img src={product.image} alt="Product" className="w-full h-64 object-cover" />
                            <div className="absolute top-2 left-2 bg-black/60 text-white text-sm px-3 py-1 rounded-lg">
                                {product.category}
                            </div>
                        </div>
                        <div className="p-4 space-y-2">
                            <h2 className="text-lg font-semibold">{product.title}</h2>
                            <h3 className="text-xl font-bold text-green-600">{product.price}</h3>
                            <p className="text-gray-600 text-sm">{product.description}</p>
                        </div>
                    </div>
                ))}
                
            </div>
        </section>
    );
};

export default ProductList;
