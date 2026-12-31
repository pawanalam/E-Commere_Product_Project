import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import './EditProduct.css';
import axios from 'axios';

export default function EditProduct() {

  // import data from the backend---------------------------------------------------------- 

  const [Products, setProducts] = useState([]);
  const navigate = useNavigate()
  const getProducts = async () => {

    try {
      const responce = await fetch("http://localhost:5000/api/");

      const data = await responce.json();

      if (responce.ok) {
        setProducts(data.products)
      } else {
        setProducts(data.products)
      }
    } catch (error) {
      setError("Unable to connect to the server!");
      console.error(error);

    }

  }

  useEffect(() => {
    getProducts();
  }, [])

  // Search the Products using filter Method ----------------------------------------------------

  const [search, setSearch] = useState("");

  const findProduct = Products.filter((item) => {
    return item.category.toLowerCase().includes(search.toLowerCase())
  })

  // Edit the Products -----------------------------------------------------------------------

  const [message, setMessage] = useState()

  const [popap, setPopap] = useState(false);
  const [id, setEditid] = useState("")
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [image, setImage] = useState("");
  const [stock, setStock] = useState("");
  const [rating, setRating] = useState("");

  const updateUser = async (e) => {
    e.preventDefault()
    const data = {
      name,
      description,
      price,
      category,
      brand,
      image,
      stock,
      rating
    }
    try {
      const response = await axios.put(`http://localhost:5000/api/edituser/${id}`,
        data
      )
      setMessage(response.data.message)
      setTimeout(() => {
        setMessage("")
        setPopap(false)

      }, 2000);
    } catch (error) {
      alert(error.responce?.data?.message)
    }
  }

  // Delete the Products----------------------------------------------------------------------

  const deleteProduct = async (id) => {
    try {
      const responce = await axios.delete(`http://localhost:5000/api/deleteproduct/${id}`)
      setMessage(responce.data.message)

      setTimeout(() => {
        setMessage("")
        setProducts(Products.filter((item) => item._id !== id));
      }, 2000);
    } catch (error) {
      alert(error.responce?.data?.message)
    }
  }

  return (<>
    <main className="storefront" id="home">
      <section className="storefront-heading">
        <input type="text"
          placeholder='Filter by category...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <p className="storefront-eyebrow">CURATED FOR YOU</p>
        <h1>Find your next favorite</h1>
      </section>

      <section className="product-grid" id="products" aria-label="Products">

        {findProduct.length > 0 ? (
          <>
            {findProduct.map((obj, index) => (
              <article className="product-card" key={obj._id || index}>
                <Link
                  to={`/products/${obj._id}`}
                  className="view-details-Link"
                >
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
                </Link>
                <div className="edit-product-actions">
                  <button
                    type="button"
                    className="edit-product-button"
                    onClick={() => {
                      setPopap(true)
                      setEditid(obj._id)
                      setName(obj.name)
                      setDescription(obj.description)
                      setPrice(obj.price)
                      setCategory(obj.category)
                      setBrand(obj.brand)
                      setImage(obj.image)
                      setStock(obj.stock)
                      setRating(obj.rating)
                    }}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="delete-product-button"
                    onClick={() => deleteProduct(obj._id)}
                  >
                    Delete
                  </button>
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
      {message && (
        <div className="success-message" role="status" aria-live="polite">
          <span className="success-message-icon" aria-hidden="true">✓</span>
          {message}
        </div>
      )}
    </main >

    {/* Edit input form------------------------------------------------------------------- */}

    {popap && (<main className="admin-placeholder add-product-page">
      <section className="add-product-card">
        <header className="add-product-header">
          <p className="add-product-eyebrow">INVENTORY MANAGEMENT</p>
          <h1>Add a product</h1>
          <p>Enter the product details below to add it to your catalog.</p>
        </header>
        <form onSubmit={updateUser} className="add-product-form">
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

          <button
            onClick={() => setPopap(false)}
          >cancel</button>

          <button
            type="submit"
          >Submit</button>
        </form>
      </section>
      {/* message------------------------------------------------------------------------- */}
      {message && (
        <div className="success-message" role="status" aria-live="polite">
          <span className="success-message-icon" aria-hidden="true">✓</span>
          {message}
        </div>
      )}
    </main>
    )}

  </>
  )
}
