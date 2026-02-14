import { useState } from "react";

const AddProduct = ({ onAdd }) => {
  const [product, setProduct] = useState({
    name: "",
    category: "",
    quantity: "",
    price: ""
  });

  const handleChange = e => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
  e.preventDefault();

  onAdd({
    ...product,
    quantity: Number(product.quantity),
    price: Number(product.price)
  });

  alert("Product added successfully!");
  setProduct({ name: "", category: "", quantity: "", price: "" });
};

  return (
    <div className="add-product">
      <h3>Add Product</h3>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
          required
        />

        <input
          name="category"
          placeholder="Category"
          value={product.category}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={product.quantity}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Product</button>
      </form>
    </div>
  );
};

export default AddProduct;