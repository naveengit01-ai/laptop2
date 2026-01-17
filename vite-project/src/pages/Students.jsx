import { useEffect, useState } from 'react';
import StudentCard from '../components/StudentCard';

function Students() {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const res = await fetch('http://localhost:5000/students');
    const data = await res.json();
    setStudents(data);
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/students/${id}`, {
      method: 'DELETE'
    });
    fetchStudents();
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">📋 All Students</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {students.map((student) => (
          <StudentCard key={student.id} student={student} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}

export default Students;
