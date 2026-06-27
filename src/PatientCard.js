function PatientCard({ name, phone, medicine, daysLeft, onDelete }) {

  const isCritical = daysLeft <= 5;
  const isLow = daysLeft <= 10 && daysLeft > 5;

  const borderColor = isCritical
    ? "border-red-500"
    : isLow
    ? "border-orange-400"
    : "border-green-500";

  const statusText = isCritical
    ? "🔴 Critical — Refill Immediately"
    : isLow
    ? "🟠 Low Supply — Refill Soon"
    : "🟢 On Track";

  const statusColor = isCritical
    ? "text-red-500"
    : isLow
    ? "text-orange-400"
    : "text-green-500";

  return (
    <div className={`border-l-4 ${borderColor} bg-white rounded-lg p-4 mb-3 shadow-sm flex justify-between items-start`}>
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-1">{name}</h3>
        <p className="text-sm text-gray-500">📞 {phone}</p>
        <p className="text-sm text-gray-500">💊 {medicine}</p>
        <p className="text-sm text-gray-500">📅 {daysLeft} days remaining</p>
        <p className={`text-sm font-semibold mt-2 ${statusColor}`}>{statusText}</p>
      </div>
      <button
        onClick={onDelete}
        className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded cursor-pointer"
      >
        Delete
      </button>
    </div>
  );
}

export default PatientCard;