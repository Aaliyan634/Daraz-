import Slider from "../components/Slider";
import ProductCard from "../components/ProductCard";
import useProducts from "../hooks/useProducts";
import Footer from "../components/Footer";

function Home() {
  const { products, loading } = useProducts();

  if (loading) {
    return <p className="text-center mt-10">Loading products...</p>;
  }

  return (
    <div>
      <Slider />
      <div className="max-w-7xl mx-auto px-4 py-6">
        <h2 className="text-xl font-semibold mb-4">
          Just For You
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {products.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Home;
