import React, { useState } from 'react';
import './index.css';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import axios from 'axios';

const App = () => {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    axios.post('http://localhost:5000/api/cart/add', { product_id: product.id }).then((res) => {
      setCart(prev => {
        const existing = prev.find(item => item.product_id === product.id);
        if (existing) {
          return prev.map(item => item.product_id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
        } else {
          return [...prev, { id: res.data.id, product_id: product.id, name: product.name, price: product.price, quantity: 1 }];
        }
      });
    });
  };

  const handleRemoveFromCart = (cartItemId) => {
    axios.delete(`http://localhost:5000/api/cart/${cartItemId}`).then(() => {
      setCart(cart.filter(item => item.id !== cartItemId));
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">E-Commerce Store</h1>
          <nav>
            <ul className="flex space-x-4">
              <li><a href="#home" className="hover:underline transition duration-300">🏠 Home</a></li>
              <li><a href="#products" className="hover:underline transition duration-300">📦 Products</a></li>
              <li><a href="#cart" className="hover:underline transition duration-300">🛒 Cart ({cart.length})</a></li>
            </ul>
          </nav>
        </div>
      </header>
      <main className="container mx-auto p-4 flex-grow">
        <section id="home" className="mb-8 bg-gradient-to-r from-gray-100 to-gray-200 p-8 rounded-lg shadow-md flex items-center">
          <div className="flex-1">
            <h2 className="text-3xl font-semibold mb-4">Welcome to Our Store</h2>
            <p className="text-lg">Browse our amazing products below.</p>
          </div>
          <div className="flex-1">
            <div className="w-full h-64 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg shadow-md flex items-center justify-center text-white text-2xl font-bold">
              Store Banner
            </div>
          </div>
        </section>
        <section id="products">
          <ProductList onAddToCart={handleAddToCart} />
        </section>
        <section id="cart">
          <Cart cart={cart} onRemove={handleRemoveFromCart} onCheckout={() => setCart([])} />
        </section>
      </main>
      <footer className="bg-gray-900 text-white p-4">
        <div className="container mx-auto text-center">
          <p>&copy; 2023 E-Commerce Store. All rights reserved.</p>
          <div className="mt-2">
            <a href="#contact" className="hover:underline mx-2 transition duration-300">Contact</a>
            <a href="#privacy" className="hover:underline mx-2 transition duration-300">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;