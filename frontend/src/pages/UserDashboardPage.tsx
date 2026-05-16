export default function UserDashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <h1 className="text-3xl font-bold text-red-600 mb-8">
        User Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="font-bold text-lg mb-2">Latest Assessment</h2>
          <p className="text-gray-600">Moderate Risk</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="font-bold text-lg mb-2">Health Recommendations</h2>
          <p className="text-gray-600">
            Increase physical activity and monitor blood pressure.
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="font-bold text-lg mb-2">Appointments</h2>
          <p className="text-gray-600">No upcoming appointments.</p>
        </div>
      </div>
    </div>
  );
}