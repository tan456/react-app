import { useState, useEffect } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);

    useEffect(() => {

    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data));

    }, []);

    const addToCart = async (product) => {
      console.log("Add to Cart clicked:", product);
      try {
        const response = await fetch("http://localhost:5000/api/cart", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          quantity: 1
        })
        });

        const data = await response.json();

        console.log(data);
        alert(data.message);

      } catch (error) {
        console.error("Error adding product to cart:", error);
      }
    };

return (
    
<div className="container mx-auto px-4 py-8">
  <h1 className="text-2xl md:text-3xl font-bold mb-8">
    Our Products
  </h1>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

    {products.map((product) => (
      <div
        key={product.id}
        className="bg-white rounded-xl p-5 flex flex-col"
      >
        {/* Product Image */}
        <div className="h-56 flex items-center justify-center mb-4">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-full max-w-full object-contain"
          />
        </div>

        {/* Product Details */}
        <h3 className="text-base font-semibold text-gray-800 line-clamp-2 min-h-12">
          {product.title}
        </h3>

        <p className="text-lg font-bold text-blue-600 mt-3 mb-4">
          ${product.price}
        </p>

        {/* Add to Cart Button */}
        <button  onClick={() => addToCart(product)} className="mt-auto w-full bg-blue-600 text-white font-semibold py-2.5 rounded-lg">
          Add to Cart
        </button>
      </div>
    ))}

  </div>
</div>

  );
}