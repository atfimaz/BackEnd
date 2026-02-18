import { useState } from "react";
import { Link } from "react-router-dom";

const AdminDepartments = () => {
  const [search, setSearch] = useState("");

  const departments = [
    { id: 1, name: "IT" },
    { id: 2, name: "Database" },
    { id: 3, name: "Logistic" },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
        <h1 className="text-2xl font-semibold">Manage Departments</h1>

        <Link
          to="/admin-dashboard/add-new-department"
          className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700 w-full md:w-auto"
        >
          Add New Department
        </Link>
      </div>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search By Department"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded px-3 py-2 w-full md:w-72 focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
      </div>

      {/* Table */}
      <div className="bg-white shadow rounded overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3">S No</th>
              <th className="px-4 py-3">Department</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {departments.map((dept, index) => (
              <tr key={dept.id} className="border-t">
                <td className="px-4 py-3">{index + 1}</td>
                <td className="px-4 py-3">{dept.name}</td>
                <td className="px-4 py-3 flex gap-2">
                  <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 text-sm">
                    Edit
                  </button>

                  <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm">
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {departments.length === 0 && (
              <tr>
                <td colSpan="3" className="text-center py-6 text-gray-400">
                  No departments found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDepartments;
