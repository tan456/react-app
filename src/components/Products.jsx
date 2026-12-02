import { useState, useEffect } from "react";

export default function Products() {
    const [products, setProducts] = useState([]);

    useEffect(() => {

    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));

    }, []);

     return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Our Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      {products.map((product) => (
        <div key={product.id}>
          <img src={product.image} alt={product.title} width="100" />
          <h3>{product.title}</h3>
          <p>${product.price}</p>
        </div>
      ))}

      </div>

    </div>
  );
}