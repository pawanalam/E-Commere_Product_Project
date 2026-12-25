import React, { useEffect, useState } from 'react'
import './Home.css'
import { Link, useNavigate } from 'react-router-dom';

export default function Home() {
    const [Products, setProducts] = useState([]);

    const navigate = useNavigate()

    const getProducts = async () => {

        const responce = await fetch("http://localhost:5000/api/");

        const data = await responce.json();

        if (responce.ok) {
            setProducts(data.products)
        } else {
            setProducts(data.products)
        }

    }

    useEffect(() => {
        getProducts();
    }, [])

    // it check user login or not 
    const loginhandel = () => {
        const userExist = localStorage.getItem("token");
        if (!userExist) {
            alert("please login first")
            navigate("/login")
        } else {
            alert("login sucessfully")
        }
    }

    // search bar 
    const [search, setSearch] = useState("");

    const findProduct = Products.filter((item) => {
        return item.category.toLowerCase().includes(search.toLowerCase())
    })

    return (<>
        <main className="storefront" id="home">
            <section className="storefront-heading">
                <input type="text"
                placeholder='Fillter by category.....'
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <p className="storefront-eyebrow">CURATED FOR YOU</p>
                <h1>Find your next favorite</h1>
                <p className="storefront-description">
                    Thoughtfully picked products, ready to make your day a little better.
                </p>
            </section>

            <section className="product-grid" id="products" aria-label="Products">

                {findProduct.length > 0 ? (
                    <>
                        {findProduct.map((obj, index) => (
                            <article className="product-card" key={obj._id || index}>
                                <div className="product-card-art" aria-hidden="true">
                                    <span className="product-art-orbit product-art-orbit-one" />
                                    <span className="product-art-orbit product-art-orbit-two" />
                                    <span className="product-art-mark">✦</span>
                                    <span className="product-art-caption">PICKED FOR YOU</span>
                                    {obj.image && (
                                        <img
                                            className="product-card-image"
                                            src={obj.image}
                                            alt={obj.name}
                                        />
                                    )}
                                </div>

                                <div className="product-card-content">
                                    <div className="product-card-topline">
                                        <span className="product-brand">{obj.brand}</span>
                                        <span className="product-rating">★ {obj.rating}</span>
                                    </div>

                                    <h2 className="product-name">{obj.name}</h2>
                                    <p className="product-description">{obj.description}</p>

                                    <div className="product-card-meta">
                                        <span className="product-price">{obj.price}</span>
                                        <span className="product-stock">{obj.stock} in stock</span>
                                    </div>

                                    <div className="product-card-actions">
                                        <button
                                            className="add-to-cart-button" type="button"
                                            onClick={loginhandel}
                                        >
                                            Add to cart
                                        </button>

                                        <Link to={`/products/${obj._id}`} className="view-details-Link">
                                            View details
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </>
                ) : (
                    <>
                        <div>
                            <p>🙄data not fount....</p>
                        </div>
                    </>
                )}
            </section>
        </main>
    </>
    )
}
