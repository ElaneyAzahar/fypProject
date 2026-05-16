export default function SpecialistDashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <h1 className="text-3xl font-bold text-red-600 mb-8">
        Specialist Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="font-bold text-lg mb-2">Assigned Patients</h2>
          <p className="text-gray-600">24 patients</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="font-bold text-lg mb-2">Consultation Requests</h2>
          <p className="text-gray-600">5 pending requests</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="font-bold text-lg mb-2">Profile Status</h2>
          <p className="text-gray-600">Verified Specialist</p>
        </div>
      </div>
    </div>
  );
}