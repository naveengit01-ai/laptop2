function StudentCard({ student, onDelete }) {
  return (
    <div className="bg-white rounded-lg p-4 shadow-md border hover:scale-105 transition">
      <h3 className="text-xl font-bold mb-1">{student.name}</h3>
      <p className="mb-2">Branch: {student.branch}</p>
      <button
        onClick={() => onDelete(student.id)}
        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
      >
        Delete
      </button>
    </div>
  );
}

export default StudentCard;
