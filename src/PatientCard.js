function PatientCard({ name, phone, medicine, daysLeft }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "16px",
      margin: "10px 0",
      backgroundColor: "#f9f9f9"
    }}>
      <h3>{name}</h3>
      <p>📞 {phone}</p>
      <p>💊 {medicine}</p>
      <p>📅 {daysLeft} days remaining</p>
    </div>
  );
}

export default PatientCard;