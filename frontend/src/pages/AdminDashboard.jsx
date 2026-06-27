import React, { useEffect, useState, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import Loader from '../components/Loader';
import { Edit, Trash, Plus } from 'lucide-react';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { userInfo } = useContext(AuthContext);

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

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`/products/${id}`);
        setProducts(products.filter((product) => product._id !== id));
      } catch (error) {
        console.error(error);
        alert('Failed to delete product');
      }
    }
  };

  const createProductHandler = async () => {
    if (window.confirm('Are you sure you want to create a sample product?')) {
      try {
        const { data } = await api.post('/products', {
          name: 'Sample Name',
          price: 0,
          description: 'Sample description',
          image: 'https://via.placeholder.com/300',
          category: 'Sample Category',
          countInStock: 0,
        });
        setProducts([...products, data]);
      } catch (error) {
        console.error(error);
        alert('Failed to create product');
      }
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Admin Dashboard</h1>
        <button
          onClick={createProductHandler}
          className="bg-primary hover:bg-primary-dark flex items-center text-white font-bold py-3 px-6 rounded-xl transition duration-300 shadow-md"
        >
          <Plus size={20} className="mr-2" />
          Create Product
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider border-b border-gray-200">
                <th className="p-4 font-bold">ID</th>
                <th className="p-4 font-bold">NAME</th>
                <th className="p-4 font-bold">PRICE</th>
                <th className="p-4 font-bold">CATEGORY</th>
                <th className="p-4 font-bold text-center">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((product) => (
                <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-sm text-gray-500 font-mono truncate max-w-[100px]">{product._id}</td>
                  <td className="p-4 font-medium text-gray-900">{product.name}</td>
                  <td className="p-4 font-bold text-green-600">${product.price.toFixed(2)}</td>
                  <td className="p-4 text-gray-600">
                    <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold tracking-wide">
                      {product.category}
                    </span>
                  </td>
                  <td className="p-4 flex justify-center space-x-3">
                    <button className="text-gray-400 hover:text-primary transition bg-gray-50 hover:bg-white p-2 rounded-lg border border-transparent hover:border-gray-200 shadow-sm">
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => deleteHandler(product._id)}
                      className="text-gray-400 hover:text-red-500 transition bg-gray-50 hover:bg-white p-2 rounded-lg border border-transparent hover:border-gray-200 shadow-sm"
                    >
                      <Trash size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && (
             <div className="text-center py-10 text-gray-500 font-medium">No products found. Start creating!</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
