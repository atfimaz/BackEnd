import { Menu, Bell, User } from "lucide-react";
import { useAuth } from "../../contex/authContext";

const AdminNavbar = ({ toggleSidebar }) => {
  const { user } = useAuth();
  return (
    <div className="flex items-center justify-between bg-teal-600 shadow px-6 py-3 text-white">
      {/* Left section */}
      <div className="flex items-center gap-3">
        {/* Mobile menu button */}
        <button className="md:hidden text-gray-600" onClick={toggleSidebar}>
          <Menu size={22} />
        </button>

        <h1 className="text-lg font-semibold text-white">Admin Dashboard</h1>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-5">
        <Bell className="text-black cursor-pointer" size={20} />

        <div className="flex items-center gap-2 cursor-pointer">
          <User className="text-black" size={20} />
          <span className="hidden sm:block text-white font-medium">
            {user.name}
          </span>
        </div>

        <button className="bg-teal-800 text-white px-3 py-1 rounded hover:bg-teal-900">
          Logout
        </button>
      </div>
    </div>
  );
};

export default AdminNavbar;
