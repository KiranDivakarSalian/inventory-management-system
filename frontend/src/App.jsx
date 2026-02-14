import { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import ProductList from "./components/ProductList";
import AddProduct from "./components/AddProduct";
import initialProducts from "./data/products";
import "./App.css";

function App() {
  const [products, setProducts] = useState(initialProducts);

  const addProduct = product => {
    setProducts([...products, { ...product, id: products.length + 1 }]);
  };

  return (
    <>
      <Navbar />
      <Dashboard products={products} />
      <AddProduct onAdd={addProduct} />
      <ProductList products={products} />
    </>
  );
}

export default App;