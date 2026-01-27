import { Link, Routes, Route } from "react-router-dom";
import {FaUsers } from "react-icons/fa";
import { MdWarehouse } from "react-icons/md";
import { FaFileInvoiceDollar } from "react-icons/fa";
 
export default function AdminPage() {
  return (
    <div className="w-full h-screen bg-gray-200 flex p-2">

      {/* Sidebar */}
      <div className="w-[300px] h-full bg-white rounded-lg p-4">
        <Link to="/admin/users" className="p-2 hover:bg-gray-100 flex items-center border"><FaUsers className="mr-2"/>Users</Link>
        <Link to="/admin/products" className="p-2 hover:bg-gray-100 flex items-center border"><MdWarehouse className="mr-2" />Products</Link>
        <Link to="/admin/orders" className="p-2 hover:bg-gray-100 flex items-center border"><FaFileInvoiceDollar className="mr-2" />Orders</Link>
      </div>

      {/* Content */}
      <div className="h-full bg-white flex-1 ml-2 rounded-lg p-4">
        <Routes>
          <Route index element={<h1>Select a menu</h1>} />
          <Route path="users" element={<h1>Users</h1>} />
          <Route path="products" element={<h1>Products</h1>} />
          <Route path="orders" element={<h1>Orders</h1>} />
        </Routes>
      </div>

    </div>
  );
}
