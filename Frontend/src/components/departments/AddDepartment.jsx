import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import axios from "axios";

const AddDepartment = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(form);

    try {
      const response = await axios.post(
        "http://localhost:5600/api/department/add",
        form,
        {
          headers: {
            authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );
      if (response.data.sucess) {
        navigate("/admin-dashboard/departments");
      }
      console.log(response);
    } catch (error) {
      if (error.response && !error.response.data.sucess) {
        alert(error.response.data.error);
      }
    }
  };

  return (
    <div className="p-6">
      {/* Go Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-teal-600 hover:underline font-medium flex items-center gap-2"
      >
        <ArrowLeft size={22} />
        Go Back
      </button>

      <div className="flex justify-center">
        <div className="bg-white shadow rounded-lg w-full max-w-md p-6">
          <h2 className="text-xl font-semibold mb-6 text-center">
            Add New Department
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Department Name</label>
              <input
                type="text"
                name="name"
                placeholder="Department Name"
                value={form.name}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Description</label>
              <textarea
                name="description"
                placeholder="Description"
                rows="4"
                value={form.description}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-teal-600 text-white py-2 rounded hover:bg-teal-700 transition"
            >
              Add Department
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddDepartment;
