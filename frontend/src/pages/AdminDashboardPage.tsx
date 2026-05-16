export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <h1 className="text-3xl font-bold text-red-600 mb-8">
        Admin Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="font-bold text-lg mb-2">Total Users</h2>
          <p className="text-gray-600">152 users</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="font-bold text-lg mb-2">Pending Specialist Verification</h2>
          <p className="text-gray-600">8 requests</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="font-bold text-lg mb-2">System Reports</h2>
          <p className="text-gray-600">Monthly analytics available</p>
        </div>
      </div>
    </div>
  );
}