import axios from "axios";
import { useState } from "react";
import "./AddProduct.css";

function AddProduct() {

  const [message, setMessage] = useState("");

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [image, setImage] = useState("");
  const [stock, setStock] = useState("0");
  const [rating, setRating] = useState("0");
  const [product, setProducts] = useState({});

  const AddProduct = async (e) => {
    e.preventDefault()

    try {
      const Data = {
        name,
        description,
        price,
        category,
        brand,
        image,
        stock,
        rating
      };
      const responce = await axios.post("http://localhost:5000/api/addproduct",
        Data
      );
      setMessage(responce.data.message)
      setProducts(responce.data.product)
      
      setTimeout(() => {
        setMessage("")
      }, 2000);

    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");

    }
  }
  return (
    <>
      <main className={`admin-placeholder add-product-page${product.name ? " has-added-product" : ""}`}>
        <section className="add-product-card">
          <header className="add-product-header">
            <p className="add-product-eyebrow">INVENTORY MANAGEMENT</p>
            <h1>Add a product</h1>
            <p>Enter the product details below to add it to your catalog.</p>
          </header>
          <form className="add-product-form" onSubmit={AddProduct}>
            <div className="add-product-field">
              <label htmlFor="product-name">Name</label>
              <input
                id="product-name"
                name="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="add-product-field add-product-field-wide">
              <label htmlFor="product-description">Description</label>
              <input
                id="product-description"
                name="description"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <div className="add-product-field">
              <label htmlFor="product-price">Price</label>
              <input
                id="product-price"
                name="price"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>

            <div className="add-product-field">
              <label htmlFor="product-category">Category</label>
              <input
                id="product-category"
                name="category"
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              />
            </div>

            <div className="add-product-field">
              <label htmlFor="product-brand">Brand</label>
              <input
                id="product-brand"
                name="brand"
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                required
              />
            </div>

            <div className="add-product-field add-product-field-wide">
              <label htmlFor="product-image">Image</label>
              <input
                id="product-image"
                name="image"
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                required
              />
            </div>

            <div className="add-product-field">
              <label htmlFor="product-stock">Stock</label>
              <input
                id="product-stock"
                name="stock"
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                required
              />
            </div>

            <div className="add-product-field">
              <label htmlFor="product-rating">Rating</label>
              <input
                id="product-rating"
                name="rating"
                type="number"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              />
            </div>
            <button type="submit">Submit</button>
          </form>
        </section>
{/* message ------------------------------------------------------------------------------- */}
          {message && (
                <div className="success-message" role="status" aria-live="polite">
                    <span className="success-message-icon" aria-hidden="true">✓</span>
                    {message}
                </div>
            )}

 {/* show the Added products ---------------------------------------------------------------            */}
        {product.name && (
          <section className="added-product-card" aria-live="polite">
            <header className="added-product-header">
              <p className="add-product-eyebrow">PRODUCT ADDED</p>
              <h2>{product.name}</h2>
              <p>{product.description}</p>
            </header>
            <dl className="added-product-details">
              <div>
                <dt>Price</dt>
                <dd>{product.price}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{product.category}</dd>
              </div>
              <div>
                <dt>Brand</dt>
                <dd>{product.brand}</dd>
              </div>
              <div className="added-product-detail-wide">
                <dt>Image</dt>
                <dd>{product.image}</dd>
              </div>
              <div>
                <dt>Stock</dt>
                <dd>{product.stock}</dd>
              </div>
              <div>
                <dt>Rating</dt>
                <dd>{product.rating}</dd>
              </div>
            </dl>
          </section>
        )}
      </main>
    </>
  )
}

export default AddProduct
