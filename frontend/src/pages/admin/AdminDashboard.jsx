import { Link } from 'react-router-dom';
import { FaUsers, FaBoxOpen, FaShoppingBag, FaTags } from 'react-icons/fa';

const AdminDashboard = () => {
  const stats = [
    { title: 'Total Users', value: '1,234', icon: FaUsers, link: '/admin/users', color: 'bg-blue-500' },
    { title: 'Total Products', value: '456', icon: FaBoxOpen, link: '/admin/products', color: 'bg-green-500' },
    { title: 'Total Orders', value: '789', icon: FaShoppingBag, link: '/admin/orders', color: 'bg-purple-500' },
    { title: 'Total Brands', value: '25', icon: FaTags, link: '/admin/brands', color: 'bg-orange-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <Link
              key={stat.title}
              to={stat.link}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-4 rounded-lg`}>
                  <stat.icon className="text-white text-2xl" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              to="/admin/products"
              className="bg-primary-600 text-white p-4 rounded-lg text-center hover:bg-primary-700 transition"
            >
              Manage Products
            </Link>
            <Link
              to="/admin/orders"
              className="bg-primary-600 text-white p-4 rounded-lg text-center hover:bg-primary-700 transition"
            >
              View Orders
            </Link>
            <Link
              to="/admin/users"
              className="bg-primary-600 text-white p-4 rounded-lg text-center hover:bg-primary-700 transition"
            >
              Manage Users
            </Link>
            <Link
              to="/admin/brands"
              className="bg-primary-600 text-white p-4 rounded-lg text-center hover:bg-primary-700 transition"
            >
              Manage Brands
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
