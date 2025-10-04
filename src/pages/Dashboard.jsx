import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AiOutlineUser, AiOutlineLogout, AiOutlineClose, AiOutlineMenu, AiOutlineAppstore } from "react-icons/ai";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const [inventory, setInventory] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const session = JSON.parse(localStorage.getItem("session"));
    if (!session) navigate("/");
    const items = JSON.parse(localStorage.getItem("inventory")) || [];
    setInventory(items);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("session");
    navigate("/");
  };

  const totalItems = inventory.length;
  const lowStock = inventory.filter(item => item.quantity < 5).length;
  const recentItems = inventory.slice(-5);

  const chartData = {
    labels: inventory.map(item => item.name),
    datasets: [
      {
        label: 'Quantity',
        data: inventory.map(item => item.quantity),
        backgroundColor: 'rgba(99, 102, 241, 0.7)',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Inventory Quantities' },
    },
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`bg-white shadow-lg w-64 p-6 space-y-6 fixed md:relative z-20 h-max-screen transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
        {/* Mobile Close Button */}
        <div className="flex justify-end md:hidden mb-4">
          <button onClick={() => setSidebarOpen(false)} className="text-gray-700 text-2xl">
            <AiOutlineClose />
          </button>
        </div>

        <h2 className="text-3xl font-bold text-indigo-600 flex items-center space-x-2 mb-8">
          <AiOutlineAppstore /> <span>IMS</span>
        </h2>

        <nav className="space-y-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="w-full text-left flex items-center space-x-2 p-2 rounded hover:bg-indigo-100 transition"
          >
            <AiOutlineAppstore /> <span>Dashboard</span>
          </button>
          <button
            onClick={() => navigate("/inventory")}
            className="w-full text-left flex items-center space-x-2 p-2 rounded hover:bg-indigo-100 transition"
          >
            <AiOutlineAppstore /> <span>Inventory</span>
          </button>
        </nav>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-10 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between bg-white p-4 shadow-md">
          <div className="md:hidden">
            <button
              className="text-gray-700 focus:outline-none text-2xl"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <AiOutlineMenu />
            </button>
          </div>
          <h1 className="text-2xl font-bold text-gray-700">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <AiOutlineUser size={28} className="text-gray-700" />
            <button
              onClick={handleLogout}
              className="flex items-center space-x-1 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
            >
              <AiOutlineLogout />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Dashboard Cards */}
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-blue-100 p-6 rounded-lg shadow-md flex flex-col items-center justify-center hover:scale-105 transform transition">
            <h3 className="text-lg font-semibold mb-2">Total Items</h3>
            <p className="text-2xl font-bold">{totalItems}</p>
          </div>
          <div className="bg-red-100 p-6 rounded-lg shadow-md flex flex-col items-center justify-center hover:scale-105 transform transition">
            <h3 className="text-lg font-semibold mb-2">Low Stock</h3>
            <p className="text-2xl font-bold">{lowStock}</p>
          </div>
          <div className="bg-green-100 p-6 rounded-lg shadow-md hover:scale-105 transform transition">
            <h3 className="text-lg font-semibold mb-2">Recently Added</h3>
            <ul className="list-disc list-inside">
              {recentItems.map((item, i) => (
                <li key={i}>{item.name} ({item.quantity})</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Chart */}
        <div className="p-6 bg-white rounded-lg shadow-md mb-6 w-full max-w-full h-64 md:h-80 lg:h-96">
          <Bar data={chartData} options={chartOptions} />
        </div>

        {/* Manage Inventory Button */}
        <div className="p-6">
          <button
            className="bg-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-600 transition"
            onClick={() => navigate("/inventory")}
          >
            Manage Inventory
          </button>
        </div>
      </div>
    </div>
  );
}

