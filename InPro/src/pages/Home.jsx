import axios from "axios";
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, incrementQty, decrementQty } from "../featuer/CartSlice";
import { useSearchParams, useNavigate } from "react-router-dom";

const Home = () => {
  const [productData, setProductData] = useState([]);
  const dispatch = useDispatch();
  const cartItem = useSelector((state) => state.cart.items);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const searchQuery = searchParams.get("search")?.toLowerCase() || "";

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get("https://fakestoreapi.com/products");
        setProductData(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProduct();
  }, []);

  const getQty = (id) => cartItem.find((item) => item.id === id)?.qty || 0;

  const filteredProducts = productData.filter((product) =>
    product.title.toLowerCase().includes(searchQuery)
  );

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        {searchQuery ? `Results for "${searchQuery}"` : "Our Products 🛍️"}
      </h1>

      {filteredProducts.length === 0 && productData.length > 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="text-xl">No products found matching your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 container mx-auto">
          {filteredProducts.map((product) => {
            const qty = getQty(product.id);

            return (
              <div
                key={product.id}
                className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 flex items-center justify-center mb-4 overflow-hidden relative group">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <h2 className="text-lg font-semibold mb-1 text-gray-900 line-clamp-2" title={product.title}>
                    {product.title}
                  </h2>
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-indigo-600 font-bold text-lg">${product.price}</p>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded capitalize">{product.category}</span>
                  </div>
                </div>

                {qty > 0 ? (
                  <div className="flex items-center justify-between bg-gray-50 p-2 rounded-lg">
                    <button
                      onClick={() => dispatch(decrementQty(product.id))}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-800 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                    >
                      -
                    </button>
                    <span className="font-semibold text-gray-800">{qty}</span>
                    <button
                      onClick={() => dispatch(incrementQty(product.id))}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-800 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      if (!isAuthenticated) {
                        alert("Please login to add items to cart!");
                        navigate("/login");
                      } else {
                        dispatch(addToCart(product));
                      }
                    }}
                    className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-sm hover:shadow-md"
                  >
                    Add to Cart
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Home;
