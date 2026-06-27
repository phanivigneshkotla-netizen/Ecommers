import React, { useEffect, useState, useContext, useRef } from 'react';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { Sparkles, TrendingUp } from 'lucide-react';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recLoading, setRecLoading] = useState(false);
  const { userInfo } = useContext(AuthContext);
  const productsRef = useRef(null);

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get('/products');
        setProducts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const fetchRecommendations = async () => {
      if (userInfo) {
        setRecLoading(true);
        try {
          const { data } = await api.get(`/recommendations/${userInfo._id}`);
          setRecommendations(data);
        } catch (error) {
          console.error('Failed to fetch recommendations', error);
        } finally {
          setRecLoading(false);
        }
      }
    };

    fetchRecommendations();
  }, [userInfo]);

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-primary-dark rounded-3xl mt-8 p-12 text-white shadow-2xl relative overflow-hidden h-96 flex flex-col justify-center">
        <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-5xl font-extrabold mb-4 leading-tight">Elevate Your Everyday Style.</h1>
          <p className="text-xl mb-8 text-blue-100">Discover premium products curated just for you. Free shipping on orders over ₹999.</p>
          <button
            onClick={scrollToProducts}
            className="bg-white text-primary-dark px-8 py-3 rounded-full font-bold shadow-lg hover:bg-gray-100 transition duration-300"
          >
            Shop Now
          </button>
        </div>
      </div>

      {userInfo && recommendations.length > 0 && (
        <section>
          <div className="flex items-center space-x-2 mb-6">
            <Sparkles className="text-yellow-500" size={28} />
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Recommended for You</h2>
          </div>
          {recLoading ? (
            <Loader />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {recommendations.slice(0, 5).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </section>
      )}

      <section ref={productsRef}>
        <div className="flex items-center space-x-2 mb-6">
          <TrendingUp className="text-green-500" size={28} />
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Latest arrivals</h2>
        </div>
        {loading ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
