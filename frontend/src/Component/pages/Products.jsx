// import React, { useEffect, useState } from 'react'
// import axios from 'axios'

// export default function Products() {
//     const [Products, setProducts] = useState([]);
//     // const [error, setError] = useState("");

//     const productData = async () => {

//         try {
//             const responce = await axios.get("http://localhost:5000/api/");

//             setProducts(responce.data.products)

//         } catch (error) {
//             alert(error.responce.data.message);
//         }
//     }

//     useEffect(() => {
//         productData();
//     }, [])

//     // ---------------------------------------------------------------------------------
//     const [value, setvalue] = useState("");
//     const dataFilter = Products.filter((item) => {
//         return item.category.toLowerCase().includes(value.toLowerCase())
//     })

//     const enter = (e) => {
//         setvalue(e.target.innerText);
//     }

//     return (
//         <>
//            
//             {dataFilter.map((obj, index) => {
//                 return (
//                     <>
//                         <h1>{obj.name}</h1>
//                     </>
//                 )
//             })}
//         </>
//     )
// }

// --------------------------------------------------------------------------------------
import React, { useEffect, useState } from 'react'
import './Home.css'
import { Link, useNavigate } from 'react-router-dom';

export default function Products() {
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

    // it check user login or not -----------------------------------------
    const loginhandel = () => {
        const userExist = localStorage.getItem("token");
        if (!userExist) {
            alert("please login first")
            navigate("/login")
        } else {
            alert("login sucessfully")
        }
    }

    // seareching bars 
    const [value, setvalue] = useState("");
    const dataFilter = Products.filter((item) => {
        if (value == "All") {
            return item
        } else {

            return item.category.toLowerCase().includes(value.toLowerCase())
        }
    })

    const enter = (e) => {
        setvalue(e.target.innerText);
    }

    return (<>
        <main className="storefront" id="home">

            <nav className="product-category-filters" aria-label="Filter products by category">
                <button type="button" onClick={enter}>All</button>
                <button type="button" onClick={enter}>Shoes</button>
                <button type="button" onClick={enter}>Clothing</button>
                <button type="button" onClick={enter}>Electronics</button>
                <button type="button" onClick={enter}>Accessories</button>
            </nav>
            <section onClick={loginhandel} className="product-grid" id="products" aria-label="Products">

                {dataFilter.length > 0 ? (
                    <>
                        {dataFilter.map((obj, index) => (
                            <Link
                                key={obj._id || index}
                                to={`/products/${obj._id}`}
                                className="view-details-Link"
                            >
                                <article className="product-card">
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

                                    </div>
                                </article>
                            </Link>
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
        </main >
    </>
    )
}
