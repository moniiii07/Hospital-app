import { useState } from 'react';
import PatientCard from './PatientCard';

function App() {

  const [patients, setPatients] = useState([
    { id: 1, name: "Rajan Kumar", phone: "+91 98765 43210", medicine: "Metformin 500mg", daysLeft: 12 },
    { id: 2, name: "Priya Sundaram", phone: "+91 87654 32109", medicine: "Amlodipine 5mg", daysLeft: 25 },
    { id: 3, name: "Murugan R", phone: "+91 76543 21098", medicine: "Atorvastatin 10mg", daysLeft: 5 },
    { id: 4, name: "Kavya S", phone: "+91 65432 10987", medicine: "Aspirin 75mg", daysLeft: 3 }
  ]);

  const [formData, setFormData] = useState({
    name: "", phone: "", medicine: "", daysLeft: ""
  });

  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add patient
  const addPatient = () => {
    if (formData.name.trim() === "") {
      setError("Patient name cannot be empty.");
      return;
    }
    if (formData.phone.trim() === "") {
      setError("Phone number cannot be empty.");
      return;
    }
    setError("");
    const newPatient = {
      id: Date.now(),
      name: formData.name,
      phone: formData.phone,
      medicine: formData.medicine,
      daysLeft: parseInt(formData.daysLeft) || 30
    };
    setPatients([...patients, newPatient]);
    setFormData({ name: "", phone: "", medicine: "", daysLeft: "" });
    setShowForm(false);
  };

  // Delete patient
  const deletePatient = (id) => {
    setPatients(patients.filter((p) => p.id !== id));
  };

  // Filtered patients based on search
  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // Low supply patients
  const lowSupplyPatients = patients.filter((p) => p.daysLeft <= 10);

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <div className="bg-indigo-700 text-white px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">🏥 MedTrack</h1>
          <p className="text-indigo-200 text-sm">Hospital Medicine Manager</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-semibold">{patients.length} Patients</p>
          <p className="text-indigo-200 text-sm">{lowSupplyPatients.length} need refill</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6">

        {/* Low Supply Alert Panel */}
        {lowSupplyPatients.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <h2 className="text-red-700 font-bold text-lg mb-3">
              ⚠️ Refill Alerts ({lowSupplyPatients.length})
            </h2>
            {lowSupplyPatients.map((p) => (
              <div key={p.id} className="flex justify-between items-center py-2 border-b border-red-100 last:border-0">
                <div>
                  <span className="font-semibold text-gray-800">{p.name}</span>
                  <span className="text-gray-500 text-sm ml-2">— {p.medicine}</span>
                </div>
                <span className={`text-sm font-bold ${p.daysLeft <= 5 ? "text-red-600" : "text-orange-500"}`}>
                  {p.daysLeft} days left
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Search + Add Button Row */}
        <div className="flex gap-3 mb-4">
          <input
            type="text"
            placeholder="🔍 Search patients by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold"
          >
            {showForm ? "Cancel" : "+ Add Patient"}
          </button>
        </div>

        {/* Add Patient Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-sm p-5 mb-5 border border-gray-200">
            <h2 className="text-lg font-bold text-gray-800 mb-4">New Patient</h2>

            {error && (
              <p className="text-red-500 text-sm font-semibold mb-3">⚠️ {error}</p>
            )}

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                name="name"
                placeholder="Patient Name *"
                value={formData.name}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone Number *"
                value={formData.phone}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <input
                type="text"
                name="medicine"
                placeholder="Medicine Name"
                value={formData.medicine}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <input
                type="number"
                name="daysLeft"
                placeholder="Number of Days"
                value={formData.daysLeft}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <button
              onClick={addPatient}
              className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold text-sm"
            >
              Add Patient
            </button>
          </div>
        )}

        {/* Patient List */}
        <h2 className="text-lg font-bold text-gray-700 mb-3">
          All Patients
          {search && (
            <span className="text-sm font-normal text-gray-400 ml-2">
              — {filteredPatients.length} result(s) for "{search}"
            </span>
          )}
        </h2>

        {filteredPatients.length === 0 && (
          <p className="text-gray-400 text-sm">No patients found.</p>
        )}

        {filteredPatients.map((patient) => (
          <PatientCard
            key={patient.id}
            name={patient.name}
            phone={patient.phone}
            medicine={patient.medicine}
            daysLeft={patient.daysLeft}
            onDelete={() => deletePatient(patient.id)}
          />
        ))}

      </div>
    </div>
  );
}

export default App;