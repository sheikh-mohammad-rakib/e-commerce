import React from 'react';
import axios from 'axios';

const Cart = ({ cart, onRemove, onCheckout }) => {
  const handleRemove = (id) => {
    onRemove(id);
  };

  const handleCheckout = () => {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    axios.post('http://localhost:5000/api/cart/checkout', { total, items: cart }).then(() => {
      onCheckout();
      alert('Order placed successfully!');
    });
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between items-center bg-white p-6 rounded-lg shadow-md mb-4 hover:shadow-lg transition duration-300">
              <div>
                <p className="font-bold text-lg">{item.name}</p>
                <p className="text-gray-600">Qty: {item.quantity} x ${item.price} = ${item.price * item.quantity}</p>
              </div>
              <button
                onClick={() => handleRemove(item.id)}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition duration-300"
              >
                🗑️ Remove
              </button>
            </div>
          ))}
          <div className="text-right font-bold text-xl text-green-600">Total: ${total}</div>
          {cart.length > 0 && (
            <button
              onClick={handleCheckout}
              className="mt-6 w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition duration-300 font-semibold"
            >
              Checkout
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Cart;
