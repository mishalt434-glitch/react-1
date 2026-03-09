import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ProductDetailPage = () => {
  const [product, setProduct] = useState({});
  const { id } = useParams();
  const [loading, setLoading] = useState(true);

  const getProductById = async () => {
    try {
      const request = await fetch(`https://fakestoreapi.com/products/${id}`);
      const res = await request.json();
      console.log(res);
      setProduct(res);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    getProductById(id);
  }, []);

  if (loading) {
    return <div style={{textAlign: "center", fontWeight: "bold"}}><h2>Loading...</h2></div>;
  }

  return (
    <div className="product-detail">
      <div className="product-card">
        <img src={product.image} alt="" />
        <h3>{product.title}</h3>
        <p className="price">Price: ${product.price}</p>
        <p>{product.description}</p>
      </div>
    </div>
  );
};

export default ProductDetailPage;
