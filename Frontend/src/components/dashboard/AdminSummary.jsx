import {
  Users,
  Building2,
  DollarSign,
  CalendarDays,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";

const Card = ({ title, value, color, icon }) => {
  return (
    <div className="bg-white rounded-lg shadow flex items-center p-4 gap-4">
      <div
        className={`${color} w-12 h-12 rounded flex items-center justify-center text-white`}
      >
        {icon}
      </div>
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <h2 className="text-xl font-semibold">{value}</h2>
      </div>
    </div>
  );
};

const AdminSummary = () => {
  return (
    <div className="space-y-8">
      {/* Top Summary */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Dashboard Overview</h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card
            title="Total Employees"
            value="5"
            color="bg-teal-500"
            icon={<Users size={22} />}
          />

          <Card
            title="Total Departments"
            value="3"
            color="bg-yellow-500"
            icon={<Building2 size={22} />}
          />

          <Card
            title="Monthly Pay"
            value="$2500"
            color="bg-red-500"
            icon={<DollarSign size={22} />}
          />
        </div>
      </div>

      {/* Leave Section */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Leave Details</h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card
            title="Leave Applied"
            value="2"
            color="bg-teal-500"
            icon={<CalendarDays size={22} />}
          />

          <Card
            title="Leave Approved"
            value="2"
            color="bg-green-500"
            icon={<CheckCircle size={22} />}
          />

          <Card
            title="Leave Pending"
            value="1"
            color="bg-yellow-500"
            icon={<Clock size={22} />}
          />

          <Card
            title="Leave Rejected"
            value="2"
            color="bg-red-500"
            icon={<XCircle size={22} />}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminSummary;
