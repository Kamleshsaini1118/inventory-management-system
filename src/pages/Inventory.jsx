import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AiOutlineDelete, AiOutlinePlus, AiOutlineSearch, AiOutlineStock } from "react-icons/ai";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

export default function Inventory() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [searchInput, setSearchInput] = useState(""); // Input value
  const [searchTerm, setSearchTerm] = useState("");   // Applied search term
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("inventory")) || [];
    setItems(stored);
  }, []);

  const saveInventory = (newItems) => {
    setItems(newItems);
    localStorage.setItem("inventory", JSON.stringify(newItems));
  };

  const addItem = () => {
    if (!name || !quantity) {
      toast.error("Please enter item name and quantity ❌", { position: "top-center" });
      return;
    }
    const newItems = [...items, { name, quantity: Number(quantity) }];
    saveInventory(newItems);
    setName("");
    setQuantity("");
    toast.success("Item added successfully 🎉", { position: "top-center" });
  };

  const deleteItem = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    saveInventory(newItems);
    toast.info("Item deleted 🗑️", { position: "top-center" });
  };

  // Search handler
  const handleSearch = () => {
    setSearchTerm(searchInput.trim());
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  // Filter items based on applied search term
  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <ToastContainer />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-700 mb-4 md:mb-0">
          Inventory Management
        </h2>
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition flex items-center"
        >
          Dashboard
        </button>
      </div>

      {/* Search Input + Button */}
      <div className="flex mb-6 w-full md:w-1/2">
        <div className="relative flex-1">
          <AiOutlineSearch className="absolute left-3 top-3 text-gray-400" size={20} />
          <input
            className="w-full border border-gray-300 rounded-lg p-3 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Search item..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyPress={handleKeyPress}
          />
        </div>
        <button
          className="ml-2 bg-blue-500 text-white px-4 py-3 rounded-lg hover:bg-blue-600 transition flex items-center"
          onClick={handleSearch}
        >
          Search
        </button>
      </div>

      {/* Add Item */}
      <div className="flex flex-col md:flex-row gap-2 mb-6">
        <input
          className="flex-1 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
          placeholder="Item Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="w-32 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <button
          className="flex items-center bg-green-500 text-white px-4 py-3 rounded-lg hover:bg-green-600 transition"
          onClick={addItem}
        >
          <AiOutlinePlus className="mr-2" /> Add Item
        </button>
      </div>

      {/* Inventory List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.length > 0 ? (
          filteredItems.map((item, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded-lg shadow-md flex justify-between items-center"
            >
              <div className="flex items-center space-x-2">
                <AiOutlineStock className="text-gray-500" size={24} />
                <div>
                  <p className="font-semibold text-gray-700">{item.name}</p>
                  <p className="text-gray-500">Quantity: {item.quantity}</p>
                </div>
              </div>
              <button
                className="bg-red-500 text-white p-2 rounded hover:bg-red-600 transition flex items-center"
                onClick={() => deleteItem(i)}
              >
                <AiOutlineDelete />
              </button>
            </div>
          ))
        ) : (
          <p className="col-span-full text-gray-500 text-center">No items found</p>
        )}
      </div>
    </div>
  );
}
