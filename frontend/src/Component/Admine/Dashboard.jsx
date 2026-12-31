import axios from "axios";
import { useEffect, useState } from "react";
import "./Dashboard.css";

function Dashboard() {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [category, setCategory] = useState("All");
    const categories = ["All", "Shoes", "Clothing", "Electronics", "Accessories", "Watches", "Furniture", "Home Decor"];

    useEffect(() => {
        const getProducts = async () => {
            try {
                const response = await axios.get("http://localhost:5000/api/dashboard");
                setProducts(response.data.products);
            } catch (requestError) {
                setError(requestError.response?.data?.message || "Unable to load products.");
            } finally {
                setIsLoading(false);
            }
        };

        getProducts();
    }, []);
    // ------------------------------------------------------------------------------------
    const dataFilter = products.filter((item) =>
        category === "All" || item.category.toLowerCase().includes(category.toLowerCase())
    );
    return (
        <>
            <nav className="product-category-filters" aria-label="Filter products by category">
                {categories.map((item) => (
                    <button
                        key={item}
                        type="button"
                        onClick={() => setCategory(item)}
                        aria-pressed={category === item}
                    >
                        {item}
                    </button>
                ))}
            </nav>
            <main className="admin-dashboard">
                <header className="admin-dashboard-header">
                    <div>
                        <p className="admin-dashboard-eyebrow">STORE OVERVIEW</p>
                        <h1>Product dashboard</h1>
                        <p className="admin-dashboard-description">
                            Keep track of your product catalog and inventory.
                        </p>
                    </div>
                    <section className="admin-dashboard-stat" aria-label="Total products">
                        <span className="admin-dashboard-stat-label">Total products</span>
                        <strong>{dataFilter.length}</strong>
                        <span className="admin-dashboard-stat-note">in your catalog</span>
                    </section>
                </header>

                <section className="admin-dashboard-products" aria-labelledby="admin-products-title">
                    <div className="admin-dashboard-section-heading">
                        <div>
                            <h2 id="admin-products-title">Products</h2>
                            <p>Browse your current catalog.</p>
                        </div>
                        <span className="admin-dashboard-count">
                            {dataFilter.length} {dataFilter.length === 1 ? "item" : "items"}
                        </span>
                    </div>

                    {isLoading ? (
                        <p className="admin-dashboard-message" role="status">Loading products...</p>
                    ) : error ? (
                        <p className="admin-dashboard-message admin-dashboard-error" role="alert">{error}</p>
                    ) : dataFilter.length > 0 ? (
                        <div className="admin-dashboard-grid">
                            {dataFilter.map((obj) => (
                                <article className="product-card" key={obj._id || obj.name}>
                                    <div className="product-card-art" aria-hidden="true">
                                        <span className="product-art-orbit product-art-orbit-one" />
                                        <span className="product-art-orbit product-art-orbit-two" />
                                        <span className="product-art-mark">✦</span>
                                        <span className="product-art-caption">IN YOUR CATALOG</span>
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
                                            <span className="product-brand">{obj.brand || "Unbranded"}</span>
                                            <span className="product-rating">★ {obj.rating ?? 0}</span>
                                        </div>

                                        <h3 className="product-name">{obj.name}</h3>
                                        <p className="product-description">{obj.description}</p>

                                        <div className="product-card-meta">
                                            <span className="product-price">${obj.price}</span>
                                            <span className="product-stock">{obj.stock} in stock</span>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="admin-dashboard-message">
                            <span className="admin-dashboard-empty-icon" aria-hidden="true">▧</span>
                            <h3>No products yet</h3>
                            <p>Your product catalog is empty.</p>
                        </div>
                    )}
                </section>
            </main>
        </>
    )
}

export default Dashboard;
