import PatientCard from './PatientCard';

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🏥 MedTrack — Hospital Medicine Manager</h1>
      <p>Welcome, Doctor.</p>
      
      <h2>Your Patients</h2>
      
      <PatientCard
        name="Rajan Kumar"
        phone="+91 98765 43210"
        medicine="Metformin 500mg"
        daysLeft={12}
      />
      
      <PatientCard
        name="Priya Sundaram"
        phone="+91 87654 32109"
        medicine="Amlodipine 5mg"
        daysLeft={25}
      />
      
      <PatientCard
        name="Murugan R"
        phone="+91 76543 21098"
        medicine="Atorvastatin 10mg"
        daysLeft={5}
      />
    </div>
  );
}

export default App;