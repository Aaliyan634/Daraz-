import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { getSingleProduct } from "../services/productApi";

function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {

    getSingleProduct(id).then((data) => {
      setProduct(data);
    });
  }, [id]);

  if (!product) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8">

      <div className="bg-white p-4 rounded shadow">
        <img
          src={product.image}
          alt={product.title}
          className="h-80 mx-auto object-contain"
        />
      </div>
      <div>
        <h1 className="text-xl font-semibold mb-2">
          {product.title}
        </h1>

        <p className="text-orange-500 text-2xl font-bold mb-2">
          Rs {Math.round(product.price * 280)}
        </p>

        <div className="flex items-center gap-1 text-gray-600 mb-4">
          <FaStar className="text-orange-400" />
          {product.rating?.rate}
        </div>

        <p className="text-sm text-gray-700 mb-6">
          {product.description}
        </p>

        <button className="bg-orange-500 text-white px-6 py-2 rounded">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default Product;
