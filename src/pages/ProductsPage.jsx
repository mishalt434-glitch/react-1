import { Link } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../../context/CartContext";

const ProductsPage = () => {
  const { addToCart } = useContext(CartContext);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const getProducts = () => {
    fetch('https://fakestoreapi.com/products').then((res) => {
      return res.json()
    })
      .then((data) => {
        // console.log("data",data);
        setProducts(data);
        setLoading(false)
      })
      .catch((err) => {
        console.log("error:", err)
        setLoading(false)
      })
  }

  useEffect(() => {
    getProducts();
  }, [])

  if (loading) {
    return <h1>Loading...</h1>
  }

  return (
    <div className="container">
      <h2>Products</h2>
      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p className="price">Price: ${product.price}</p>
            {/* <p>{product.description}</p> */}
            <button><Link to={`/products/${product.id}`}>View Details</Link></button>
            <button onClick={() => addToCart(product)}>Add To Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;