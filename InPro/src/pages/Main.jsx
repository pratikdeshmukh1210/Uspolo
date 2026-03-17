import React from 'react';
import Hero from '../components/Hero';
import { Link } from 'react-router-dom';

const categories = [
  { id: 1, name: "Men's Fashion", image: "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=800&auto=format&fit=crop" },
  { id: 2, name: "Women's Fashion", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop" },
  { id: 3, name: "Men's Shoes", image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop" },
  { id: 4, name: "Women's Bags", image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800&auto=format&fit=crop" }
];

const products = [
  { id: 1, name: "Black Jacket", price: "₹1999", image: "https://images.unsplash.com/photo-1616663308968-58162d332720?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8TWVuJ3MlMjBzaG9lc3xlbnwwfHwwfHx8MA%3D%3D" },
  { id: 2, name: "White Sneakers", price: "₹2499", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop" },
  { id: 3, name: "Women Dress", price: "₹1499", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&auto=format&fit=crop" },
  { id: 4, name: "Leather Bag", price: "₹2999", image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800&auto=format&fit=crop" }
];

const Main = () => {
  return (
    <div className="bg-white">

      <Hero />

      {/* Categories */}
      <SectionTitle title="Shop by Category" subtitle="Choose your style" />
      <Grid data={categories} />

      {/* Offer Banner */}
      <div className="max-w-6xl mx-auto px-4 mb-20">
        <div className="bg-black text-white rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold mb-4"> Big Sale 50% OFF</h2>
          <p className="text-gray-300 mb-6">Limited time fashion deals</p>
          <Link to="/home" className="bg-white text-black px-6 py-3 rounded-full font-semibold">
            Shop Now
          </Link>
        </div>
      </div>

      {/* Trending Products */}
      <SectionTitle title="Trending Now" subtitle="Popular this week" />
      <Grid data={products} showPrice />

      {/* Newsletter */}
      <div className="bg-gray-900 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Join Our Newsletter</h2>
        <p className="text-gray-400 mb-6">Get latest fashion updates</p>
        <input
          placeholder="Enter email"
          className="px-4 py-3 rounded-l-lg text-white"
        />
        <button className="bg-indigo-600 px-6 py-3 rounded-r-lg">
          Subscribe
        </button>
      </div>

    </div>
  );
};

export default Main;



/* Reusable Components */

const SectionTitle = ({ title, subtitle }) => (
  <div className="text-center mt-16 mb-10">
    <h2 className="text-4xl font-bold text-gray-900">{title}</h2>
    <p className="text-gray-500 mt-2">{subtitle}</p>
  </div>
);

const Grid = ({ data, showPrice }) => (
  <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 pb-20">
    {data.map(item => (
      <Link
        key={item.id}
        to="/home"
        className="group bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
      >
        <div className="h-56 overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
        </div>

        <div className="p-4 text-center">
          <h3 className="font-semibold text-lg text-gray-800">{item.name}</h3>
          {showPrice && <p className="text-indigo-600 font-bold mt-1">{item.price}</p>}
        </div>
      </Link>
    ))}
  </div>
);
