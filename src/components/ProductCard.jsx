import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`}>
      <div className="bg-white rounded-lg shadow hover:shadow-lg transition cursor-pointer p-3">
        <img
          src={product.image}
          alt={product.title}
          className="h-40 mx-auto object-contain mb-3"
        />
        <h3 className="text-sm line-clamp-2 mb-1">
          {product.title}
        </h3>

        <p className="text-orange-500 font-bold">
          Rs {Math.round(product.price * 280)}
        </p>
        <div className="flex items-center gap-1 text-xs text-gray-600 mt-1">
          <FaStar className="text-orange-400" />
          {product.rating?.rate}
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
