import { useEffect, useState } from "react";
import { getAllProducts } from "../services/productApi";

function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
useEffect(() => {
    getAllProducts()
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error fetching products", error);
        setLoading(false);
      });
  }, []);

  return { products, loading };
}

export default useProducts;
