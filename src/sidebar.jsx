import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-800 text-white h-screen p-5 fixed">
      <h2 className="text-2xl font-bold mb-6">Inventory ERP</h2>

      <nav className="flex flex-col gap-4">
        <Link className="hover:bg-gray-700 p-2 rounded" to="/items">Item Master</Link>
        <Link className="hover:bg-gray-700 p-2 rounded" to="/add-stock">Goods In</Link>
        <Link className="hover:bg-gray-700 p-2 rounded" to="/remove-stock">Goods Out</Link>
        <Link className="hover:bg-gray-700 p-2 rounded" to="/stock-report">Stock Report</Link>
        <Link to="/add-item" className="hover:bg-gray-700 p-2 rounded">Add Item</Link>

      </nav>
    </div>
  );
}
