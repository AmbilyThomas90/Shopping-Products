import { useState, useEffect } from "react";
import ProductList from "./components/ProductList";
import CategoryFilter from "./components/CategoryFilter";
import productsData from "./data/products.json";

function App() {
  const [products, setProducts] = useState(productsData);
  const [selectedCategory, setSelectedCategory] = useState("All");
console.log(productsData)
  const categories = [...new Set(productsData.map((p) => p.category))];

  useEffect(() => {
    if (selectedCategory === "All") {
      setProducts(productsData);
    } else {
      setProducts(productsData.filter((p) => p.category === selectedCategory));
    }
  }, [selectedCategory]);

  return (
    <div className="p-8 bg-gray-50 min-h-screen ">
      <h1 className="text-3xl font-bold text-center mb-6 bg-linear-to-r from-pink-500 to-violet-500 rounded-xl ">🛍️-🎁 Shopping Mode-- Activated</h1>
      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />
      <ProductList products={products} />
    </div>
  );
}

export default App;
