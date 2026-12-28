import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import './DynamicProduct.css'

export default function DynamicProduct() {
    const { id } = useParams();

    const [product, setProduct] = useState(null);

    const navigate = useNavigate();

    const singleProduct = async () => {
        const response = await fetch(`http://localhost:5000/api/products/${id}`)
        const data = await response.json();
        // console.log(data);

        if (response.ok) {
            setProduct(data.Products);
        }

    }

    useEffect(() => {
        singleProduct();
    }, [id]);

    // identify the user login or not 
    const ckeckLogin = () => {
        const token = localStorage.getItem("token");

        if (!token) {
            alert("please login first")
            navigate("/login");
        } else {
            alert("login sucessfully")
            // navigate("/Product");
        }

    }

    return (
        <main className="dynamic-product-page">
            {product !== null ? (
                <article className="dynamic-product-card">
                    <div className="dynamic-product-image-wrap">
                        <img
                            className="dynamic-product-image"
                            src={product.image}
                            alt={product.name}
                        />
                    </div>
                    <section className="dynamic-product-details">
                        <p className="dynamic-product-eyebrow">PRODUCT DETAILS</p>
                        <h1>{product.name}</h1>
                        <p className="dynamic-product-price">₹{product.price}</p>
                        <p className="dynamic-product-description">{product.description}</p>
                        <div className="dynamic-product-actions">
                            <button
                                className="dynamic-add-to-cart" type="button"
                                onClick={ckeckLogin}
                            >
                                Add to cart
                            </button>
                            <button
                                className="dynamic-buy-now" type="button"
                                onClick={ckeckLogin}
                            >
                                Buy now
                            </button>
                        </div>
                    </section>
                </article>
            ) : (
                <p className="dynamic-product-loading">Loading product...</p>
            )}
        </main>
    )
}
