import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Star, ShoppingCart, ArrowLeft } from 'lucide-react';
import api from '../services/api';
import Loader from '../components/Loader';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({});
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  
  const { addToCart } = useContext(CartContext);
  const { userInfo } = useContext(AuthContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const url = userInfo ? `/products/${id}?userId=${userInfo._id}` : `/products/${id}`;
        const { data } = await api.get(url);
        setProduct(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, userInfo]);

  const addToCartHandler = () => {
    addToCart(product, Number(qty));
    navigate('/cart');
  };

  if (loading) return <Loader />;

  return (
    <div className="py-8">
      <Link to="/" className="inline-flex items-center text-gray-500 hover:text-primary mb-8 font-medium transition-colors">
        <ArrowLeft size={20} className="mr-2" /> Back to Products
      </Link>
      
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <div className="md:flex">
          <div className="md:flex-shrink-0 md:w-1/2 relative bg-gray-50 flex items-center justify-center p-8">
            <img
              className="max-h-[500px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              src={product.image || 'https://via.placeholder.com/600'}
              alt={product.name}
            />
          </div>
          <div className="p-8 md:p-12 md:w-1/2 flex flex-col justify-center">
            <div className="uppercase tracking-wide text-sm text-primary font-bold mb-2">
              {product.category}
            </div>
            <h1 className="block mt-1 text-3xl md:text-4xl leading-tight font-extrabold text-gray-900 mb-4">
              {product.name}
            </h1>
            
            <div className="flex items-center mb-6 border-b border-gray-100 pb-6">
              <div className="flex text-yellow-400 mr-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    fill={i < Math.floor(product.rating || 0) ? 'currentColor' : 'none'}
                    className={i < Math.floor(product.rating || 0) ? 'text-yellow-400' : 'text-gray-300'}
                  />
                ))}
              </div>
              <span className="text-gray-500 font-medium">{product.numReviews} Reviews</span>
            </div>

            <p className="mt-2 text-gray-600 leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="mt-auto bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <div className="flex items-end justify-between mb-6">
                <div>
                  <span className="text-sm text-gray-500 block mb-1">Price</span>
                  <span className="text-4xl font-black text-gray-900">₹{product.price?.toLocaleString('en-IN')}</span>
                </div>
                <div className={`px-4 py-2 rounded-full text-sm font-bold ${product.countInStock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
                </div>
              </div>

              {product.countInStock > 0 && (
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <select
                      className="block appearance-none w-24 bg-white border border-gray-200 text-gray-700 py-3 px-4 pr-8 rounded-xl leading-tight focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent font-medium"
                      value={qty}
                      onChange={(e) => setQty(e.target.value)}
                    >
                      {[...Array(product.countInStock).keys()].map((x) => (
                        <option key={x + 1} value={x + 1}>
                          {x + 1}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                  </div>
                  <button
                    onClick={addToCartHandler}
                    className="flex-1 bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-xl transition duration-300 shadow-md flex justify-center items-center"
                  >
                    <ShoppingCart size={20} className="mr-2" />
                    Add to Cart
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
