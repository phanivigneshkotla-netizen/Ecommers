import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight } from 'lucide-react';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cartItems, addToCart, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const checkoutHandler = () => {
    navigate('/login?redirect=shipping'); // In a real app we would route to shipping then place order
  };

  return (
    <div className="py-8 text-gray-900">
      <h1 className="text-4xl font-extrabold mb-8 tracking-tight text-gray-900">Shopping Cart</h1>
      
      {cartItems.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center shadow-lg border border-gray-100">
          <div className="text-gray-400 mb-4 inline-block">
            <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
          </div>
          <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
          <Link to="/" className="inline-block bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-full transition duration-300 shadow-md">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <ul className="divide-y divide-gray-100">
                {cartItems.map((item) => (
                  <li key={item.product} className="p-6 flex items-center hover:bg-gray-50 transition-colors">
                    <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl shadow-sm" />
                    
                    <div className="ml-6 flex-1">
                      <Link to={`/product/${item.product}`} className="text-lg font-bold hover:text-primary transition-colors block mb-1">
                        {item.name}
                      </Link>
                      <div className="text-primary font-black mb-3">
                      ₹{item.price.toLocaleString('en-IN')}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <select
                        className="bg-gray-50 border border-gray-200 text-gray-700 py-2 px-3 rounded-lg focus:outline-none focus:border-primary font-medium"
                        value={item.qty}
                        onChange={(e) => addToCart(item, Number(e.target.value))}
                      >
                        {[...Array(item.countInStock).keys()].map((x) => (
                          <option key={x + 1} value={x + 1}>
                            {x + 1}
                          </option>
                        ))}
                      </select>
                      
                      <button
                        type="button"
                        className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
                        onClick={() => removeFromCart(item.product)}
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="lg:w-1/3">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sticky top-24">
              <h2 className="text-2xl font-bold mb-6 pb-4 border-b border-gray-100 text-gray-900">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)} items)</span>
                  <span>₹{cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-gray-600 font-medium pb-4 border-b border-gray-100">
                  <span>Shipping</span>
                  <span className="text-green-500 font-bold">Free</span>
                </div>
                <div className="flex justify-between text-xl font-black text-gray-900 pt-2">
                  <span>Total</span>
                  <span>₹{cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toLocaleString('en-IN')}</span>
                </div>
              </div>
              
              <button
                type="button"
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 px-4 rounded-xl transition duration-300 shadow-lg flex justify-center items-center group cursor-pointer"
                disabled={cartItems.length === 0}
                onClick={checkoutHandler}
              >
                Proceed to Checkout
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
