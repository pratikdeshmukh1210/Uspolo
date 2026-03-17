import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { incrementQty, decrementQty } from "../featuer/CartSlice";
import { Link } from "react-router-dom";
import { FaTrash, FaArrowLeft } from "react-icons/fa";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.qty, 0).toFixed(2);
  };

  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const totalAmount = calculateTotal();
  const tax = (totalAmount * 0.05).toFixed(2); // 5% tax
  const shipping = totalAmount > 100 ? 0 : 10; // Free shipping over $100
  const finalTotal = (parseFloat(totalAmount) + parseFloat(tax) + shipping).toFixed(2);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md w-full animate-fade-in-up">
          <div className="text-6xl text-gray-300 mb-6 flex justify-center">
            🛒
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
          <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
          <Link
            to="/home"
            className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-indigo-700 hover:scale-105 transition-all duration-300"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8 flex items-center gap-2">
          <Link to="/home" className="text-gray-500 hover:text-indigo-600 transition-colors"><FaArrowLeft className="text-xl" /></Link>
          Shopping Cart
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items List */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {/* Header for large screens */}
              <div className="hidden sm:grid grid-cols-12 gap-4 p-4 bg-gray-50 border-b border-gray-200 text-gray-500 font-medium text-sm">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-center">Total</div>
              </div>

              <div className="divide-y divide-gray-100">
                {cartItems.map((item) => (
                  <div key={item.id} className="p-4 sm:p-6 flex flex-col sm:grid sm:grid-cols-12 gap-4 items-center hover:bg-gray-50/50 transition-colors duration-200">

                    {/* Product Info */}
                    <div className="col-span-6 flex items-center gap-4 w-full">
                      <div className="w-20 h-20 flex-shrink-0 bg-white border border-gray-200 rounded-lg overflow-hidden p-2">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-semibold text-gray-900 truncate pr-4" title={item.title}>
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-500 capitalize">{item.category}</p>
                        <button
                          // Using standard decrement logic which removes item if qty is 1, handled in slice
                          onClick={() => dispatch(decrementQty(item.id))}
                          className="sm:hidden mt-2 text-sm text-red-500 flex items-center gap-1 hover:text-red-700"
                        >
                          <FaTrash size={12} /> Remove
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="col-span-2 text-center">
                      <span className="sm:hidden text-gray-500 mr-2">Price:</span>
                      <span className="font-medium text-gray-900">${item.price}</span>
                    </div>

                    {/* Quantity Controls */}
                    <div className="col-span-2 flex justify-center items-center">
                      <div className="flex items-center border border-gray-300 rounded-lg bg-white shadow-sm">
                        <button
                          onClick={() => dispatch(decrementQty(item.id))}
                          className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-l-lg transition-colors"
                        >
                          -
                        </button>
                        <span className="w-10 text-center font-medium text-gray-900 text-sm">{item.qty}</span>
                        <button
                          onClick={() => dispatch(incrementQty(item.id))}
                          className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-r-lg transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="col-span-2 text-center font-bold text-gray-900">
                      <span className="sm:hidden text-gray-500 mr-2">Total:</span>
                      ${(item.price * item.qty).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({totalItems} items)</span>
                  <span className="font-medium text-gray-900">${totalAmount}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (5%)</span>
                  <span className="font-medium text-gray-900">${tax}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-medium text-gray-900">{shipping === 0 ? <span className="text-green-600">Free</span> : `$${shipping}`}</span>
                </div>

                <div className="border-t border-gray-200 pt-4 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">Total</span>
                    <span className="text-2xl font-bold text-indigo-600">${finalTotal}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 text-right">Includes all taxes</p>
                </div>
              </div>

              <button className="w-full mt-8 bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-[1.02] shadow-xl hover:shadow-2xl">
                Proceed to Checkout
              </button>

              <div className="mt-6 flex items-center justify-center text-sm text-gray-500">
                <span className="mr-2">🔒</span> Secure Checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;