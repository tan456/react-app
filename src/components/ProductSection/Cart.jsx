import { useState, useEffect } from "react";

export default function Cart() {

  const [cart, setCart] = useState([]);

  useEffect(() => {

    fetch("http://localhost:5000/api/cart")
      .then((response) => response.json())
      .then((data) => {
        setCart(data);
      });

  }, []);


    const removeFromCart = async (id) => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/cart/${id}`,
          {
            method: "DELETE"
          }
        );

        const data = await response.json();

        console.log(data);

        if (response.ok) {
          setCart((previousCart) =>
            previousCart.filter((product) => product.id !== id)
          );
        }

      } catch (error) {
        console.error("Error removing product:", error);
      }
    };


  const updateQuantity = async (product, newQuantity) => {

    if (newQuantity < 1) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/cart/${product.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            quantity: newQuantity
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setCart((previousCart) =>
        previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: newQuantity }
            : item
        )
      );

    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  
return (
  <div className="container mx-auto px-4 py-8">

    <h1 className="text-2xl md:text-3xl font-bold mb-8">
      My Shopping Cart
    </h1>

    {cart.length === 0 ? (
      <p className="text-gray-500 text-lg">
        Your cart is empty.
      </p>
    ) : (
      <div className="space-y-5">

        {cart.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-md rounded-xl p-5 flex flex-col sm:flex-row items-center gap-5">

            <img
              src={product.image}
              alt={product.title}
              className="w-28 h-28 object-contain"
            />

            <div className="flex-1 text-center sm:text-left">
              <h3 className="font-semibold text-gray-800">
                {product.title}
              </h3>

              <p className="text-blue-600 font-bold mt-2">
                ${product.price}
              </p>

              <div className="flex items-center justify-center sm:justify-start gap-3 mt-3">

                <button
                  onClick={() =>
                    updateQuantity(product, product.quantity - 1)
                  }
                  className="w-8 h-8 rounded-md border border-gray-300 hover:bg-gray-100 font-bold"
                >
                  −
                </button>

                <span className="font-semibold">
                  {product.quantity}
                </span>

                <button
                  onClick={() =>
                    updateQuantity(product, product.quantity + 1)
                  }
                  className="w-8 h-8 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-bold">
                  +
                </button>
              </div>
            </div>

            <button onClick={() => removeFromCart(product.id)} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg">
              Remove
            </button>
          </div>
        ))}

        <div className="text-right border-t pt-5">
          <h2 className="text-xl font-bold">
            Total: $
            {cart.reduce(
              (total, product) =>
                total + product.price * product.quantity,
              0
            ).toFixed(2)}
          </h2>
        </div>
      </div>
    )}

  </div>
);
}