import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Building2,
  CalendarDays,
  DollarSign,
  Settings,
} from "lucide-react";

const linkStyle = ({ isActive }) =>
  `flex items-center gap-3 p-3 rounded transition ${
    isActive ? "bg-teal-600 text-white" : "hover:bg-gray-800 text-gray-300"
  }`;

const AdminSidebar = () => {
  return (
    <div className="w-64 md:w-72 lg:w-80 min-h-screen bg-gray-900 text-white p-5">
      <h1 className="text-xl font-bold mb-8">Employee MS</h1>

      <div className="flex flex-col gap-2">
        {/* Dashboard (exact match) */}
        <NavLink to="/admin-dashboard" end className={linkStyle}>
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink to="/admin-dashboard/employees" className={linkStyle}>
          <Users size={18} />
          Employees
        </NavLink>

        <NavLink to="/admin-dashboard/departments" className={linkStyle}>
          <Building2 size={18} />
          Departments
        </NavLink>

        <NavLink to="/admin-dashboard/leaves" className={linkStyle}>
          <CalendarDays size={18} />
          Leaves
        </NavLink>

        <NavLink to="/admin-dashboard/salary" className={linkStyle}>
          <DollarSign size={18} />
          Salary
        </NavLink>

        <NavLink to="/admin-dashboard/settings" className={linkStyle}>
          <Settings size={18} />
          Settings
        </NavLink>
      </div>
    </div>
  );
};

export default AdminSidebar;
